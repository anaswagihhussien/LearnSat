// routes/quiz.js
const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');

// Get quizzes for course
router.get('/course/:courseId', async (req, res) => {
  const quizzes = await Quiz.find({ course: req.params.courseId });
  res.json(quizzes);
});

// Create quiz (admin)
router.post('/', async (req, res) => {
  const quiz = new Quiz(req.body);
  await quiz.save();
  res.status(201).json(quiz);
});

module.exports = router;
