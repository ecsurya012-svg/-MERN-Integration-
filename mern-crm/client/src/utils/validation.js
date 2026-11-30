// The same rules as the backend, so users see mistakes before sending the form.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9]{10,15}$/;

export const STATUSES = ['Lead', 'Active', 'Inactive'];

const name = (value) => {
  const text = value.trim();
  if (!text) return 'Name is required';
  if (text.length < 2 || text.length > 50) return 'Name must be 2 to 50 characters';
  return '';
};

const email = (value) => {
  const text = value.trim();
  if (!text) return 'Email is required';
  if (text.length > 100 || !EMAIL_PATTERN.test(text)) return 'Enter a valid email address';
  return '';
};

const newPassword = (value) => {
  if (!value) return 'Password is required';
  if (value.length < 6) return 'Password must be at least 6 characters';
  if (new TextEncoder().encode(value).length > 72) return 'Password is too long';
  if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) {
    return 'Password must contain a letter and a number';
  }
  return '';
};

export const loginRules = {
  email,
  password: (value) => (value ? '' : 'Password is required'),
};

export const registerRules = {
  name,
  email,
  password: newPassword,
  confirmPassword: (value, values) => {
    if (!value) return 'Type the password again';
    return value === values.password ? '' : 'Passwords do not match';
  },
};

export const customerRules = {
  name,
  email,
  phone: (value) => {
    const text = value.trim();
    if (!text) return 'Phone number is required';
    return PHONE_PATTERN.test(text) ? '' : 'Enter 10 to 15 digits, without spaces';
  },
  company: (value) =>
    value.trim().length > 80 ? 'Company cannot be longer than 80 characters' : '',
  status: (value) => (STATUSES.includes(value) ? '' : 'Choose a status'),
  notes: (value) =>
    value.trim().length > 500 ? 'Notes cannot be longer than 500 characters' : '',
};
