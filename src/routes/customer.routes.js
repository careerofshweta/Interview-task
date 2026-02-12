const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const {
  createCustomer,
  getCustomers,
  getCustomerById,
} = require('../controllers/customer.controller');

router.post('/', auth, createCustomer);
router.get('/', auth, getCustomers);
router.get('/:id', auth, getCustomerById);

module.exports = router;