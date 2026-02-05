const express = require('express');
const validate = require('../middleware/validators');
const { auth, allowRoles } = require('../middleware/auth');
const { applyWebFilter, listWebFilters, webFilterValidators } = require('../controllers/webFilterController');

const router = express.Router();
router.use(auth);
router.post('/', allowRoles('admin'), webFilterValidators, validate, applyWebFilter);
router.get('/:routerId', listWebFilters);

module.exports = router;
