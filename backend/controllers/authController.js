const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const User = require('../models/User');

const registerValidators = [body('name').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 8 })];
const loginValidators = [body('email').isEmail(), body('password').notEmpty()];

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

const register = async (req, res) => {
  const user = await User.create(req.body);
  const token = signToken(user);
  res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

const login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await user.comparePassword(req.body.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = signToken(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

module.exports = { register, login, registerValidators, loginValidators };
