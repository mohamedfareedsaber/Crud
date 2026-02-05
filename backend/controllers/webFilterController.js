const { body } = require('express-validator');
const Router = require('../models/Router');
const WebFilter = require('../models/WebFilter');
const MikroTikService = require('../services/mikroTikService');

const webFilterValidators = [body('routerId').isMongoId(), body('blockedDomains').isArray(), body('blockedSni').isArray(), body('blockedCategories').isArray()];

const applyWebFilter = async (req, res) => {
  const { routerId, targetType = 'router', targetValue = 'all', blockedDomains, blockedSni, blockedCategories } = req.body;
  const router = await Router.findById(routerId);
  if (!router) return res.status(404).json({ message: 'Router not found' });

  const svc = new MikroTikService(router);
  for (const domain of blockedDomains) await svc.addDnsBlock(domain);
  for (const sni of blockedSni) await svc.addTlsSniBlock(sni);

  const record = await WebFilter.findOneAndUpdate(
    { router: routerId, targetType, targetValue },
    { blockedDomains, blockedSni, blockedCategories, enabled: true },
    { new: true, upsert: true }
  );

  res.json({ message: 'Web filtering applied', record });
};

const listWebFilters = async (req, res) => {
  const filters = await WebFilter.find({ router: req.params.routerId });
  res.json(filters);
};

module.exports = { applyWebFilter, listWebFilters, webFilterValidators };
