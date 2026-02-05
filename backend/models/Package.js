const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    speedLimit: { type: String, default: '2M/2M' },
    dataLimitBytes: { type: Number, default: 0 },
    timeLimitSeconds: { type: Number, default: 0 },
    price: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Package', packageSchema);
