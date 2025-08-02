// routes/gamification.js
const express = require('express');
const router = express.Router();

// User points, badges, leaderboard (mock)
router.get('/leaderboard', async (req, res) => {
  res.json([
    { user: 'User1', points: 1200 },
    { user: 'User2', points: 950 }
  ]);
});

router.post('/award', async (req, res) => {
  // Award badge/points (mock)
  res.json({ message: 'Points/badge awarded (mock)' });
});

module.exports = router;
