const mongoose = require('mongoose');

const appUsageSchema = new mongoose.Schema(
  {
    router: { type: mongoose.Schema.Types.ObjectId, ref: 'Router', required: true },
    username: { type: String, required: true },
    appName: { type: String, required: true },
    protocol: String,
    bytesIn: { type: Number, default: 0 },
    bytesOut: { type: Number, default: 0 },
    day: { type: String, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AppUsage', appUsageSchema);
