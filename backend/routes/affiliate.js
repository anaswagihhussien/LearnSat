// routes/affiliate.js
const express = require('express');
const router = express.Router();

// Affiliate program endpoints (mock)
router.get('/links', async (req, res) => {
  res.json([
    { user: 'User1', link: 'https://learnsat.com/ref/abc123', earnings: 50 },
    { user: 'User2', link: 'https://learnsat.com/ref/def456', earnings: 25 }
  ]);
});

router.post('/register', async (req, res) => {
  // Register affiliate (mock)
  res.json({ message: 'Affiliate registered (mock)' });
});

module.exports = router;
