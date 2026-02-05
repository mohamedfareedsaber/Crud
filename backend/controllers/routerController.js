const { body } = require('express-validator');
const Router = require('../models/Router');
const MikroTikService = require('../services/mikroTikService');
const { encryptText } = require('../utils/crypto');

const routerValidators = [body('name').notEmpty(), body('host').notEmpty(), body('username').notEmpty(), body('password').notEmpty()];

const addRouter = async (req, res) => {
  const router = await Router.create({
    ...req.body,
    encryptedPassword: encryptText(req.body.password, process.env.CREDENTIAL_SECRET),
  });
  res.status(201).json(router);
};

const listRouters = async (req, res) => {
  const routers = await Router.find().sort({ createdAt: -1 });
  res.json(routers);
};

const testRouterConnection = async (req, res) => {
  const router = await Router.findById(req.params.id);
  if (!router) return res.status(404).json({ message: 'Router not found' });

  const service = new MikroTikService(router);
  try {
    await service.testConnection();
    router.status = 'online';
    await router.save();
    res.json({ ok: true, status: 'online' });
  } catch (e) {
    router.status = 'offline';
    await router.save();
    res.status(400).json({ ok: false, status: 'offline', error: e.message });
  }
};

module.exports = { addRouter, listRouters, testRouterConnection, routerValidators };
