import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: { type: String, required: true },
  shortDescription: { type: String, default: '' },
  category: { type: String, default: 'Prototype' },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Intermediate' },
  estimatedCost: { type: Number, default: 0 },
  componentsUsed: [{ type: String }],
  downloads: [{ type: String }],
  videos: [{ type: String }],
  gallery: [{ type: String }],
  tags: [{ type: String }],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  featured: { type: Boolean, default: false },
  status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
  githubUrl: { type: String, default: '' },
  liveUrl: { type: String, default: '' },
  downloadsCount: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
}, { timestamps: true });

projectSchema.index({ status: 1, featured: -1, createdAt: -1 });

export const Project = mongoose.model('Project', projectSchema);
