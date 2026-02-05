const express = require('express');
const validate = require('../middleware/validators');
const { auth, allowRoles } = require('../middleware/auth');
const { createRule, blockCategoryIps, firewallRuleValidators } = require('../controllers/firewallController');

const router = express.Router();
router.use(auth);
router.post('/rule', allowRoles('admin'), firewallRuleValidators, validate, createRule);
router.post('/category-block', allowRoles('admin'), blockCategoryIps);

module.exports = router;
