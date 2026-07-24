import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, default: '' },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['new', 'read', 'replied'], default: 'new' },
  isSubscribed: { type: Boolean, default: false },
}, { timestamps: true });

const newsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  source: { type: String, default: 'website' },
  active: { type: Boolean, default: true },
}, { timestamps: true });

const siteSettingSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: { type: mongoose.Schema.Types.Mixed, required: true },
}, { timestamps: true });

const roleSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  permissions: [{ type: String }],
  description: { type: String, default: '' },
}, { timestamps: true });

const adminLogSchema = new mongoose.Schema({
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: { type: String, required: true },
  targetType: { type: String, default: '' },
  targetId: { type: String, default: '' },
  details: { type: Object, default: {} },
  ipAddress: { type: String, default: '' },
}, { timestamps: true });

const mediaAssetSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  path: { type: String, required: true },
  mimeType: { type: String, default: '' },
  size: { type: Number, default: 0 },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  tags: [{ type: String }],
}, { timestamps: true });

export const ContactMessage = mongoose.model('ContactMessage', contactSchema);
export const NewsletterSubscriber = mongoose.model('NewsletterSubscriber', newsletterSchema);
export const SiteSetting = mongoose.model('SiteSetting', siteSettingSchema);
export const Role = mongoose.model('Role', roleSchema);
export const AdminLog = mongoose.model('AdminLog', adminLogSchema);
export const MediaAsset = mongoose.model('MediaAsset', mediaAssetSchema);
