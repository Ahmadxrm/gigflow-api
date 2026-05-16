// Mongoose schema and model for service providers / freelancers
const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: [true, 'Full name is required'], trim: true },
    email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true },
    phoneNumber: { type: String, required: [true, 'Phone number is required'] },
    skillCategory: { type: String },
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    address: { type: String },
    isVerified: { type: Boolean, default: false }
  },
  {
    timestamps: true
  }
);

const Provider = mongoose.model('Provider', providerSchema);

module.exports = Provider;
