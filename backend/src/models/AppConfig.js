const mongoose = require('mongoose');

const appConfigSchema = new mongoose.Schema(
  {
    commissionPercent: { type: Number, default: 15 },
    minimumWithdrawal: { type: Number, default: 500 },
    referralReward: { type: Number, default: 50 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('AppConfig', appConfigSchema);
