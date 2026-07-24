import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  durationMinutes: { type: Number, default: 0 },
  videoUrl: { type: String, default: '' },
  resources: [{ type: String }],
  isFree: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

const sectionSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  lessons: [lessonSchema],
  order: { type: Number, default: 0 },
}, { timestamps: true });

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  subtitle: { type: String, default: '' },
  description: { type: String, required: true },
  category: { type: String, default: 'Engineering' },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  language: { type: String, default: 'English' },
  thumbnail: { type: String, default: '' },
  instructor: { type: String, default: 'MakerHub' },
  price: { type: Number, default: 0 },
  isPremium: { type: Boolean, default: false },
  durationHours: { type: Number, default: 0 },
  tags: [{ type: String }],
  sections: [sectionSchema],
  resources: [{ type: String }],
  status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
  featured: { type: Boolean, default: false },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  enrollments: { type: Number, default: 0 },
  certificateEligible: { type: Boolean, default: true },
  seoTitle: { type: String, default: '' },
  seoDescription: { type: String, default: '' },
}, { timestamps: true });

courseSchema.index({ category: 1, status: 1 });

export const LearningCourse = mongoose.model('LearningCourse', courseSchema);
