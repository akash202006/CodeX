const mongoose = require('mongoose');

const workerProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    skillCategory: {
      type: String,
      enum: ['carpenter', 'painter', 'mason', 'welder', 'plumber', 'electrician'],
      required: true
    },
    experienceYears: { type: Number, default: 0 },
    hourlyRate: { type: Number, required: true },
    isVerified: { type: Boolean, default: false },
    verificationStatus: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    emergencyAvailable: { type: Boolean, default: false },
    online: { type: Boolean, default: false },
    ratingAvg: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    skills: [{ type: String }],
    photos: [{ type: String }],
    idProofUrl: String,
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }
    }
  },
  { timestamps: true }
);

workerProfileSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('WorkerProfile', workerProfileSchema);
