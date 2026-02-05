const express = require('express');
const { auth } = require('../middleware/auth');
const { getDashboardStats, emitTorchData } = require('../controllers/analyticsController');

const router = express.Router();
router.use(auth);
router.get('/:routerId/dashboard', getDashboardStats);
router.post('/:routerId/torch', emitTorchData);

module.exports = router;
