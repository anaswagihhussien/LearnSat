// utils/security.js
const helmet = require('helmet');
const xss = require('xss-clean');
const rateLimit = require('express-rate-limit');

function applySecurity(app) {
  app.use(helmet());
  app.use(xss());
  app.use(rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 200, // limit each IP to 200 requests per windowMs
    message: 'Too many requests, please try again later.'
  }));
}

module.exports = applySecurity;
