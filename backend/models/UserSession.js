const mongoose = require('mongoose');

const userSessionSchema = new mongoose.Schema(
  {
    router: { type: mongoose.Schema.Types.ObjectId, ref: 'Router', required: true },
    username: { type: String, required: true },
    ipAddress: String,
    macAddress: String,
    bytesIn: { type: Number, default: 0 },
    bytesOut: { type: Number, default: 0 },
    startedAt: { type: Date, default: Date.now },
    endedAt: Date,
    durationSeconds: { type: Number, default: 0 },
    disconnectedByQuota: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('UserSession', userSessionSchema);
