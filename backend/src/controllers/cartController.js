import { Cart } from '../models/Cart.js';
import { Product } from '../models/Product.js';
import { Coupon } from '../models/Coupon.js';

const recalculateCart = (cart) => {
  cart.subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cart.total = Math.max(0, cart.subtotal - (cart.discount || 0));
};

export const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }
    res.json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const qty = Number(quantity);
    if (qty < 1) return res.status(400).json({ success: false, message: 'Invalid quantity' });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    if (product.stock < 1) return res.status(400).json({ success: false, message: 'Product out of stock' });

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });

    const existingItem = cart.items.find((item) => item.product.toString() === productId);
    const newQty = (existingItem?.quantity || 0) + qty;
    if (newQty > product.stock) {
      return res.status(400).json({ success: false, message: `Only ${product.stock} items available` });
    }

    if (existingItem) {
      existingItem.quantity = newQty;
      existingItem.price = product.price;
    } else {
      cart.items.push({ product: product._id, quantity: qty, price: product.price });
    }

    recalculateCart(cart);
    await cart.save();
    await cart.populate('items.product');

    res.status(201).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const qty = Number(quantity);
    if (qty < 1) return res.status(400).json({ success: false, message: 'Invalid quantity' });

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ success: false, message: 'Cart item not found' });

    const product = await Product.findById(item.product);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    if (qty > product.stock) {
      return res.status(400).json({ success: false, message: `Only ${product.stock} items available` });
    }

    item.quantity = qty;
    item.price = product.price;
    recalculateCart(cart);
    await cart.save();
    await cart.populate('items.product');

    res.json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

export const removeCartItem = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ success: false, message: 'Cart item not found' });

    item.deleteOne();
    recalculateCart(cart);
    await cart.save();
    await cart.populate('items.product');

    res.json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.json({ success: true, cart: { items: [] } });

    cart.items = [];
    cart.subtotal = 0;
    cart.discount = 0;
    cart.coupon = '';
    cart.total = 0;
    await cart.save();

    res.json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

export const applyCoupon = async (req, res, next) => {
  try {
    const { code } = req.body;
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    if (!coupon) return res.status(404).json({ success: false, message: 'Coupon not found' });
    if (coupon.expiresAt < new Date()) return res.status(400).json({ success: false, message: 'Coupon expired' });
    if (coupon.usedCount >= coupon.maxUses) return res.status(400).json({ success: false, message: 'Coupon usage limit reached' });
    if (cart.subtotal < coupon.minimumOrder) return res.status(400).json({ success: false, message: 'Minimum order not met' });

    let discount = 0;
    if (coupon.type === 'percentage') discount = (cart.subtotal * coupon.value) / 100;
    else discount = coupon.value;

    cart.coupon = coupon.code;
    cart.discount = Math.min(discount, cart.subtotal);
    recalculateCart(cart);
    await cart.save();
    await cart.populate('items.product');

    res.json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};
