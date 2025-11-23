import mongoose from 'mongoose';

const ecsSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  email: { type: String, required: true },              // ✅ new field
  Ts: { type: Number, required: true },                 // Total score / income
  Jr: { type: Number, required: true, min: 0, max: 1 }, // Job risk (0–1)
  Fm: { type: Number, required: true, min: 0 },         // Family size or factor
  ECS: { type: Number }                                 // ECS value
}, { timestamps: true });

const ECSModel = mongoose.model('ECSModel', ecsSchema);
export default ECSModel;