const mongoose = require('mongoose');
const { EMAIL_PATTERN, PHONE_PATTERN } = require('../utils/patterns');

const STATUSES = ['Lead', 'Active', 'Inactive'];

const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot be longer than 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [EMAIL_PATTERN, 'Enter a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [PHONE_PATTERN, 'Phone number must be 10 to 15 digits'],
    },
    company: {
      type: String,
      trim: true,
      maxlength: [80, 'Company cannot be longer than 80 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Status must be Lead, Active or Inactive' },
      default: 'Lead',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot be longer than 500 characters'],
      default: '',
    },
    // The logged-in user who owns this customer record.
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// One user cannot save two customers with the same email address.
customerSchema.index({ createdBy: 1, email: 1 }, { unique: true });

module.exports = mongoose.model('Customer', customerSchema);
