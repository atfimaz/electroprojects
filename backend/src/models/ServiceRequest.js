import mongoose from 'mongoose';

const serviceRequestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    serviceType: { type: String, required: true },
    description: { type: String, required: true },
    budget: { type: Number, default: 0 },
    timeline: { type: String, default: '' },
    status: { type: String, enum: ['submitted', 'reviewing', 'quoted', 'in-progress', 'completed'], default: 'submitted' },
  },
  { timestamps: true }
);

export const ServiceRequest = mongoose.model('ServiceRequest', serviceRequestSchema);
