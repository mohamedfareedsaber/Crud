const Quota = require('../models/Quota');
const UserSession = require('../models/UserSession');

const syncQuotaUsage = async (routerId, username, bytesIn, bytesOut, sessionDurationSeconds) => {
  const quota = await Quota.findOne({ router: routerId, username, active: true });
  if (!quota) return { exceeded: false, quota: null };

  quota.usedBytesIn += bytesIn;
  quota.usedBytesOut += bytesOut;
  quota.usedSeconds += sessionDurationSeconds;
  await quota.save();

  const totalBytes = quota.usedBytesIn + quota.usedBytesOut;
  const exceeded =
    (quota.dataLimitBytes > 0 && totalBytes >= quota.dataLimitBytes) ||
    (quota.timeLimitSeconds > 0 && quota.usedSeconds >= quota.timeLimitSeconds);

  return { exceeded, quota };
};

const closeSession = async (sessionId, disconnectedByQuota = false) => {
  const session = await UserSession.findById(sessionId);
  if (!session) return null;
  session.endedAt = new Date();
  session.durationSeconds = Math.floor((session.endedAt - session.startedAt) / 1000);
  session.disconnectedByQuota = disconnectedByQuota;
  return session.save();
};

module.exports = { syncQuotaUsage, closeSession };
