// utils/mobile.js
// Placeholder for mobile app readiness (API versioning, mobile-specific endpoints, etc.)

function isMobile(req) {
  return /mobile|android|iphone|ipad/i.test(req.headers['user-agent']);
}

module.exports = { isMobile };
