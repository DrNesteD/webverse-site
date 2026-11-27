import mongoose from 'mongoose';

const technologySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  subtitle: String,
  description: String,
  category: { type: String, enum: ['Frontend','Backend','Database','Tools'], required: true },
  difficulty: { type: Number, min: 1, max: 5, required: true },
  icon: String,
  tags: [String],
  order: Number
}, { timestamps: true, versionKey: false });

export default mongoose.models.Technology || mongoose.model('Technology', technologySchema);
