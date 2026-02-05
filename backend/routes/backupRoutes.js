const express = require('express');
const validate = require('../middleware/validators');
const { auth, allowRoles } = require('../middleware/auth');
const { createBackup, restoreBackup, backupValidators } = require('../controllers/backupController');

const router = express.Router();
router.use(auth);
router.post('/create', allowRoles('admin'), backupValidators, validate, createBackup);
router.post('/restore', allowRoles('admin'), backupValidators, validate, restoreBackup);

module.exports = router;
