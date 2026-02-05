const mongoose = require('mongoose');

const routerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    host: { type: String, required: true },
    port: { type: Number, default: 8728 },
    username: { type: String, required: true },
    encryptedPassword: { type: String, required: true },
    apiSsl: { type: Boolean, default: false },
    notes: String,
    status: { type: String, enum: ['online', 'offline', 'unknown'], default: 'unknown' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Router', routerSchema);
