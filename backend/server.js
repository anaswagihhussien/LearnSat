// LearnSat Backend - server.js
// Node.js + Express API
// By Cascade AI

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const i18n = require('./utils/i18n');
const seoRoutes = require('./utils/seo');
const applySecurity = require('./utils/security');
const applyPerformance = require('./utils/performance');
const app = express();

// Middlewares
applySecurity(app);
applyPerformance(app);
app.use(cors());
app.use(i18n); // Multi-language middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/learnsat', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected');
}).catch((err) => {
  console.error('MongoDB connection error:', err);
});

// Routes
app.get('/', (req, res) => {
  res.send('LearnSat API is running!');
});

// Import and use route modules
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/blog', require('./routes/blog'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/certificates', require('./routes/certificates'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/quiz', require('./routes/quiz'));
app.use('/api/support', require('./routes/support'));
app.use('/api/forum', require('./routes/forum'));
app.use('/api/gamification', require('./routes/gamification'));
app.use('/api/affiliate', require('./routes/affiliate'));
app.use('/api/live', require('./routes/live'));
// SEO & meta endpoints
app.use(seoRoutes);


// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
