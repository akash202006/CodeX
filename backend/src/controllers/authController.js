const jwt = require('jsonwebtoken');
const User = require('../models/User');

function generateToken(user) {
  return jwt.sign({ id: user._id, role: user.role, phone: user.phone }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

async function requestOtp(req, res) {
  const { phone, role = 'customer', name = 'User' } = req.body;
  let user = await User.findOne({ phone });
  if (!user) {
    user = await User.create({
      phone,
      role,
      name,
      referralCode: `LG${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    });
  }
  return res.json({ message: 'OTP sent (mocked)', otp: '123456' });
}

async function verifyOtp(req, res) {
  const { phone, otp } = req.body;
  if (otp !== '123456') return res.status(400).json({ message: 'Invalid OTP' });

  const user = await User.findOneAndUpdate({ phone }, { otpVerified: true }, { new: true });
  const token = generateToken(user);
  return res.json({ token, user });
}

module.exports = { requestOtp, verifyOtp };
