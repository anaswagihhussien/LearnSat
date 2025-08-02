// LearnSat Ultra-Modern Dashboard
// لوحة تحكم تفاعلية عصرية بالكامل (2025) - مع دعم لغتين ووضع ليلي/فاتح وودجات ورسوم بيانية
// By Cascade AI

// ========== CONFIGURATION & LANGUAGES ==========
const LANGS = {
  en: {
    brand: "LearnSat",
    overview: "Overview",
    courses: "Courses",
    progress: "Progress",
    certificates: "Certificates",
    notifications: "Notifications",
    settings: "Settings",
    admin: "Admin Panel",
    welcome: "Welcome, ",
    enrolledCourses: "Enrolled Courses",
    yourProgress: "Your learning progress",
    certificatesEarned: "Certificates earned",
    unreadNotifications: "Unread notifications",
    recentActivity: "Recent Activity",
    logout: "Logout",
    save: "Save",
    sound: "Sound",
    darkMode: "Dark Mode",
    language: "Language"
  },
  ar: {
    brand: "ليرن سات",
    overview: "الرئيسية",
    courses: "كورساتي",
    progress: "التقدم",
    certificates: "الشهادات",
    notifications: "الإشعارات",
    settings: "الإعدادات",
    admin: "لوحة الأدمن",
    welcome: "مرحباً، ",
    enrolledCourses: "الكورسات المسجلة",
    yourProgress: "تقدمك التعليمي",
    certificatesEarned: "الشهادات المحصلة",
    unreadNotifications: "إشعارات غير مقروءة",
    recentActivity: "آخر النشاطات",
    logout: "تسجيل خروج",
    save: "حفظ",
    sound: "الصوت",
    darkMode: "الوضع الليلي",
    language: "اللغة"
  }
};
let currentLang = localStorage.getItem('dashboard_lang') || 'en';
let isDark = localStorage.getItem('dashboard_dark') === 'true';
let user = JSON.parse(localStorage.getItem('learnsat_user')||'{}') || {name:'User'};

// ========== MAIN RENDER ==========
document.addEventListener('DOMContentLoaded', function() {
  renderDashboard();
});

