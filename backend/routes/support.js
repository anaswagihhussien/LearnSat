// routes/support.js
const express = require('express');
const router = express.Router();

// Contact form submission
router.post('/contact', async (req, res) => {
  // Here you would send email or store ticket in DB
  res.json({ message: 'Contact form submitted (mock)' });
});

// Ticket system (mock)
router.post('/ticket', async (req, res) => {
  // Store ticket in DB
  res.json({ message: 'Support ticket created (mock)' });
});

module.exports = router;
