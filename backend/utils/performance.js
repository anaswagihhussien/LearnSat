// utils/performance.js
// Middleware for performance optimization (compression, caching, etc.)
const compression = require('compression');

function applyPerformance(app) {
  app.use(compression());
  // Add cache headers as needed
  app.use((req, res, next) => {
    res.set('Cache-Control', 'public, max-age=3600');
    next();
  });
}

module.exports = applyPerformance;
