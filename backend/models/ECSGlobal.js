
//   import mongoose from 'mongoose';

// const ecsGlobalSchema = new mongoose.Schema({
//   userId: { 
//     type: mongoose.Schema.Types.ObjectId, 
//     ref: 'User',
//     required: true 
//   },
//   G: { type: Number, required: true, min: 0, max: 1 }, // Gini Index
//   P: { type: Number, required: true, min: 0 },         // Population
//   A: { type: Number, required: true, min: 1 },         // Area (sq km)
//   D: { type: Number, min: 0 },                         // Population density (optional, can be set externally)
//   ECS_Global: { type: Number }                        // ECS value (optional, can be set externally)
// }, { timestamps: true });

// const ECSGlobalModel = mongoose.model('ECSGlobalModel', ecsGlobalSchema);
// export default ECSGlobalModel;
import mongoose from 'mongoose';

const ecsGlobalSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  email: { type: String, required: true },              // ✅ new field
  G: { type: Number, required: true, min: 0, max: 1 },  // Gini Index
  P: { type: Number, required: true, min: 0 },          // Population
  A: { type: Number, required: true, min: 1 },          // Area (sq km)
  D: { type: Number, min: 0 },                          // Population density
  ECS_Global: { type: Number }                          // ECS value
}, { timestamps: true });

const ECSGlobalModel = mongoose.model('ECSGlobalModel', ecsGlobalSchema);
export default ECSGlobalModel;