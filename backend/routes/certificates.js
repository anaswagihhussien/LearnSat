// routes/certificates.js
const express = require('express');
const router = express.Router();
const Certificate = require('../models/Certificate');

// Get certificates for user
router.get('/:userId', async (req, res) => {
  const certs = await Certificate.find({ student: req.params.userId }).populate('course');
  res.json(certs);
});

// Generate certificate (mock)
router.post('/generate', async (req, res) => {
  // Generate certificate logic here
  res.json({ message: 'Certificate generated (mock)' });
});

module.exports = router;
