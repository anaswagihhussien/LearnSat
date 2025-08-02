// routes/blog.js
const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// Get all posts
router.get('/', async (req, res) => {
  const posts = await Blog.find().populate('author','name email');
  res.json(posts);
});

// Create post
router.post('/', async (req, res) => {
  const post = new Blog(req.body);
  await post.save();
  res.status(201).json(post);
});

// Add comment
router.post('/:id/comments', async (req, res) => {
  const post = await Blog.findById(req.params.id);
  post.comments.push({ user: req.body.user, comment: req.body.comment });
  await post.save();
  res.json(post);
});

module.exports = router;
