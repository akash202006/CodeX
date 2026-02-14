const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    workerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    skillCategory: { type: String, required: true },
    status: {
      type: String,
      enum: ['requested', 'accepted', 'rejected', 'on_the_way', 'started', 'completed', 'cancelled'],
      default: 'requested'
    },
    etaMinutes: Number,
    address: String,
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    },
    agreedRate: Number,
    tipAmount: { type: Number, default: 0 },
    commissionPercent: { type: Number, default: 15 },
    totalAmount: { type: Number, default: 0 },
    platformFee: { type: Number, default: 0 },
    workerEarning: { type: Number, default: 0 },
    paymentMethod: { type: String, enum: ['cash', 'card', 'upi', 'wallet'] },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
