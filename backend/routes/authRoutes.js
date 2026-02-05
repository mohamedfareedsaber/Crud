const express = require('express');
const validate = require('../middleware/validators');
const { register, login, registerValidators, loginValidators } = require('../controllers/authController');

const router = express.Router();
router.post('/register', registerValidators, validate, register);
router.post('/login', loginValidators, validate, login);

module.exports = router;
