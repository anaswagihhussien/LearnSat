// utils/i18n.js
// Simple i18n middleware for Arabic/English support
const messages = {
  en: {
    welcome: "Welcome to LearnSat!",
    unauthorized: "Unauthorized access",
    not_found: "Resource not found"
  },
  ar: {
    welcome: "مرحباً بك في ليرن سات!",
    unauthorized: "دخول غير مصرح",
    not_found: "المورد غير موجود"
  }
};

function i18n(req, res, next) {
  const lang = req.headers['accept-language']?.split(',')[0] || 'en';
  req.t = (key) => messages[lang] && messages[lang][key] ? messages[lang][key] : messages['en'][key];
  next();
}

module.exports = i18n;
