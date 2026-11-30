const Customer = require('../models/CustomerModel');

// Every query includes createdBy, so users can only reach their own customers.
const ownedBy = (req) => ({ _id: req.params.id, createdBy: req.user._id });

const sendNotFound = (res) =>
  res.status(404).json({ success: false, message: 'Customer not found' });

// GET /api/customers
const getCustomers = async (req, res) => {
  const customers = await Customer.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: customers.length, customers });
};

// GET /api/customers/:id
const getCustomerById = async (req, res) => {
  const customer = await Customer.findOne(ownedBy(req));
  if (!customer) return sendNotFound(res);

  res.json({ success: true, customer });
};

// POST /api/customers
const createCustomer = async (req, res) => {
  const customer = await Customer.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json({ success: true, message: 'Customer added', customer });
};

// PUT /api/customers/:id
const updateCustomer = async (req, res) => {
  const customer = await Customer.findOne(ownedBy(req));
  if (!customer) return sendNotFound(res);

  customer.set(req.body);
  await customer.save(); // runs the schema validators again

  res.json({ success: true, message: 'Customer updated', customer });
};

// DELETE /api/customers/:id
const deleteCustomer = async (req, res) => {
  const customer = await Customer.findOneAndDelete(ownedBy(req));
  if (!customer) return sendNotFound(res);

  res.json({ success: true, message: 'Customer deleted', id: customer._id });
};

module.exports = {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
};
