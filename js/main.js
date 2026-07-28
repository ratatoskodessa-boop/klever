/**
 * Klever LLC — Main Application Script
 * Dynamic interactions, bilingual switching, scroll animations & form handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initLanguageSwitcher();
  initScrollAnimations();
  initFormHandler();
  initBackToTop();
});

/* ==========================================================================
   Header & Mobile Navigation
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (mobileToggle) mobileToggle.textContent = '☰';
      });
    });
  }
}

/* ==========================================================================
   Bilingual Language Switcher (UA / EN)
   ========================================================================== */
let currentLang = 'ua';

const translations = {
  ua: {
    navAbout: "Про нас",
    navComp: "Компетенції",
    navCareers: "Умови праці",
    navTeam: "Команда",
    navContacts: "Контакти",
    heroBadge: "Klever — Екологічність та Інновації",
    heroTitlePrefix: "Перетворюємо простір,",
    heroTitleSuffix: "створюємо сенси",
    heroSub: "Виробник принтованих фотошпалер та картин на полотні європейської якості. 20+ років досвіду та експорт у 40+ країн світу.",
    btnContact: "Зв'язатися з нами",
    btnComp: "Наші компетенції",
    statExp: "Років досвіду",
    statCountries: "Країн експорту",
    statInteriors: "Унікальних інтер'єрів",
    aboutTag: "Про компанію",
    aboutTitle: "Місія, Візія та Цінності",
    aboutDesc: "Ми будуємо бізнес на чесності, відповідальності та прагненні до вдосконалення.",
    visionTitle: "Візія",
    visionText: "Створити один з найуспішніших бізнесів по виробництву кастомізованих фотошпалер у Європі, створюючи робочі місця інтелектуальної праці та сприяючи зростанню економіки України.",
    missionTitle: "Місія",
    missionText: "Зробити перетворення інтер'єру швидким, зручним та захоплюючим. Надихати партнерів, дарувати позитивні емоції кожному клієнту.",
    valuesTitle: "Цінності та принципи",
    valuesText: "Будуємо партнерства за принципом WIN/WIN, створюємо рішення, що приносять радість клієнтам, дотримуємося обіцянок та працюємо прозоро.",
    compTag: "Компетенції",
    compTitle: "Інноваційні технології та сервіс",
    globalTitle: "Представництво у 40+ країнах світу",
    globalDesc: "Наша продукція прикрашає інтер'єри у США, Німеччині, Франції, Італії, Великій Британії та десятках інших країн.",
    teamTag: "Наша команда",
    teamTitle: "Люди — наша головна цінність",
    teamDesc: "Професіонали, об'єднані спільною метою створювати кращу продукцію.",
    careersTitle: "Станьте частиною нашої команди",
    careersText: "Ми цінуємо ініціативність, креативність та прагнення до вдосконалення. Перегляньте наші відкриті вакансії.",
    btnWorkUa: "Ми на Work.ua",
    contactTag: "Зв'яжіться з нами",
    contactTitle: "Контакти та Реквізити",
    formName: "Ваше ім'я",
    formEmail: "Email або телефон",
    formMsg: "Повідомлення",
    btnSend: "Надіслати повідомлення"
  },
  en: {
    navAbout: "About Us",
    navComp: "Competencies",
    navCareers: "Careers",
    navTeam: "Team",
    navContacts: "Contacts",
    heroBadge: "Klever — Sustainability & Innovation",
    heroTitlePrefix: "Transforming Spaces,",
    heroTitleSuffix: "Creating Meaning",
    heroSub: "European quality manufacturer of printed wall murals and canvas art. 20+ years of expertise exporting to 40+ countries globally.",
    btnContact: "Contact Us",
    btnComp: "Our Competencies",
    statExp: "Years of Experience",
    statCountries: "Export Countries",
    statInteriors: "Unique Interiors",
    aboutTag: "About Company",
    aboutTitle: "Mission, Vision & Values",
    aboutDesc: "We build our business on integrity, responsibility, and continuous improvement.",
    visionTitle: "Vision",
    visionText: "To create one of Europe's leading custom wall mural production businesses, fostering intellectual jobs and economic growth.",
    missionTitle: "Mission",
    missionText: "Make interior transformation fast, seamless, and inspiring. Delivering positive emotions and value to every client.",
    valuesTitle: "Values & Principles",
    valuesText: "We build WIN/WIN partnerships, deliver client satisfaction, fulfill promises, and operate with full transparency.",
    compTag: "Competencies",
    compTitle: "Innovative Technologies & Global Service",
    globalTitle: "Presence in 40+ Countries Worldwide",
    globalDesc: "Our interior solutions adorn spaces across USA, Germany, France, Italy, UK, and 35+ other nations.",
    teamTag: "Our Team",
    teamTitle: "People Are Our Greatest Value",
    teamDesc: "Dedicated professionals united by a shared goal to build exceptional products.",
    careersTitle: "Join Our Growing Team",
    careersText: "We value initiative, creativity, and professional growth. Explore our open career opportunities.",
    btnWorkUa: "View Vacancies on Work.ua",
    contactTag: "Get In Touch",
    contactTitle: "Contact Information & Details",
    formName: "Your Name",
    formEmail: "Email or Phone",
    formMsg: "Your Message",
    btnSend: "Send Message"
  }
};

function initLanguageSwitcher() {
  const langBtns = document.querySelectorAll('.lang-btn');

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentLang = currentLang === 'ua' ? 'en' : 'ua';
      updatePageLanguage();
    });
  });
}

function updatePageLanguage() {
  const t = translations[currentLang];
  
  document.querySelectorAll('.lang-text').forEach(el => {
    el.textContent = currentLang.toUpperCase();
  });

  // Update elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.textContent = t[key];
    }
  });
}

/* ==========================================================================
   Scroll Animations & Counter
   ========================================================================== */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        
        // Trigger counter if stat item
        if (entry.target.classList.contains('stat-num')) {
          animateCounter(entry.target);
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.about-card, .comp-card, .team-card, .stat-num, .careers-box').forEach(el => {
    observer.observe(el);
  });
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count') || el.textContent);
  if (isNaN(target)) return;

  let current = 0;
  const increment = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = current + '+';
    }
  }, 35);
}

/* ==========================================================================
   Form Handling
   ========================================================================== */
function initFormHandler() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const origText = btn.textContent;

    btn.textContent = 'Дякуємо! Надіслано ✓';
    btn.style.background = '#10b981';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = origText;
      btn.style.background = '';
      btn.disabled = false;
    }, 4000);
  });
}

/* ==========================================================================
   Back To Top Button
   ========================================================================== */
function initBackToTop() {
  const btt = document.querySelector('.back-to-top');
  if (!btt) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btt.classList.add('active');
    } else {
      btt.classList.remove('active');
    }
  });

  btt.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
