const Customer = require('../models/customer.model');

exports.createCustomer = async (req, res) => {
  const customer = await Customer.create({
    ...req.body,
    user: req.user.userId,
  });

  res.status(201).json(customer);
};

exports.getCustomers = async (req, res) => {
  const customers = await Customer.find({ user: req.user.userId });
  res.json(customers);
};

exports.getCustomerById = async (req, res) => {
  const customer = await Customer.findOne({
    _id: req.params.id,
    user: req.user.userId,
  });

  if (!customer)
    return res.status(404).json({ message: 'Customer not found' });

  res.json(customer);
};