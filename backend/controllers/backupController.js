const { body } = require('express-validator');
const Router = require('../models/Router');
const MikroTikService = require('../services/mikroTikService');

const backupValidators = [body('routerId').isMongoId(), body('name').notEmpty()];

const createBackup = async (req, res) => {
  const router = await Router.findById(req.body.routerId);
  if (!router) return res.status(404).json({ message: 'Router not found' });

  const svc = new MikroTikService(router);
  const result = await svc.backupCreate(req.body.name);
  res.json({ message: 'Backup created', result });
};

const restoreBackup = async (req, res) => {
  const router = await Router.findById(req.body.routerId);
  if (!router) return res.status(404).json({ message: 'Router not found' });

  const svc = new MikroTikService(router);
  const result = await svc.backupRestore(req.body.name);
  res.json({ message: 'Backup restore started', result });
};

module.exports = { createBackup, restoreBackup, backupValidators };