function renderDashboard() {
  const lang = LANGS[currentLang];
  document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('dark', isDark);
  // Inject main HTML
  document.getElementById('dashboard-root').innerHTML = `
    <nav class="dashboard-navbar glass">
      <span class="brand"><i class="bi bi-mortarboard-fill"></i> ${lang.brand}</span>
      <div class="nav-actions">
        <button class="lang-toggle" id="langToggle">${currentLang === 'ar' ? 'English' : 'العربية'}</button>
        <button class="theme-toggle" id="themeToggle"><i class="bi bi-${isDark ? 'sun' : 'moon'}-fill"></i></button>
        <span id="dashboardUserName">${user.name||user.given_name||'User'}</span>
        <img src="${user.picture||`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name||'User')}&background=6366f1&color=fff&size=48`}" alt="User Avatar" class="user-avatar" id="dashboardUserAvatar">
        <button id="logoutBtn" title="${lang.logout}"><i class="bi bi-box-arrow-right"></i></button>
      </div>
    </nav>
    <aside class="dashboard-sidebar glass" id="dashboardSidebar">
      <nav class="sidebar-nav">
        <a href="#" class="nav-link active" data-section="overview"><i class="bi bi-house-fill"></i><span class="nav-label">${lang.overview}</span></a>
        <a href="#" class="nav-link" data-section="courses"><i class="bi bi-book-fill"></i><span class="nav-label">${lang.courses}</span></a>
        <a href="#" class="nav-link" data-section="progress"><i class="bi bi-graph-up"></i><span class="nav-label">${lang.progress}</span></a>
        <a href="#" class="nav-link" data-section="certificates"><i class="bi bi-award-fill"></i><span class="nav-label">${lang.certificates}</span></a>
        <a href="#" class="nav-link" data-section="notifications"><i class="bi bi-bell-fill"></i><span class="nav-label">${lang.notifications}</span></a>
        <a href="#" class="nav-link" data-section="settings"><i class="bi bi-gear-fill"></i><span class="nav-label">${lang.settings}</span></a>
        <div class="sidebar-spacer"></div>
        <a href="#" class="nav-link" data-section="admin" id="adminPanelLink" style="display:none"><i class="bi bi-shield-lock"></i><span class="nav-label">${lang.admin}</span></a>
      </nav>
    </aside>
    <main class="dashboard-main" id="dashboardMain">
      <section class="dashboard-section" id="section-overview">
        <h1 class="dashboard-title" id="dashboardWelcome">${lang.welcome}<span id="dashboardUserName">${user.name||user.given_name||'User'}</span>!</h1>
        <div class="widget-row">
          <div class="dashboard-widget glass">
            <span class="widget-title">${lang.enrolledCourses}</span>
            <span class="widget-value" id="coursesCount">0</span>
            <span class="widget-desc">${currentLang === 'ar' ? 'الكورسات المسجلة لديك' : 'Courses you are enrolled in'}</span>
            <span class="widget-icon"><i class="bi bi-book"></i></span>
          </div>
          <div class="dashboard-widget glass">
            <span class="widget-title">${lang.progress}</span>
            <span class="widget-value" id="progressPercent">0%</span>
            <span class="widget-desc">${lang.yourProgress}</span>
            <span class="widget-icon"><i class="bi bi-graph-up"></i></span>
          </div>
          <div class="dashboard-widget glass">
            <span class="widget-title">${lang.certificates}</span>
            <span class="widget-value" id="certificatesCount">0</span>
            <span class="widget-desc">${lang.certificatesEarned}</span>
            <span class="widget-icon"><i class="bi bi-award"></i></span>
          </div>
          <div class="dashboard-widget glass">
            <span class="widget-title">${lang.notifications}</span>
            <span class="widget-value" id="notificationsCount">0</span>
            <span class="widget-desc">${lang.unreadNotifications}</span>
            <span class="widget-icon"><i class="bi bi-bell"></i></span>
          </div>
        </div>
        <div class="dashboard-charts">
          <div class="dashboard-chart glass">
            <canvas id="progressChart" height="180"></canvas>
          </div>
          <div class="dashboard-chart glass">
            <canvas id="coursesChart" height="180"></canvas>
          </div>
        </div>
        <div class="dashboard-activity glass" id="activityFeed">
          <h2>${lang.recentActivity}</h2>
          <ul id="activityList"></ul>
        </div>
      </section>
      <!-- باقي الأقسام يتم عرضها ديناميكياً -->
      <section class="dashboard-section" id="section-courses" style="display:none"></section>
      <section class="dashboard-section" id="section-progress" style="display:none"></section>
      <section class="dashboard-section" id="section-certificates" style="display:none"></section>
      <section class="dashboard-section" id="section-notifications" style="display:none"></section>
      <section class="dashboard-section" id="section-settings" style="display:none">
        <h1 class="dashboard-title">${lang.settings}</h1>
        <div class="settings-list">
          <div class="settings-item">
            <label>
              <span><i class="bi bi-moon-stars"></i> ${lang.darkMode}</span>
              <input type="checkbox" id="settingsDarkMode">
            </label>
          </div>
          <div class="settings-item">
            <label>
              <span><i class="bi bi-translate"></i> ${lang.language}</span>
              <select id="settingsLang">
                <option value="en">English</option>
                <option value="ar">العربية</option>
              </select>
            </label>
          </div>
          <div class="settings-item">
            <label>
              <span><i class="bi bi-bell"></i> ${lang.notifications}</span>
              <input type="checkbox" id="settingsNotifications">
            </label>
          </div>
          <div class="settings-item">
            <label>
              <span><i class="bi bi-volume-up"></i> ${lang.sound}</span>
              <input type="checkbox" id="settingsSound">
            </label>
          </div>
          <button id="settingsSave" class="settings-save-btn"><i class="bi bi-save"></i> ${lang.save}</button>
          <span id="settingsSavedMsg" style="display:none;color:#22c55e;margin-right:1em">✔</span>
        </div>
      </section>
      <section class="dashboard-section" id="section-admin" style="display:none"></section>
    </main>
  `;
  bindUIEvents();
  loadUserInfo();
  loadDashboardStats();
}

