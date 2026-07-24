import mongoose from 'mongoose';

const printRequestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    material: { type: String, required: true },
    color: { type: String, default: '' },
    quantity: { type: Number, default: 1 },
    layerHeight: { type: Number, default: 0.2 },
    infill: { type: Number, default: 20 },
    notes: { type: String, default: '' },
    status: { type: String, enum: ['submitted', 'reviewing', 'printing', 'packed', 'shipped', 'delivered'], default: 'submitted' },
  },
  { timestamps: true }
);

export const PrintRequest = mongoose.model('PrintRequest', printRequestSchema);
