import { ServiceRequest } from '../models/ServiceRequest.js';
import { PrintRequest } from '../models/PrintRequest.js';
import { SupportTicket } from '../models/SupportTicket.js';
import { Notification } from '../models/Notification.js';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { sendMail } from '../services/emailService.js';

export const createServiceRequest = async (req, res, next) => {
  try {
    const request = await ServiceRequest.create({ ...req.body, user: req.user.id });
    await Notification.create({
      user: req.user.id,
      title: 'Service inquiry received',
      message: 'Your engineering service request has been received.',
      type: 'service',
    });
    res.status(201).json({ success: true, request });
  } catch (error) {
    next(error);
  }
};

export const createPrintRequest = async (req, res, next) => {
  try {
    const request = await PrintRequest.create({ ...req.body, user: req.user.id, status: 'submitted' });
    res.status(201).json({ success: true, request });
  } catch (error) {
    next(error);
  }
};

export const getMyServiceRequests = async (req, res, next) => {
  try {
    const requests = await ServiceRequest.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    next(error);
  }
};

export const getMyPrintRequests = async (req, res, next) => {
  try {
    const requests = await PrintRequest.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    next(error);
  }
};

export const updatePrintRequestStatus = async (req, res, next) => {
  try {
    const request = await PrintRequest.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!request) return res.status(404).json({ success: false, message: 'Print request not found' });
    res.json({ success: true, request });
  } catch (error) {
    next(error);
  }
};

export const updateServiceRequestStatus = async (req, res, next) => {
  try {
    const request = await ServiceRequest.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!request) return res.status(404).json({ success: false, message: 'Service request not found' });
    res.json({ success: true, request });
  } catch (error) {
    next(error);
  }
};

export const createSupportTicket = async (req, res, next) => {
  try {
    const ticket = await SupportTicket.create({ ...req.body, user: req.user.id });
    await sendMail({
      to: req.user.email,
      subject: 'Support ticket created',
      html: '<p>Your support ticket has been created successfully.</p>',
    });
    res.status(201).json({ success: true, ticket });
  } catch (error) {
    next(error);
  }
};

export const getMyTickets = async (req, res, next) => {
  try {
    const tickets = await SupportTicket.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, tickets });
  } catch (error) {
    next(error);
  }
};

export const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, notifications });
  } catch (error) {
    next(error);
  }
};

export const markNotificationRead = async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ success: false, message: 'Notification not found' });
    if (notification.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    notification.isRead = true;
    await notification.save();
    res.json({ success: true, notification });
  } catch (error) {
    next(error);
  }
};

export const getAnalytics = async (_req, res, next) => {
  try {
    const orders = await Order.find({ paymentStatus: 'paid' });
    const products = await Product.find();
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    const topProducts = products.slice(0, 5).map((product) => ({ name: product.name, price: product.price }));

    res.json({ success: true, analytics: { revenue, orderCount: orders.length, productCount: products.length, topProducts } });
  } catch (error) {
    next(error);
  }
};

export const getAllServiceRequests = async (_req, res, next) => {
  try {
    const requests = await ServiceRequest.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    next(error);
  }
};

export const getAllPrintRequests = async (_req, res, next) => {
  try {
    const requests = await PrintRequest.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    next(error);
  }
};
