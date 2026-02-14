const Booking = require('../models/Booking');
const AppConfig = require('../models/AppConfig');
const User = require('../models/User');
const { splitEarnings } = require('../utils/calc');
const { createRazorpayOrder, createStripeIntent } = require('../services/paymentService');

async function createBooking(req, res) {
  const config = (await AppConfig.findOne()) || (await AppConfig.create({}));
  const booking = await Booking.create({
    ...req.body,
    customerId: req.user.id,
    commissionPercent: config.commissionPercent
  });
  req.io.to(String(booking.workerId)).emit('job_request', booking);
  return res.status(201).json(booking);
}

async function updateBookingStatus(req, res) {
  const booking = await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status, etaMinutes: req.body.etaMinutes }, { new: true });
  req.io.to(String(booking.customerId)).emit('booking_status', booking);
  return res.json(booking);
}

async function completeBooking(req, res) {
  const { totalAmount, tipAmount = 0, paymentMethod = 'upi', gateway = 'razorpay' } = req.body;
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });

  const grandTotal = totalAmount + tipAmount;
  const { platformFee, workerEarning } = splitEarnings(grandTotal, booking.commissionPercent);
  Object.assign(booking, {
    totalAmount: grandTotal,
    tipAmount,
    platformFee,
    workerEarning,
    paymentMethod,
    paymentStatus: 'paid',
    status: 'completed'
  });
  await booking.save();

  await User.findByIdAndUpdate(booking.workerId, { $inc: { walletBalance: workerEarning } });
  let paymentIntent = null;
  if (paymentMethod !== 'cash') {
    paymentIntent = gateway === 'stripe' ? await createStripeIntent(grandTotal) : await createRazorpayOrder(grandTotal);
  }

  req.io.to(String(booking.customerId)).emit('booking_completed', booking);
  req.io.to(String(booking.workerId)).emit('booking_completed', booking);

  return res.json({ booking, paymentIntent });
}

async function bookingHistory(req, res) {
  const bookings = await Booking.find({ $or: [{ customerId: req.user.id }, { workerId: req.user.id }] }).sort({ createdAt: -1 });
  return res.json(bookings);
}

module.exports = { createBooking, updateBookingStatus, completeBooking, bookingHistory };
