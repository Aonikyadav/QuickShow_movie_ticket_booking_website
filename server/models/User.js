import mongoose from 'mongoose';
import { Schema } from 'mongoose';

const userSchema = new Schema(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    image: { type: String },
    password: { type: String },
    favorites: { type: [String], default: [] },
    role: { type: String, default: 'user' }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);