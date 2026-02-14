const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ['customer', 'worker', 'admin'], required: true },
    name: { type: String, required: true },
    phone: { type: String, unique: true, required: true },
    otpVerified: { type: Boolean, default: false },
    language: { type: String, enum: ['en', 'hi'], default: 'en' },
    avatarUrl: String,
    referralCode: { type: String, unique: true },
    referredBy: { type: String },
    walletBalance: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
