const mongoose = require('mongoose');

const quotaSchema = new mongoose.Schema(
  {
    router: { type: mongoose.Schema.Types.ObjectId, ref: 'Router', required: true },
    username: { type: String, required: true },
    dataLimitBytes: { type: Number, default: 0 },
    timeLimitSeconds: { type: Number, default: 0 },
    speedLimit: { type: String, default: '1M/1M' },
    usedBytesIn: { type: Number, default: 0 },
    usedBytesOut: { type: Number, default: 0 },
    usedSeconds: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

quotaSchema.index({ router: 1, username: 1 }, { unique: true });

module.exports = mongoose.model('Quota', quotaSchema);