// ========== UI EVENTS ==========
function bindUIEvents() {
  document.getElementById('langToggle').onclick = function() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('dashboard_lang', currentLang);
    renderDashboard();
  };
  document.getElementById('themeToggle').onclick = function() {
    isDark = !isDark;
    localStorage.setItem('dashboard_dark', isDark);
    renderDashboard();
  };
  document.getElementById('logoutBtn').onclick = function() {
    localStorage.removeItem('learnsat_logged_in');
    localStorage.removeItem('learnsat_user');
    window.location.href = 'auth.html';
  };
  Array.from(document.querySelectorAll('.nav-link')).forEach(link => {
    link.onclick = function(e) {
      e.preventDefault();
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      const section = link.getAttribute('data-section');
      document.querySelectorAll('.dashboard-section').forEach(sec => sec.style.display = 'none');
      document.getElementById('section-' + section).style.display = '';
      if(section === 'settings') {
        renderSettingsSection();
        bindSettingsEvents();
      }
    };
  });
}

// ========== USER INFO ==========
function loadUserInfo() {
  const userData = localStorage.getItem('learnsat_user');
  let user = { name: 'User', picture: '' };
  if (userData) {
    try {
      user = JSON.parse(userData);
      document.getElementById('dashboardUserName').textContent = user.name || user.given_name || 'User';
      const avatar = document.getElementById('dashboardUserAvatar');
      avatar.src = user.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=6366f1&color=fff&size=48`;
      avatar.onerror = function() {
        this.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=6366f1&color=fff&size=48`;
      };
      if (user.role === 'admin') {
        document.getElementById('adminPanelLink').style.display = '';
      }
    } catch {}
  }
}

// ========== DASHBOARD DATA & CHARTS ==========
async function loadDashboardStats() {
  try {
    // Replace URLs with your backend endpoints
    const [courses, certs, notifs, progress, activity] = await Promise.all([
      fetch('/api/courses').then(r => r.json()),
      fetch('/api/certificates/' + getUserId()).then(r => r.json()),
      fetch('/api/notifications/' + getUserId()).then(r => r.json()),
      fetch('/api/progress/' + getUserId()).then(r => r.json()).catch(() => ({ percent: 0 })),
      fetch('/api/activity/' + getUserId()).then(r => r.json()).catch(() => [])
    ]);
    document.getElementById('coursesCount').textContent = courses.length;
    document.getElementById('certificatesCount').textContent = certs.length;
    document.getElementById('notificationsCount').textContent = notifs.filter(n => !n.isRead).length;
    document.getElementById('progressPercent').textContent = (progress.percent || 0) + '%';
    renderProgressChart(progress);
    renderCoursesChart(courses);
    renderActivityFeed(activity);
  } catch (err) {
    // fallback demo data
    document.getElementById('coursesCount').textContent = 4;
    document.getElementById('certificatesCount').textContent = 2;
    document.getElementById('notificationsCount').textContent = 1;
    document.getElementById('progressPercent').textContent = '50%';
    renderProgressChart({ percent: 50 });
    renderCoursesChart([{ title: 'Demo', category: 'Web' }]);
    renderActivityFeed([
      { text: 'Completed "Advanced JavaScript" course', time: '2 hours ago' },
      { text: 'Started "React Development" course', time: '1 day ago' },
      { text: 'Earned "Web Developer" certificate', time: '3 days ago' }
    ]);
  }
}
function getUserId() {
  const userData = localStorage.getItem('learnsat_user');
  if (userData) {
    try {
      const user = JSON.parse(userData);
      return user._id || user.id || '';
    } catch {}
  }
  return '';
}
function renderProgressChart(progress) {
  if (!window.Chart) return;
  const ctx = document.getElementById('progressChart').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Completed', 'Remaining'],
      datasets: [{
        data: [progress.percent || 0, 100 - (progress.percent || 0)],
        backgroundColor: ['#22c55e', '#e5e7eb'],
        borderWidth: 0
      }]
    },
    options: { cutout: '70%', plugins: { legend: { display: false } } }
  });
}
function renderCoursesChart(courses) {
  if (!window.Chart) return;
  const ctx = document.getElementById('coursesChart').getContext('2d');
  const categories = {};
  courses.forEach(c => { categories[c.category] = (categories[c.category] || 0) + 1; });
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(categories),
      datasets: [{
        label: 'Courses',
        data: Object.values(categories),
        backgroundColor: '#6366f1'
      }]
    },
    options: { plugins: { legend: { display: false } } }
  });
}
function renderActivityFeed(activity) {
  const list = document.getElementById('activityList');
  list.innerHTML = '';
  (activity.length ? activity : [{ text: currentLang === 'ar' ? 'لا يوجد نشاط حديث' : 'No recent activity', time: '' }]).forEach(a => {
    const li = document.createElement('li');
    li.textContent = (a.text || a.activity || '') + (a.time ? ' - ' + a.time : '');
    list.appendChild(li);
  });
}

