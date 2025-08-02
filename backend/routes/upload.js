// routes/upload.js
const express = require('express');
const router = express.Router();
const upload = require('../utils/upload');

// Upload course asset (image, video, pdf)
router.post('/file', upload.single('file'), (req, res) => {
  res.json({ url: `/uploads/${req.file.filename}` });
});

module.exports = router;
