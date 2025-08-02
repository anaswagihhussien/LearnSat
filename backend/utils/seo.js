// utils/seo.js
// SEO middleware for setting meta tags, sitemap, robots.txt, etc.
const express = require('express');
const router = express.Router();

// robots.txt
router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send("User-agent: *\nDisallow:");
});

// sitemap.xml (placeholder, should generate dynamically)
router.get('/sitemap.xml', (req, res) => {
  res.type('application/xml').send(`<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"></urlset>`);
});

module.exports = router;
