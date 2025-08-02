/**
* Template Name: Learner
* Template URL: https://bootstrapmade.com/learner-bootstrap-course-template/
* Updated: Jul 07 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /*
   * Pricing Toggle
   */

  const pricingContainers = document.querySelectorAll('.pricing-toggle-container');

  pricingContainers.forEach(function(container) {
    const pricingSwitch = container.querySelector('.pricing-toggle input[type="checkbox"]');
    const monthlyText = container.querySelector('.monthly');
    const yearlyText = container.querySelector('.yearly');

    pricingSwitch.addEventListener('change', function() {
      const pricingItems = container.querySelectorAll('.pricing-item');

      if (this.checked) {
        monthlyText.classList.remove('active');
        yearlyText.classList.add('active');
        pricingItems.forEach(item => {
          item.classList.add('yearly-active');
        });
      } else {
        monthlyText.classList.add('active');
        yearlyText.classList.remove('active');
        pricingItems.forEach(item => {
          item.classList.remove('yearly-active');
        });
      }
    });
  });

  // === Language Switcher & Translation (for visible dropdown) ===
  const LANGUAGES = {
    en: { name: 'English', dir: 'ltr', font: 'var(--default-font)' },
    ar: { name: 'العربية', dir: 'rtl', font: 'Tahoma, "Noto Kufi Arabic", Arial, sans-serif' }
  };
  const TRANSLATIONS = {
    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.courses': 'Courses',
      'nav.instructors': 'Instructors',
      'nav.pricing': 'Pricing',
      'nav.blog': 'Blog',
      'nav.more': 'More Pages',
      'nav.contact': 'Contact',
      'nav.enroll': 'Enroll Now',
      'hero.title': 'Transform Your Future with Expert-Led Online Courses',
      'hero.desc': 'Discover thousands of high-quality courses designed by industry professionals. Learn at your own pace, gain in-demand skills, and advance your career from anywhere in the world.',
      'hero.stats.students': 'Students Enrolled',
      'hero.stats.courses': 'Expert Courses',
      'hero.stats.success': 'Success Rate %',
      'hero.browse': 'Browse Courses',
      'hero.learn': 'Learn More',
      'hero.certified': 'Certified Programs',
      'hero.lifetime': 'Lifetime Access',
      'hero.expert': 'Expert Instructors',
      'cta.title': 'About US',
      'cta.desc': 'Join thousands of successful learners who have advanced their careers through our comprehensive online education platform.',
      'cta.feature1': '20+ Expert instructors with industry experience',
      'cta.feature2': 'Certificate of completion for every course',
      'cta.feature3': '24/7 access to course materials and resources',
      'cta.feature4': 'Interactive assignments and real-world projects',
      'cta.browse': 'Browse Courses',
      'cta.enroll': 'Enroll Now',
      'about.title': 'About Us',
      'about.desc': 'Learn more about our mission, vision, and the team behind our platform.',
      'about.ourmission': 'Our Mission',
      'about.ourmissiondesc': 'To empower learners worldwide with accessible, high-quality education.',
      'about.ourteam': 'Our Team',
      'about.ourteamdesc': 'Meet the passionate professionals who make our platform possible.',
      'courses.title': 'Courses',
      'courses.desc': 'Explore our wide range of expert-led courses designed for your success.',
      'courses.featured': 'Featured Courses',
      'courses.featuredDesc': 'Discover our most popular and highly rated courses.',
      'blog.title': 'Blog',
      'blog.desc': 'Read the latest articles, tips, and news from our experts.',
      'blog.recent': 'Recent Blog Posts',
      'blog.recentDesc': 'Stay updated with our most recent blog posts and insights.',
      'contact.title': 'Contact Us',
      'contact.desc': "We'd love to hear from you! Reach out with any questions or feedback.",
      'contact.getintouch': 'Get in Touch',
      'contact.getintouchdesc': 'Fill out the form below and our team will get back to you soon.',
    },
    ar: {
      'nav.home': 'الرئيسية',
      'nav.about': 'من نحن',
      'nav.courses': 'الدورات',
      'nav.instructors': 'المدربون',
      'nav.pricing': 'الأسعار',
      'nav.blog': 'المدونة',
      'nav.more': 'صفحات أخرى',
      'nav.contact': 'اتصل بنا',
      'nav.enroll': 'سجل الآن',
      'hero.title': 'غيّر مستقبلك مع دورات أونلاين يقودها خبراء',
      'hero.desc': 'اكتشف آلاف الدورات عالية الجودة التي صممها محترفون في المجال. تعلّم بالسرعة التي تناسبك، واكتسب مهارات مطلوبة، وطور مستقبلك من أي مكان.',
      'hero.stats.students': 'طلاب مسجلون',
      'hero.stats.courses': 'دورات احترافية',
      'hero.stats.success': 'نسبة النجاح %',
      'hero.browse': 'تصفح الدورات',
      'hero.learn': 'اعرف المزيد',
      'hero.certified': 'برامج معتمدة',
      'hero.lifetime': 'وصول مدى الحياة',
      'hero.expert': 'مدربون خبراء',
      'cta.title': 'من نحن',
      'cta.desc': 'انضم إلى آلاف المتعلمين الناجحين الذين طوروا مسيرتهم عبر منصتنا التعليمية الشاملة.',
      'cta.feature1': '20+ مدرب محترف ذو خبرة عملية',
      'cta.feature2': 'شهادة إتمام لكل دورة',
      'cta.feature3': 'وصول 24/7 لمواد الدورة والموارد',
      'cta.feature4': 'مهام تفاعلية ومشاريع واقعية',
      'cta.browse': 'تصفح الدورات',
      'cta.enroll': 'سجل الآن',
      'about.title': 'من نحن',
      'about.desc': 'تعرف على مهمتنا ورؤيتنا والفريق الذي يقف خلف منصتنا.',
      'about.ourmission': 'مهمتنا',
      'about.ourmissiondesc': 'تمكين المتعلمين حول العالم من خلال تعليم عالي الجودة وسهل الوصول.',
      'about.ourteam': 'فريقنا',
      'about.ourteamdesc': 'تعرف على المحترفين الشغوفين الذين يجعلون منصتنا ممكنة.',
      'courses.title': 'الدورات',
      'courses.desc': 'استكشف مجموعتنا الواسعة من الدورات التي يقودها خبراء لتحقيق نجاحك.',
      'courses.featured': 'الدورات المميزة',
      'courses.featuredDesc': 'اكتشف أكثر دوراتنا شهرة وتقييماً.',
      'blog.title': 'المدونة',
      'blog.desc': 'اقرأ أحدث المقالات والنصائح والأخبار من خبرائنا.',
      'blog.recent': 'أحدث منشورات المدونة',
      'blog.recentDesc': 'ابقَ على اطلاع بأحدث منشوراتنا ورؤانا.',
      'contact.title': 'اتصل بنا',
      'contact.desc': 'يسعدنا التواصل معك! تواصل معنا لأي استفسار أو ملاحظات.',
      'contact.getintouch': 'تواصل معنا',
      'contact.getintouchdesc': 'املأ النموذج أدناه وسيتواصل معك فريقنا قريبًا.',
    }
  };

  function setLanguage(lang) {
    if (!LANGUAGES[lang]) lang = 'en';
    document.documentElement.dir = LANGUAGES[lang].dir;
    document.body.style.fontFamily = LANGUAGES[lang].font;
    localStorage.setItem('site_lang', lang);
    // Translate all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (TRANSLATIONS[lang][key]) {
        el.textContent = TRANSLATIONS[lang][key];
      }
    });
    // Update dropdown label
    const langLabel = document.getElementById('langDropdownLabel');
    if (langLabel) langLabel.textContent = LANGUAGES[lang].name;
  }

  function getCurrentLang() {
    return localStorage.getItem('site_lang') || 'en';
  }

  // Make the dropdown functional
  function setupLangDropdown() {
    const li = document.getElementById('langDropdown');
    const btn = document.getElementById('langDropdownBtn');
    const menu = li ? li.querySelector('.lang-dropdown-menu') : null;
    if (!li || !btn || !menu) return;
    // Toggle dropdown
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      li.classList.toggle('active');
      menu.classList.toggle('dropdown-active');
      btn.querySelector('i').classList.toggle('rotate');
    });
    // Select language
    menu.querySelectorAll('[data-lang]').forEach(a => {
      a.addEventListener('click', function(e) {
        e.preventDefault();
        setLanguage(this.getAttribute('data-lang'));
        li.classList.remove('active');
        menu.classList.remove('dropdown-active');
        btn.querySelector('i').classList.remove('rotate');
      });
    });
    // Close on outside click
    document.addEventListener('click', function(e) {
      if (!li.contains(e.target)) {
        li.classList.remove('active');
        menu.classList.remove('dropdown-active');
        btn.querySelector('i').classList.remove('rotate');
      }
    });
  }

  // On DOM ready
  document.addEventListener('DOMContentLoaded', function() {
    setupLangDropdown();
    setLanguage(getCurrentLang());
  });

})();