// models/Course.js
const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  lessons: [{
    title: String,
    videoUrl: String,
    pdfUrl: String,
    quiz: [{
      question: String,
      type: { type: String, enum: ['mcq', 'truefalse', 'fillblank'] },
      options: [String],
      answer: mongoose.Schema.Types.Mixed
    }]
  }]
});

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: String,
  coverImage: String,
  price: { type: Number, default: 0 },
  language: { type: String, default: 'en' },
  level: { type: String, enum: ['Beginner','Intermediate','Advanced'], default: 'Beginner' },
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  sections: [sectionSchema],
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  reviews: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: Number,
    comment: String,
    createdAt: { type: Date, default: Date.now }
  }],
  resources: [{
    title: String,
    url: String,
    type: String
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Course', courseSchema);
