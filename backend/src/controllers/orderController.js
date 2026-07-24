import { Order } from '../models/Order.js';
import { Cart } from '../models/Cart.js';
import { Payment } from '../models/Payment.js';
import { Coupon } from '../models/Coupon.js';
import { Product } from '../models/Product.js';
import { createRazorpayOrder, getRazorpayKeyId, verifyRazorpaySignature, verifyWebhookSignature } from '../services/paymentService.js';
import { sendMail } from '../services/emailService.js';

const SHIPPING_FEE = 10;

const assertOrderAccess = (order, user) => {
  const isOwner = order.user.toString() === user.id;
  const isAdmin = user.role === 'admin';
  if (!isOwner && !isAdmin) {
    const error = new Error('Not authorized to access this order');
    error.statusCode = 403;
    throw error;
  }
};

const validateCartStock = async (cart) => {
  for (const item of cart.items) {
    const product = await Product.findById(item.product);
    if (!product) {
      const error = new Error('Product no longer available');
      error.statusCode = 400;
      throw error;
    }
    if (product.stock < item.quantity) {
      const error = new Error(`Insufficient stock for ${product.name}`);
      error.statusCode = 400;
      throw error;
    }
  }
};

const decrementStock = async (items) => {
  for (const item of items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    await validateCartStock(cart);

    const order = await Order.create({
      user: req.user.id,
      items: cart.items,
      subtotal: cart.subtotal,
      discount: cart.discount || 0,
      coupon: cart.coupon || '',
      shipping: SHIPPING_FEE,
      total: cart.total + SHIPPING_FEE,
      paymentStatus: 'pending',
      shippingAddress: req.body.shippingAddress || {},
      status: 'pending',
    });

    const razorpayOrder = await createRazorpayOrder({
      amount: order.total,
      receipt: order._id.toString(),
    });

    await Payment.create({
      user: req.user.id,
      order: order._id,
      razorpayOrderId: razorpayOrder.id,
      amount: order.total,
      currency: 'INR',
      status: 'pending',
    });

    await sendMail({
      to: req.user.email,
      subject: 'Your MakerHub order is placed',
      html: '<p>Hello, your order has been created successfully. Complete payment to confirm.</p>',
    });

    res.status(201).json({
      success: true,
      order,
      payment: razorpayOrder,
      razorpayKeyId: getRazorpayKeyId(),
    });
  } catch (error) {
    next(error);
  }
};

export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).populate('items.product');
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (_req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).populate('items.product').populate('user', 'name email');
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

export const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    assertOrderAccess(order, req.user);

    if (order.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Order already cancelled' });
    }

    order.status = 'cancelled';
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

export const requestRefund = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    assertOrderAccess(order, req.user);

    order.status = 'refunded';
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { orderId, paymentId, signature } = req.body;
    const payment = await Payment.findOne({ razorpayOrderId: orderId });
    if (!payment) return res.status(404).json({ success: false, message: 'Payment not found' });

    if (payment.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const valid = verifyRazorpaySignature({ orderId, paymentId, signature });
    if (!valid) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }

    payment.razorpayPaymentId = paymentId;
    payment.razorpaySignature = signature;
    payment.status = 'captured';
    await payment.save();

    const order = await Order.findById(payment.order);
    if (order) {
      order.paymentStatus = 'paid';
      order.status = 'confirmed';
      await order.save();

      await decrementStock(order.items);

      if (order.coupon) {
        await Coupon.findOneAndUpdate({ code: order.coupon }, { $inc: { usedCount: 1 } });
      }

      const cart = await Cart.findOne({ user: order.user });
      if (cart) {
        cart.items = [];
        cart.subtotal = 0;
        cart.discount = 0;
        cart.coupon = '';
        cart.total = 0;
        await cart.save();
      }
    }

    res.json({ success: true, message: 'Payment verified', payment, order });
  } catch (error) {
    next(error);
  }
};

export const paymentWebhook = async (req, res) => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const body = JSON.stringify(req.body);
    if (!verifyWebhookSignature(body, signature)) {
      return res.status(400).json({ success: false, message: 'Invalid webhook signature' });
    }

    const event = req.body?.event;
    const paymentEntity = req.body?.payload?.payment?.entity;
    if (event === 'payment.captured' && paymentEntity) {
      const payment = await Payment.findOne({ razorpayOrderId: paymentEntity.order_id });
      if (payment && payment.status !== 'captured') {
        payment.razorpayPaymentId = paymentEntity.id;
        payment.status = 'captured';
        await payment.save();

        const order = await Order.findById(payment.order);
        if (order) {
          order.paymentStatus = 'paid';
          order.status = 'confirmed';
          await order.save();
          await decrementStock(order.items);
        }
      }
    }

    res.json({ success: true, message: 'Webhook processed' });
  } catch {
    res.status(500).json({ success: false, message: 'Webhook processing failed' });
  }
};

export const getPaymentHistory = async (req, res, next) => {
  try {
    const payments = await Payment.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, payments });
  } catch (error) {
    next(error);
  }
};

export const createCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.create(req.body);
    res.status(201).json({ success: true, coupon });
  } catch (error) {
    next(error);
  }
};

export const getCoupons = async (_req, res, next) => {
  try {
    const coupons = await Coupon.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({ success: true, coupons });
  } catch (error) {
    next(error);
  }
};
