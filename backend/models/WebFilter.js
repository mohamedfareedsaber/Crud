const mongoose = require('mongoose');

const webFilterSchema = new mongoose.Schema(
  {
    router: { type: mongoose.Schema.Types.ObjectId, ref: 'Router', required: true },
    targetType: { type: String, enum: ['router', 'user'], default: 'router' },
    targetValue: { type: String, default: 'all' },
    blockedDomains: [{ type: String }],
    blockedSni: [{ type: String }],
    blockedCategories: [{ type: String }],
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('WebFilter', webFilterSchema);
