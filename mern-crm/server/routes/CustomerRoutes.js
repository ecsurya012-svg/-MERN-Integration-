const express = require('express');
const {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} = require('../controllers/CustomerController');
const { protect } = require('../middleware/Auth');
const {
  validateNewCustomer,
  validateCustomerUpdate,
  validateId,
} = require('../middleware/Validate');

const router = express.Router();

// All customer routes require a logged-in user.
router.use(protect);

router.route('/').get(getCustomers).post(validateNewCustomer, createCustomer);

router
  .route('/:id')
  .get(validateId, getCustomerById)
  .put(validateId, validateCustomerUpdate, updateCustomer)
  .delete(validateId, deleteCustomer);

module.exports = router;
