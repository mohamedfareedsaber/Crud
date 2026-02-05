const { body } = require('express-validator');
const Router = require('../models/Router');
const MikroTikService = require('../services/mikroTikService');

const firewallRuleValidators = [body('routerId').isMongoId(), body('type').isIn(['filter', 'nat', 'mangle']), body('params').isObject()];

const createRule = async (req, res) => {
  const router = await Router.findById(req.body.routerId);
  if (!router) return res.status(404).json({ message: 'Router not found' });

  const svc = new MikroTikService(router);
  const result = await svc.createFirewallRule(req.body.type, req.body.params);
  res.status(201).json({ message: 'Firewall rule created', result });
};

const blockCategoryIps = async (req, res) => {
  const { routerId, categoryName, ips } = req.body;
  const router = await Router.findById(routerId);
  if (!router) return res.status(404).json({ message: 'Router not found' });

  const svc = new MikroTikService(router);
  for (const ip of ips) {
    await svc.createFirewallRule('filter', {
      chain: 'forward',
      dstAddress: ip,
      action: 'drop',
      comment: `category_${categoryName}`,
    });
  }
  res.json({ message: 'Category IP blocking applied', count: ips.length });
};

module.exports = { createRule, blockCategoryIps, firewallRuleValidators };
