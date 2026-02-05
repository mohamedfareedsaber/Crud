const { body } = require('express-validator');
const Router = require('../models/Router');
const Quota = require('../models/Quota');
const MikroTikService = require('../services/mikroTikService');

const createHotspotUserValidators = [body('routerId').isMongoId(), body('username').notEmpty(), body('password').notEmpty()];

const createHotspotUser = async (req, res) => {
  const { routerId, username, password, profile, address, quota } = req.body;
  const router = await Router.findById(routerId);
  if (!router) return res.status(404).json({ message: 'Router not found' });

  const svc = new MikroTikService(router);
  await svc.addHotspotUser({ username, password, profile, address });

  if (quota) {
    await Quota.findOneAndUpdate(
      { router: router._id, username },
      { router: router._id, username, ...quota },
      { upsert: true, new: true }
    );
  }

  res.status(201).json({ message: 'Hotspot user created', username });
};

const listHotspotUsers = async (req, res) => {
  const router = await Router.findById(req.params.routerId);
  if (!router) return res.status(404).json({ message: 'Router not found' });
  const svc = new MikroTikService(router);
  const users = await svc.listHotspotUsers();
  res.json(users);
};

module.exports = { createHotspotUser, listHotspotUsers, createHotspotUserValidators };
