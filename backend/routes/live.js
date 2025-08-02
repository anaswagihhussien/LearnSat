// routes/live.js
const express = require('express');
const router = express.Router();

// Live session endpoints (mock)
router.get('/sessions', async (req, res) => {
  res.json([
    { id: 1, title: 'Live Math Class', url: 'https://zoom.us/j/123456789', scheduled: '2025-08-01T18:00:00Z' }
  ]);
});

router.post('/schedule', async (req, res) => {
  // Schedule live session (mock)
  res.json({ message: 'Live session scheduled (mock)' });
});

module.exports = router;
