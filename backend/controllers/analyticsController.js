const UserSession = require('../models/UserSession');
const DomainVisit = require('../models/DomainVisit');
const AppUsage = require('../models/AppUsage');
const { aggregateUsage } = require('../services/analyticsService');
const { getIO } = require('../config/socket');

const getDashboardStats = async (req, res) => {
  const { routerId } = req.params;
  const [sessions, domains, apps, aggregate] = await Promise.all([
    UserSession.find({ router: routerId }).sort({ createdAt: -1 }).limit(20),
    DomainVisit.find({ router: routerId }).sort({ updatedAt: -1 }).limit(20),
    AppUsage.find({ router: routerId }).sort({ updatedAt: -1 }).limit(20),
    aggregateUsage(routerId, req.query.range || 'weekly'),
  ]);

  res.json({ sessions, domains, apps, aggregate });
};

const emitTorchData = async (req, res) => {
  const io = getIO();
  const { routerId } = req.params;
  const payload = {
    timestamp: new Date().toISOString(),
    rxMbps: Number((Math.random() * 120).toFixed(2)),
    txMbps: Number((Math.random() * 100).toFixed(2)),
  };

  io.to(`router:${routerId}`).emit('torch:update', payload);
  res.json({ ok: true, payload });
};

module.exports = { getDashboardStats, emitTorchData };
