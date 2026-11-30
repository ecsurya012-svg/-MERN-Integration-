const jwt = require('jsonwebtoken');
const User = require('../models/UserModel');

const createToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });

// POST /api/users/register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'An account with this email already exists',
      errors: { email: 'An account with this email already exists' },
    });
  }

  const user = await User.create({ name, email, password });

  res.status(201).json({
    success: true,
    message: 'Account created',
    token: createToken(user._id),
    user: user.toPublic(),
  });
};

// POST /api/users/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');

  // Same message for both cases, so nobody can find out which emails exist.
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  res.json({
    success: true,
    message: 'Logged in',
    token: createToken(user._id),
    user: user.toPublic(),
  });
};

// GET /api/users/me  (protected)
const getCurrentUser = (req, res) => {
  res.json({ success: true, user: req.user.toPublic() });
};

module.exports = { registerUser, loginUser, getCurrentUser };
