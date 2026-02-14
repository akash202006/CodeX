const Review = require('../models/Review');
const WorkerProfile = require('../models/WorkerProfile');

async function addReview(req, res) {
  const review = await Review.create({ ...req.body, fromUserId: req.user.id });

  const workerProfile = await WorkerProfile.findOne({ userId: review.toUserId });
  if (workerProfile) {
    const count = workerProfile.reviewCount + 1;
    workerProfile.ratingAvg = Number(((workerProfile.ratingAvg * workerProfile.reviewCount + review.rating) / count).toFixed(2));
    workerProfile.reviewCount = count;
    await workerProfile.save();
  }

  return res.status(201).json(review);
}

module.exports = { addReview };
