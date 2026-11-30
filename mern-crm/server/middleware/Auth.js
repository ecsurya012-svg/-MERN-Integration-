const jwt = require('jsonwebtoken');
const User = require('../models/UserModel');

const reject = (res, message) => res.status(401).json({ success: false, message });

// Allows the request only if it carries a valid "Authorization: Bearer <token>" header.
const protect = async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');

  if (scheme !== 'Bearer' || !token) {
    return reject(res, 'Not authorised. Please log in.');
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    const expired = error.name === 'TokenExpiredError';
    return reject(res, expired ? 'Session expired. Please log in again.' : 'Invalid token. Please log in again.');
  }

  const user = await User.findById(payload.id);
  if (!user) {
    return reject(res, 'This account no longer exists.');
  }

  req.user = user;
  next();
};

module.exports = { protect };
