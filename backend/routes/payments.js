// routes/payments.js
const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');

// Get all payments (admin)
router.get('/', async (req, res) => {
  const payments = await Payment.find().populate('user course');
  res.json(payments);
});

// Create payment
router.post('/', async (req, res) => {
  const payment = new Payment(req.body);
  await payment.save();
  res.status(201).json(payment);
});

module.exports = router;
