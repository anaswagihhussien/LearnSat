// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Hashed
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  googleId: { type: String },
  facebookId: { type: String },
  avatar: { type: String },
  emailVerified: { type: Boolean, default: false },
  resetToken: { type: String },
  resetTokenExpiry: { type: Date },
  certificates: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Certificate' }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
