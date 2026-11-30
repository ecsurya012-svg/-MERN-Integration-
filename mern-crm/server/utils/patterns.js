// Shared by the Mongoose schemas and the validation middleware.
module.exports = {
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  PHONE_PATTERN: /^\+?[0-9]{10,15}$/,
};