// ========== SETTINGS SECTION ==========
function renderSettingsSection() {
  document.getElementById('settingsDarkMode').checked = isDark;
  document.getElementById('settingsLang').value = currentLang;
  document.getElementById('settingsNotifications').checked = localStorage.getItem('dashboard_notifications') !== 'false';
  document.getElementById('settingsSound').checked = localStorage.getItem('dashboard_sound') !== 'false';
}
function bindSettingsEvents() {
  document.getElementById('settingsDarkMode').onchange = function() {
    isDark = this.checked;
    localStorage.setItem('dashboard_dark', isDark);
    setTheme(isDark);
  };
  document.getElementById('settingsLang').onchange = function() {
    currentLang = this.value;
    localStorage.setItem('dashboard_lang', currentLang);
    setLang(currentLang);
    renderDashboard();
    setTimeout(bindSettingsEvents, 100);
  };
  document.getElementById('settingsNotifications').onchange = function() {
    localStorage.setItem('dashboard_notifications', this.checked);
  };
  document.getElementById('settingsSound').onchange = function() {
    localStorage.setItem('dashboard_sound', this.checked);
  };
  document.getElementById('settingsSave').onclick = function() {
    document.getElementById('settingsSavedMsg').style.display = '';
    setTimeout(()=>document.getElementById('settingsSavedMsg').style.display='none', 1500);
  };
}

// ========== HELPERS ==========
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('dashboard_lang', lang);
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
}
function setTheme(dark) {
  isDark = dark;
  localStorage.setItem('dashboard_dark', dark);
  document.body.classList.toggle('dark', dark);
}
// Inject Chart.js if not loaded
if (!window.Chart) {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
  script.onload = () => {
    loadDashboardStats();
  };
  document.body.appendChild(script);
}

// ========== CONFIGURATION & LANGUAGES ==========
const LANGS = {
  en: {
    brand: "LearnSat",
    overview: "Overview",
    courses: "Courses",
    progress: "Progress",
    certificates: "Certificates",
    notifications: "Notifications",
    settings: "Settings",
    admin: "Admin",
    welcome: "Welcome, ",
    enrolledCourses: "Enrolled Courses",
    yourProgress: "Your learning progress",
    certificatesEarned: "Certificates earned",
    unreadNotifications: "Unread notifications",
    recentActivity: "Recent Activity",
    logout: "Logout"
  },
  ar: {
    brand: "ليرن سات",
    overview: "الرئيسية",
    courses: "كورساتي",
    progress: "التقدم",
    certificates: "الشهادات",
    notifications: "الإشعارات",
    settings: "الإعدادات",
    admin: "لوحة الأدمن",
    welcome: "مرحباً، ",
    enrolledCourses: "الكورسات المسجلة",
    yourProgress: "تقدمك التعليمي",
    certificatesEarned: "الشهادات المحصلة",
    unreadNotifications: "إشعارات غير مقروءة",
    recentActivity: "آخر النشاطات",
    logout: "تسجيل خروج"
  }
};
let currentLang = localStorage.getItem('dashboard_lang') || 'en';
let isDark = localStorage.getItem('dashboard_dark') === 'true';

