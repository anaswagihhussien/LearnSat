// routes/notifications.js
const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');

// Get notifications for user
router.get('/:userId', async (req, res) => {
  const notifications = await Notification.find({ user: req.params.userId });
  res.json(notifications);
});

// Mark as read
router.post('/:id/read', async (req, res) => {
  await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
  res.json({ message: 'Marked as read' });
});

module.exports = router;
