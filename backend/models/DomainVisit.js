const mongoose = require('mongoose');

const domainVisitSchema = new mongoose.Schema(
  {
    router: { type: mongoose.Schema.Types.ObjectId, ref: 'Router', required: true },
    username: { type: String, required: true },
    domain: { type: String, required: true },
    category: { type: String, default: 'unknown' },
    totalSeconds: { type: Number, default: 0 },
    bytes: { type: Number, default: 0 },
    day: { type: String, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DomainVisit', domainVisitSchema);
