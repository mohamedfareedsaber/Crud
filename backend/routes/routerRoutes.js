const express = require('express');
const validate = require('../middleware/validators');
const { auth, allowRoles } = require('../middleware/auth');
const { addRouter, listRouters, testRouterConnection, routerValidators } = require('../controllers/routerController');

const router = express.Router();
router.use(auth);
router.get('/', listRouters);
router.post('/', allowRoles('admin'), routerValidators, validate, addRouter);
router.post('/:id/test', allowRoles('admin'), testRouterConnection);

module.exports = router;
