const WorkerProfile = require('../models/WorkerProfile');
const User = require('../models/User');

async function upsertWorkerProfile(req, res) {
  const payload = { ...req.body, userId: req.user.id };
  const profile = await WorkerProfile.findOneAndUpdate({ userId: req.user.id }, payload, { upsert: true, new: true });
  return res.json(profile);
}

async function toggleOnline(req, res) {
  const profile = await WorkerProfile.findOneAndUpdate(
    { userId: req.user.id },
    { online: req.body.online },
    { new: true }
  );
  return res.json(profile);
}

async function nearbyWorkers(req, res) {
  const { lng, lat, skill, search } = req.query;
  const query = { verificationStatus: 'approved', online: true };
  if (skill) query.skillCategory = skill;

  let profiles = await WorkerProfile.find(query).populate('userId', 'name avatarUrl');
  if (search) {
    profiles = profiles.filter(
      (p) => p.userId?.name?.toLowerCase().includes(search.toLowerCase()) || p.skillCategory.includes(search.toLowerCase())
    );
  }

  const withDistance = profiles.map((p) => {
    const [wLng, wLat] = p.location.coordinates;
    const distanceKm = Math.sqrt((Number(lng) - wLng) ** 2 + (Number(lat) - wLat) ** 2) * 111;
    return { ...p.toObject(), distanceKm: Number(distanceKm.toFixed(1)) };
  });

  return res.json(withDistance.sort((a, b) => a.distanceKm - b.distanceKm));
}

async function workerDetail(req, res) {
  const profile = await WorkerProfile.findById(req.params.id).populate('userId', 'name avatarUrl');
  if (!profile) return res.status(404).json({ message: 'Worker not found' });
  return res.json(profile);
}

async function workerEarnings(req, res) {
  const user = await User.findById(req.user.id);
  return res.json({ availableBalance: user.walletBalance, daily: 1250, weekly: 7800 });
}

module.exports = { upsertWorkerProfile, toggleOnline, nearbyWorkers, workerDetail, workerEarnings };
