// routes/courses.js
const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// Get all courses
router.get('/', async (req, res) => {
  const courses = await Course.find().populate('instructor','name email');
  res.json(courses);
});

// Get single course
router.get('/:id', async (req, res) => {
  const course = await Course.findById(req.params.id).populate('instructor','name email');
  res.json(course);
});

// Create course (admin)
router.post('/', async (req, res) => {
  const course = new Course(req.body);
  await course.save();
  res.status(201).json(course);
});

// Update course (admin)
router.put('/:id', async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(course);
});

// Delete course (admin)
router.delete('/:id', async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: 'Course deleted' });
});

module.exports = router;
