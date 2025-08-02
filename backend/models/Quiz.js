// models/Quiz.js
const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  section: { type: String },
  questions: [{
    question: String,
    type: { type: String, enum: ['mcq','truefalse','fillblank'] },
    options: [String],
    answer: mongoose.Schema.Types.Mixed
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Quiz', quizSchema);
