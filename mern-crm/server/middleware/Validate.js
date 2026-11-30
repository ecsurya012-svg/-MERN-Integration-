const mongoose = require('mongoose');
const Customer = require('../models/CustomerModel');
const { EMAIL_PATTERN, PHONE_PATTERN } = require('../utils/patterns');

const STATUSES = Customer.schema.path('status').enumValues;

// Each rule returns an error message, or null when the value is fine.
const rules = {
  name: (value) => {
    if (!value) return 'Name is required';
    if (value.length < 2 || value.length > 50) return 'Name must be 2 to 50 characters';
    return null;
  },
  email: (value) => {
    if (!value) return 'Email is required';
    if (value.length > 100 || !EMAIL_PATTERN.test(value)) return 'Enter a valid email address';
    return null;
  },
  password: (value) => {
    if (!value) return 'Password is required';
    if (value.length < 6) return 'Password must be at least 6 characters';
    // bcrypt ignores everything after 72 bytes
    if (Buffer.byteLength(value) > 72) return 'Password is too long';
    if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) {
      return 'Password must contain a letter and a number';
    }
    return null;
  },
  phone: (value) => {
    if (!value) return 'Phone number is required';
    if (!PHONE_PATTERN.test(value)) return 'Phone number must be 10 to 15 digits';
    return null;
  },
  company: (value) => (value.length > 80 ? 'Company cannot be longer than 80 characters' : null),
  status: (value) => (STATUSES.includes(value) ? null : 'Status must be Lead, Active or Inactive'),
  notes: (value) => (value.length > 500 ? 'Notes cannot be longer than 500 characters' : null),
};

const CUSTOMER_FIELDS = ['name', 'email', 'phone', 'company', 'status', 'notes'];

const sendValidationError = (res, errors) =>
  res.status(400).json({ success: false, message: 'Please fix the highlighted fields', errors });

/**
 * Checks the listed fields and replaces req.body with a clean copy,
 * so unexpected fields (for example createdBy) never reach the database.
 */
const checkFields = (req, res, next, fields, checks = rules) => {
  const body = req.body || {};
  const errors = {};
  const clean = {};

  for (const field of fields) {
    const raw = body[field] ?? '';

    if (typeof raw !== 'string') {
      errors[field] = `${field} must be text`;
      continue;
    }

    // Passwords are kept exactly as typed; everything else is trimmed.
    const value = field === 'password' ? raw : raw.trim();
    const message = checks[field](value);

    if (message) errors[field] = message;
    else clean[field] = field === 'email' ? value.toLowerCase() : value;
  }

  if (Object.keys(errors).length > 0) return sendValidationError(res, errors);

  req.body = clean;
  next();
};

const validateRegister = (req, res, next) =>
  checkFields(req, res, next, ['name', 'email', 'password']);

// Login only checks that a password was typed. Strength rules apply at registration.
const validateLogin = (req, res, next) =>
  checkFields(req, res, next, ['email', 'password'], {
    ...rules,
    password: (value) => (value ? null : 'Password is required'),
  });

const validateNewCustomer = (req, res, next) => {
  const body = req.body || {};
  // Status is optional when adding a customer.
  req.body = { ...body, status: body.status || 'Lead' };
  checkFields(req, res, next, CUSTOMER_FIELDS);
};

// For updates, only the fields that were sent are checked and changed.
const validateCustomerUpdate = (req, res, next) => {
  const sent = CUSTOMER_FIELDS.filter((field) => req.body?.[field] !== undefined);

  if (sent.length === 0) {
    return res.status(400).json({
      success: false,
      message: `Send at least one field to update: ${CUSTOMER_FIELDS.join(', ')}`,
    });
  }

  checkFields(req, res, next, sent);
};

const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid customer id' });
  }
  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateNewCustomer,
  validateCustomerUpdate,
  validateId,
};
