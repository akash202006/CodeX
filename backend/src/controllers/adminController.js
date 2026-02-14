const User = require('../models/User');
const WorkerProfile = require('../models/WorkerProfile');
const Booking = require('../models/Booking');
const AppConfig = require('../models/AppConfig');
const Dispute = require('../models/Dispute');

async function dashboard(req, res) {
  const [totalUsers, activeWorkers, totalBookings, totalEarnings] = await Promise.all([
    User.countDocuments(),
    WorkerProfile.countDocuments({ online: true }),
    Booking.countDocuments(),
    Booking.aggregate([{ $group: { _id: null, revenue: { $sum: '$platformFee' } } }])
  ]);

  return res.json({
    totalUsers,
    activeWorkers,
    totalBookings,
    platformEarnings: totalEarnings[0]?.revenue || 0
  });
}

async function verificationQueue(req, res) {
  const pending = await WorkerProfile.find({ verificationStatus: 'pending' }).populate('userId', 'name phone');
  return res.json(pending);
}

async function verifyWorker(req, res) {
  const profile = await WorkerProfile.findByIdAndUpdate(
    req.params.id,
    { verificationStatus: req.body.status, isVerified: req.body.status === 'approved' },
    { new: true }
  );
  return res.json(profile);
}

async function getConfig(req, res) {
  const config = (await AppConfig.findOne()) || (await AppConfig.create({}));
  return res.json(config);
}

async function updateConfig(req, res) {
  const config = (await AppConfig.findOneAndUpdate({}, req.body, { new: true, upsert: true }));
  return res.json(config);
}

async function listDisputes(req, res) {
  const disputes = await Dispute.find().sort({ createdAt: -1 });
  return res.json(disputes);
}

module.exports = { dashboard, verificationQueue, verifyWorker, getConfig, updateConfig, listDisputes };
