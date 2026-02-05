const DomainVisit = require('../models/DomainVisit');
const AppUsage = require('../models/AppUsage');
const UserSession = require('../models/UserSession');

const getDateLabel = (date = new Date()) => date.toISOString().slice(0, 10);

const upsertDomainVisit = async ({ router, username, domain, category = 'unknown', seconds = 0, bytes = 0 }) => {
  const day = getDateLabel();
  return DomainVisit.findOneAndUpdate(
    { router, username, domain, day },
    { $inc: { totalSeconds: seconds, bytes }, $set: { category } },
    { upsert: true, new: true }
  );
};

const upsertAppUsage = async ({ router, username, appName, protocol = 'mixed', bytesIn = 0, bytesOut = 0 }) => {
  const day = getDateLabel();
  return AppUsage.findOneAndUpdate(
    { router, username, appName, day },
    { $inc: { bytesIn, bytesOut }, $set: { protocol } },
    { upsert: true, new: true }
  );
};

const aggregateUsage = async (routerId, range = 'daily') => {
  const limit = range === 'monthly' ? 30 : range === 'weekly' ? 7 : 1;
  return UserSession.aggregate([
    { $match: { router: routerId } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        bytesIn: { $sum: '$bytesIn' },
        bytesOut: { $sum: '$bytesOut' },
        durationSeconds: { $sum: '$durationSeconds' },
      },
    },
    { $sort: { _id: -1 } },
    { $limit: limit },
  ]);
};

module.exports = { upsertDomainVisit, upsertAppUsage, aggregateUsage };
