import fs from 'fs/promises';
import { ContactMessage, NewsletterSubscriber, SiteSetting, Role, AdminLog, MediaAsset } from '../models/Contact.js';
import { Order } from '../models/Order.js';
import { sendMail } from '../services/emailService.js';
import { uploadToCloudinary } from '../services/uploadService.js';

export const submitContactForm = async (req, res, next) => {
  try {
    const message = await ContactMessage.create(req.body);
    await sendMail({
      to: process.env.SMTP_TO || 'hello@makerhub.dev',
      subject: 'New contact message',
      html: `<p>${message.name} sent a message: ${String(message.message).replace(/</g, '&lt;')}</p>`,
    });
    res.status(201).json({ success: true, message });
  } catch (error) {
    next(error);
  }
};

export const subscribeNewsletter = async (req, res, next) => {
  try {
    const existing = await NewsletterSubscriber.findOne({ email: req.body.email });
    if (existing) return res.json({ success: true, message: 'Already subscribed' });
    const entry = await NewsletterSubscriber.create(req.body);
    res.status(201).json({ success: true, entry });
  } catch (error) {
    next(error);
  }
};

export const getSiteSettings = async (_req, res, next) => {
  try {
    const settings = await SiteSetting.find();
    res.json({ success: true, settings });
  } catch (error) {
    next(error);
  }
};

export const upsertSiteSetting = async (req, res, next) => {
  try {
    const setting = await SiteSetting.findOneAndUpdate({ key: req.body.key }, { value: req.body.value }, { new: true, upsert: true });
    res.json({ success: true, setting });
  } catch (error) {
    next(error);
  }
};

export const listRoles = async (_req, res, next) => {
  try {
    const roles = await Role.find();
    res.json({ success: true, roles });
  } catch (error) {
    next(error);
  }
};

export const createRole = async (req, res, next) => {
  try {
    const role = await Role.create(req.body);
    res.status(201).json({ success: true, role });
  } catch (error) {
    next(error);
  }
};

export const listLogs = async (_req, res, next) => {
  try {
    const logs = await AdminLog.find().sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, logs });
  } catch (error) {
    next(error);
  }
};

export const uploadMedia = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const cloudConfigured = Boolean(
      process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET
    );
    if (!cloudConfigured) {
      await fs.unlink(req.file.path).catch(() => {});
      return res.status(500).json({
        success: false,
        message: 'Image storage is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.',
      });
    }

    const result = await uploadToCloudinary(req.file.path);
    await fs.unlink(req.file.path).catch(() => {});

    const asset = await MediaAsset.create({
      filename: req.file.originalname || 'upload',
      path: result.secure_url,
      mimeType: req.file.mimetype || '',
      size: req.file.size || 0,
      uploadedBy: req.user?.id || null,
    });

    res.status(201).json({ success: true, asset, url: result.secure_url });
  } catch (error) {
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    next(error);
  }
};

export const getDashboardAnalytics = async (_req, res, next) => {
  try {
    const { User } = await import('../models/User.js');
    const { Product } = await import('../models/Product.js');

    const [users, orders, products, paidOrders] = await Promise.all([
      User.countDocuments(),
      Order.countDocuments(),
      Product.countDocuments(),
      Order.find({ paymentStatus: 'paid' }),
    ]);

    const revenue = paidOrders.reduce((sum, order) => sum + order.total, 0);

    res.json({ success: true, analytics: { users, orders, products, revenue } });
  } catch (error) {
    next(error);
  }
};

export const listContactMessages = async (_req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ success: true, messages });
  } catch (error) {
    next(error);
  }
};

export const updateContactMessageStatus = async (req, res, next) => {
  try {
    const message = await ContactMessage.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!message) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, message });
  } catch (error) {
    next(error);
  }
};
