import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, default: 0 },
    category: { type: String, required: true },
    brand: { type: String, default: 'MakerHub' },
    stock: { type: Number, default: 15 },
    images: [{ type: String }],
    tags: [{ type: String }],
    featured: { type: Boolean, default: false },
    type: { type: String, enum: ['component', 'kit', 'service', 'resource'], default: 'component' },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    downloads: [{ type: String }],
  },
  { timestamps: true }
);

export const Product = mongoose.model('Product', productSchema);