// ======= إعدادات المستخدم =======
function renderSettingsSection() {
  // إعداد القيم الافتراضية من localStorage
  document.getElementById('settingsDarkMode').checked = isDark;
  document.getElementById('settingsLang').value = currentLang;
  document.getElementById('settingsNotifications').checked = localStorage.getItem('dashboard_notifications') !== 'false';
  document.getElementById('settingsSound').checked = localStorage.getItem('dashboard_sound') !== 'false';
}
function bindSettingsEvents() {
  document.getElementById('settingsDarkMode').onchange = function() {
    isDark = this.checked;
    localStorage.setItem('dashboard_dark', isDark);
    setTheme(isDark);
  };
  document.getElementById('settingsLang').onchange = function() {
    currentLang = this.value;
    localStorage.setItem('dashboard_lang', currentLang);
    setLang(currentLang);
    // إعادة تفعيل الأحداث بعد إعادة رسم الصفحة
    setTimeout(bindSettingsEvents, 100);
  };
  document.getElementById('settingsNotifications').onchange = function() {
    localStorage.setItem('dashboard_notifications', this.checked);
  };
  document.getElementById('settingsSound').onchange = function() {
    localStorage.setItem('dashboard_sound', this.checked);
  };
  document.getElementById('settingsSave').onclick = function() {
    document.getElementById('settingsSavedMsg').style.display = '';
    setTimeout(()=>document.getElementById('settingsSavedMsg').style.display='none', 1500);
  };
}

document.addEventListener('DOMContentLoaded', function() {
  renderSettingsSection();
  bindSettingsEvents();
});

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('dashboard_lang', lang);
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

function setTheme(dark) {
  isDark = dark;
  localStorage.setItem('dashboard_dark', dark);
  document.body.classList.toggle('dark', dark);
}
    // Replace URLs with your backend endpoints
    const [courses, certs, notifs, progress, activity] = await Promise.all([
      fetch('/api/courses').then(r => r.json()),
      fetch('/api/certificates/' + getUserId()).then(r => r.json()),
      fetch('/api/notifications/' + getUserId()).then(r => r.json()),
      fetch('/api/progress/' + getUserId()).then(r => r.json()).catch(() => ({ percent: 0 })),
      fetch('/api/activity/' + getUserId()).then(r => r.json()).catch(() => [])
    ]);
    document.getElementById('coursesCount').textContent = courses.length;
    document.getElementById('certificatesCount').textContent = certs.length;
    document.getElementById('notificationsCount').textContent = notifs.filter(n => !n.isRead).length;
    document.getElementById('progressPercent').textContent = (progress.percent || 0) + '%';
    // Charts
    renderProgressChart(progress);
    renderCoursesChart(courses);
    // Activity
    renderActivityFeed(activity);
  } catch (err) {
    // fallback demo data
    document.getElementById('coursesCount').textContent = 4;
    document.getElementById('certificatesCount').textContent = 2;
    document.getElementById('notificationsCount').textContent = 1;
    document.getElementById('progressPercent').textContent = '50%';
    renderProgressChart({ percent: 50 });
    renderCoursesChart([{ title: 'Demo', category: 'Web' }]);
    renderActivityFeed([
      { text: 'Completed "Advanced JavaScript" course', time: '2 hours ago' },
      { text: 'Started "React Development" course', time: '1 day ago' },
      { text: 'Earned "Web Developer" certificate', time: '3 days ago' }
    ]);
  }
}
function getUserId() {
  const userData = localStorage.getItem('learnsat_user');
  if (userData) {
    try {
      const user = JSON.parse(userData);
      return user._id || user.id || '';
    } catch {}
  }
  return '';
}
function renderProgressChart(progress) {
  const ctx = document.getElementById('progressChart').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Completed', 'Remaining'],
      datasets: [{
        data: [progress.percent || 0, 100 - (progress.percent || 0)],
        backgroundColor: ['#22c55e', '#e5e7eb'],
        borderWidth: 0
      }]
    },
    options: { cutout: '70%', plugins: { legend: { display: false } } }
  });
}
function renderCoursesChart(courses) {
  const ctx = document.getElementById('coursesChart').getContext('2d');
  const categories = {};
  courses.forEach(c => { categories[c.category] = (categories[c.category] || 0) + 1; });
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(categories),
      datasets: [{
        label: 'Courses',
        data: Object.values(categories),
        backgroundColor: '#2563eb'
      }]
    },
    options: { plugins: { legend: { display: false } } }
  });
}
function renderActivityFeed(activity) {
  const list = document.getElementById('activityList');
  list.innerHTML = '';
  (activity.length ? activity : [{ text: 'No recent activity', time: '' }]).forEach(a => {
    const li = document.createElement('li');
    li.textContent = (a.text || a.activity || '') + (a.time ? ' - ' + a.time : '');
    list.appendChild(li);
  });
}

// Initial load
setLang(currentLang);
setTheme(isDark);
loadDashboardStats();
