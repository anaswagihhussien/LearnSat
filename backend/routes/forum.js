// routes/forum.js
const express = require('express');
const router = express.Router();

// Forum Q&A (mock)
router.get('/questions', async (req, res) => {
  // Fetch forum questions from DB
  res.json([{ id: 1, question: 'How to enroll?', answers: [] }]);
});

router.post('/questions', async (req, res) => {
  // Store new question in DB
  res.json({ message: 'Question posted (mock)' });
});

router.post('/answers', async (req, res) => {
  // Store new answer in DB
  res.json({ message: 'Answer posted (mock)' });
});

module.exports = router;
