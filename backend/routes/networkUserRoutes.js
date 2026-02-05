const express = require('express');
const validate = require('../middleware/validators');
const { auth, allowRoles } = require('../middleware/auth');
const { createHotspotUser, listHotspotUsers, createHotspotUserValidators } = require('../controllers/networkUserController');

const router = express.Router();
router.use(auth);
router.post('/hotspot', allowRoles('admin'), createHotspotUserValidators, validate, createHotspotUser);
router.get('/hotspot/:routerId', listHotspotUsers);

module.exports = router;
