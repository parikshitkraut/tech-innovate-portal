/**
 * ===================================================================
 * CORE APPLICATION CONTROLLER - CORPORATE & INSTITUTIONAL TRAINING
 * Routing, 3D Tilt Physics, Neural Canvas, Audio FX & Forms
 * ===================================================================
 */

import { siteConfig } from './config.js';
import { sound } from './audio.js';
import { NeuralCanvas } from './canvas.js';
import { init3DTilt } from './tilt.js';
import { icons } from './icons.js';

import { renderNavbar } from './components/navbar.js';
import { renderHero } from './components/hero.js';
import { renderTrustSection, renderWhyChooseUs } from './components/trustWhy.js';
import { renderCoursesSection } from './components/courses.js';
import { renderInstitutionsSection } from './components/institutions.js';
import { renderIndustryReadinessSection } from './components/industryReadiness.js';
import { renderLeadershipSection } from './components/leadership.js';
import { renderCTA, renderFooter } from './components/ctaFooter.js';
import { renderEnquiryModal } from './components/modal.js';

import { renderAboutPage } from './pages/aboutPage.js';
import { renderCoursesPage } from './pages/coursesPage.js';
import { renderContactPage } from './pages/contactPage.js';

class App {
  constructor() {
    this.currentPage = 'home';
    this.canvas = null;
    this.toastTimeout = null;
    this.lastFocusedElement = null;
    this.init();
  }

  init() {
    // 1. Initialize 60FPS Neural Constellation Canvas
    this.canvas = new NeuralCanvas('neuralCanvas');

    // 2. Setup global listeners once (avoids duplicate listeners / leaks on route change)
    this.setupGlobalListeners();

    // 3. Parse current URL hash & render initial view
    this.handleRoute();

    // 4. Listen to hash changes (back / forward / clicks)
    window.addEventListener('hashchange', () => {
      sound.playWarp();
      this.handleRoute();
    });
  }

  handleRoute() {
    const rawHash = window.location.hash.replace('#', '').trim().toLowerCase();

    // Map aliases
    const routeMap = {
      '': 'home',
      'home': 'home',
      'hero': 'home',
      'about': 'about',
      'trainer': 'trainer',
      'leadership': 'trainer',
      'programs': 'programs',
      'courses': 'programs',
      'institutions': 'institutions',
      'readiness': 'readiness',
      'industry-readiness': 'readiness',
      'why-choose-us': 'why-choose-us',
      'why': 'why-choose-us',
      'contact': 'contact'
    };

    const targetRoute = routeMap[rawHash] || 'home';
    this.currentPage = targetRoute;

    // Update document title
    const pageTitles = {
      home: `${siteConfig.companyName} | Professional Training, Corporate Development & Industry Readiness`,
      about: `About Us | Bridging Academic Education & Industry - ${siteConfig.companyName}`,
      trainer: `About Pravin Sir | 26 Years Industrial Experience - ${siteConfig.companyName}`,
      programs: `Training Programs Offered | Soft Skills, Sales, Marketing, Placements - ${siteConfig.companyName}`,
      institutions: `Institutions We Serve | Engineering, MBA, Pharmacy, Biotech - ${siteConfig.companyName}`,
      readiness: `Industry Readiness Training | ${siteConfig.companyName}`,
      'why-choose-us': `Why Choose Our Training? | 26 Years Proven Depth - ${siteConfig.companyName}`,
      contact: `Institutional Booking & Contact Desk | ${siteConfig.companyName}`
    };
    document.title = pageTitles[this.currentPage] || siteConfig.companyName;

    // Render the view
    this.render(rawHash);

    // Ensure mobile drawer is closed and body scroll is unlocked
    this.setMobileDrawerOpen(false);
    document.body.classList.remove('overflow-hidden');
  }

  render(rawHash = '') {
    const root = document.getElementById('app');
    if (!root) return;

    let pageContent = '';

    switch (this.currentPage) {
      case 'about':
        pageContent = renderAboutPage();
        break;

      case 'trainer':
        pageContent = `
          <div class="pt-28 pb-12">
            ${renderLeadershipSection()}
          </div>
        `;
        break;

      case 'programs':
        pageContent = renderCoursesPage();
        break;

      case 'institutions':
        pageContent = `
          <div class="pt-28 pb-12">
            ${renderInstitutionsSection()}
          </div>
        `;
        break;

      case 'readiness':
        pageContent = `
          <div class="pt-28 pb-12">
            ${renderIndustryReadinessSection()}
          </div>
        `;
        break;

      case 'why-choose-us':
        pageContent = `
          <div class="pt-28 pb-12">
            ${renderWhyChooseUs()}
          </div>
        `;
        break;

      case 'contact':
        pageContent = renderContactPage();
        break;

      case 'home':
      default:
        pageContent = `
          ${renderHero()}
          ${renderTrustSection()}
          ${renderLeadershipSection()}
          ${renderCoursesSection(false)}
          ${renderInstitutionsSection()}
          ${renderIndustryReadinessSection()}
          ${renderWhyChooseUs()}
          ${renderCTA()}
        `;
        break;
    }

    root.innerHTML = `
      ${renderNavbar(this.currentPage, sound.enabled)}
      <main id="mainContent" class="min-h-screen">
        ${pageContent}
      </main>
      ${renderFooter()}
      ${renderEnquiryModal()}
      <div id="toastNotification" role="status" aria-live="polite" class="fixed bottom-6 right-6 z-[60] transform translate-y-24 opacity-0 transition-all duration-300 pointer-events-none"></div>
    `;

    // Sync navbar scroll style immediately after render
    this.updateNavbarScrollEffect();

    // Handle scroll position or section target
    if (this.currentPage === 'home' && rawHash && rawHash !== 'home' && rawHash !== 'hero') {
      const targetElem = document.getElementById(rawHash);
      if (targetElem) {
        setTimeout(() => {
          targetElem.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Initialize interactive features for the newly rendered DOM
    this.initCourseFilters();
    this.initMobileMenu();
    this.initModalBackdrop();
    init3DTilt();
    this.attachAudioTriggers();
  }

  attachAudioTriggers() {
    const interactiveElements = document.querySelectorAll('button, a');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => sound.playHover());
      el.addEventListener('click', () => sound.playClick());
    });
  }

  updateNavbarScrollEffect() {
    const navbar = document.getElementById('mainNavbar');
    if (!navbar) return;

    if (window.scrollY > 40) {
      navbar.classList.add('shadow-sm');
    } else {
      navbar.classList.remove('shadow-sm');
    }
  }

  setMobileDrawerOpen(isOpen) {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileMenuDrawer');
    if (!drawer || !btn) return;

    if (isOpen) {
      drawer.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
      btn.innerHTML = icons.x;
    } else {
      drawer.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = icons.menu;
    }
  }

  initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileMenuDrawer');
    if (!btn || !drawer) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = drawer.classList.contains('hidden');
      this.setMobileDrawerOpen(willOpen);
    });

    drawer.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        this.setMobileDrawerOpen(false);
      });
    });
  }

  initModalBackdrop() {
    const modal = document.getElementById('enquiryModal');
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        window.closeEnquiryModal();
      }
    });
  }

  initCourseFilters() {
    const filterBtns = document.querySelectorAll('.course-filter-btn');
    const cards = document.querySelectorAll('.course-item');
    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.className = 'course-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 text-[#6E6E73] hover:text-[#1D1D1F]';
          b.setAttribute('aria-pressed', 'false');
        });
        btn.className = 'course-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 bg-white text-[#1D1D1F] shadow-sm';
        btn.setAttribute('aria-pressed', 'true');

        const filter = btn.getAttribute('data-filter');
        cards.forEach((card, idx) => {
          const category = card.getAttribute('data-category');
          const matches = filter === 'all' || category === filter;
          if (matches) {
            card.style.display = 'flex';
            if (filter === 'all') {
              card.classList.remove('lg:col-span-6');
              card.classList.toggle('lg:col-span-3', idx < 2);
              card.classList.toggle('lg:col-span-2', idx >= 2);
            } else {
              const visibleCount = Array.from(cards).filter(c => c.getAttribute('data-category') === filter).length;
              card.classList.remove('lg:col-span-2', 'lg:col-span-3', 'lg:col-span-6');
              card.classList.add(visibleCount === 1 ? 'lg:col-span-6' : 'lg:col-span-3');
            }
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  matchProgramOption(select, rawQuery) {
    if (!select || !rawQuery) {
      if (select) select.selectedIndex = 0;
      return;
    }

    const cleaned = rawQuery
      .toLowerCase()
      .replace(/^(book program|program|campus training for|service consultation):\s*/i, '')
      .trim();

    // 1. Direct normalized substring match (either direction)
    for (const opt of select.options) {
      if (!opt.value) continue;
      const optVal = opt.value.toLowerCase();
      if (optVal === cleaned || optVal.includes(cleaned) || cleaned.includes(optVal)) {
        select.value = opt.value;
        return;
      }
    }

    // 2. Keyword alias matching for contextual CTA buttons
    const aliases = [
      { keywords: ['soft skill', 'executive communication'], value: 'Soft Skills & Executive Communication' },
      { keywords: ['sales', 'negotiation'], value: 'Commercial Sales & Negotiation' },
      { keywords: ['marketing', 'brand'], value: 'Strategic Marketing & Brand Management' },
      { keywords: ['placement', 'interview', 'campus recruitment'], value: 'Campus Placement & Interview Readiness' },
      { keywords: ['industry readiness', 'readiness bootcamp', 'corporate transition'], value: 'Industry Readiness & Corporate Transition' },
      { keywords: ['customized', 'custom'], value: 'Customized Training Requirement' },
      { keywords: ['all modules', 'comprehensive', 'institutional', 'corporate'], value: 'Comprehensive Institutional Package' }
    ];

    for (const alias of aliases) {
      if (alias.keywords.some(kw => cleaned.includes(kw))) {
        select.value = alias.value;
        return;
      }
    }

    select.selectedIndex = 0;
  }

  setupGlobalListeners() {
    // Single global scroll listener
    window.addEventListener('scroll', () => this.updateNavbarScrollEffect(), { passive: true });

    // Close modal & mobile drawer on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = document.getElementById('enquiryModal');
        if (modal && !modal.classList.contains('hidden')) {
          window.closeEnquiryModal();
          return;
        }
        const drawer = document.getElementById('mobileMenuDrawer');
        if (drawer && !drawer.classList.contains('hidden')) {
          this.setMobileDrawerOpen(false);
        }
      }
    });

    // Close mobile drawer on outside click & handle same-hash scroll-to-top
    document.addEventListener('click', (e) => {
      const drawer = document.getElementById('mobileMenuDrawer');
      const btn = document.getElementById('mobileMenuBtn');
      if (drawer && !drawer.classList.contains('hidden') && !drawer.contains(e.target) && (!btn || !btn.contains(e.target))) {
        this.setMobileDrawerOpen(false);
      }

      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute('href');
        const currentHash = window.location.hash || '#home';
        if (href && href === currentHash) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          this.setMobileDrawerOpen(false);
        } else if (href === '#home' && !window.location.hash) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          this.setMobileDrawerOpen(false);
        }
      }
    });

    // Cyber Audio Toggle
    window.toggleCyberAudio = () => {
      const active = sound.toggle();
      const sfxText = document.getElementById('sfxStatusText');
      const sfxBtn = document.getElementById('sfxToggleBtn');
      const eq = document.getElementById('navEqualizer');
      if (sfxText) sfxText.innerText = active ? 'SFX: ON' : 'SFX: OFF';
      if (sfxBtn) sfxBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (eq) {
        if (active) eq.classList.add('eq-active');
        else eq.classList.remove('eq-active');
      }
      this.showToast(active ? 'Audio Sound FX Activated' : 'Audio Sound FX Muted');
    };

    // Modal Open Helper
    window.openEnquiryModal = (programName = '') => {
      sound.playWarp();
      this.lastFocusedElement = document.activeElement;

      const modal = document.getElementById('enquiryModal');
      const modalTitle = document.getElementById('modalTitle');
      const select = document.getElementById('modalProgramSelect');
      const form = document.getElementById('modalEnquiryForm');
      const successView = document.getElementById('modalSuccessView');

      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');

        if (form) form.classList.remove('hidden');
        if (successView) successView.classList.add('hidden');
        if (modalTitle) {
          modalTitle.textContent = programName
            ? programName.replace(/^(Book Program|Program|Campus Training for):\s*/i, '')
            : 'Connect With Our Training Team';
        }

        this.matchProgramOption(select, programName);

        const firstInput = form ? form.querySelector('input[name="name"]') : null;
        if (firstInput) {
          setTimeout(() => firstInput.focus(), 50);
        }
      }
    };

    // Modal Close Helper
    window.closeEnquiryModal = () => {
      sound.playClick();
      const modal = document.getElementById('enquiryModal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
        if (this.lastFocusedElement && typeof this.lastFocusedElement.focus === 'function') {
          this.lastFocusedElement.focus();
          this.lastFocusedElement = null;
        }
      }
    };

    // Modal Submit Handler
    window.handleModalSubmit = (e) => {
      e.preventDefault();
      const form = e.target;
      const formData = new FormData(form);
      const data = {
        name: String(formData.get('name') || '').trim(),
        designation: String(formData.get('designation') || '').trim(),
        institution: String(formData.get('institution') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        institutionType: String(formData.get('institutionType') || '').trim(),
        program: String(formData.get('program') || '').trim(),
        batchSize: String(formData.get('batchSize') || '').trim(),
        preferredTimeline: String(formData.get('preferredTimeline') || '').trim(),
        message: String(formData.get('message') || '').trim()
      };

      if (!data.name || !data.designation || !data.institution || !data.email || !data.phone || !data.institutionType || !data.program) {
        this.showToast('Please fill in all required fields.');
        return;
      }

      sound.playSuccess();

      const whatsappText = `*Institutional Training Enquiry*\n` +
        `*Name:* ${data.name} (${data.designation})\n` +
        `*Institution:* ${data.institution}\n` +
        `*Category:* ${data.institutionType}\n` +
        `*Email:* ${data.email}\n` +
        `*Phone:* ${data.phone}\n` +
        `*Program:* ${data.program}\n` +
        `*Batch Size:* ${data.batchSize}\n` +
        (data.preferredTimeline ? `*Timeline:* ${data.preferredTimeline}\n` : '') +
        (data.message ? `*Notes:* ${data.message}` : '');

      const waCleanNumber = siteConfig.contact.whatsappPravin.replace(/[^0-9]/g, '');
      const waLink = `https://wa.me/${waCleanNumber}?text=${encodeURIComponent(whatsappText)}`;

      const waBtn = document.getElementById('modalWhatsAppBtn');
      if (waBtn) {
        waBtn.setAttribute('href', waLink);
      }

      const formEl = document.getElementById('modalEnquiryForm');
      const successView = document.getElementById('modalSuccessView');

      if (formEl && successView) {
        formEl.classList.add('hidden');
        successView.classList.remove('hidden');
      }

      form.reset();
      this.showToast(`Training request for "${data.institution}" ready to send!`);
    };

    // Page Form Submit Handler
    window.handlePageContactSubmit = (e) => {
      e.preventDefault();
      const form = e.target;
      const formData = new FormData(form);
      const data = {
        name: String(formData.get('name') || '').trim(),
        designation: String(formData.get('designation') || '').trim(),
        institution: String(formData.get('institution') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        institutionCategory: String(formData.get('institutionCategory') || '').trim(),
        program: String(formData.get('program') || '').trim(),
        message: String(formData.get('message') || '').trim()
      };

      if (!data.name || !data.designation || !data.institution || !data.email || !data.phone || !data.institutionCategory || !data.program) {
        this.showToast('Please fill in all required fields.');
        return;
      }

      sound.playSuccess();

      const whatsappText = `*Institutional Training Enquiry*\n` +
        `*Name:* ${data.name} (${data.designation})\n` +
        `*Institution:* ${data.institution}\n` +
        `*Category:* ${data.institutionCategory}\n` +
        `*Email:* ${data.email}\n` +
        `*Phone:* ${data.phone}\n` +
        `*Program:* ${data.program}\n` +
        (data.message ? `*Details:* ${data.message}` : '');

      const waCleanNumber = siteConfig.contact.whatsapp.replace(/[^0-9]/g, '');
      const waLink = `https://wa.me/${waCleanNumber}?text=${encodeURIComponent(whatsappText)}`;

      const waBtn = document.getElementById('pageWhatsAppBtn');
      if (waBtn) {
        waBtn.setAttribute('href', waLink);
      }

      const successMsg = document.getElementById('pageFormSuccess');
      if (successMsg) {
        successMsg.classList.remove('hidden');
      }

      form.reset();
      this.showToast(`Institutional request for "${data.institution}" ready to send!`);
    };
  }

  showToast(message) {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;

    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }

    // Build DOM safely to prevent XSS from user-supplied strings
    toast.textContent = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'px-4 py-2.5 rounded-full bg-[#1D1D1F] text-white shadow-xl flex items-center gap-2.5 max-w-sm';

    const dot = document.createElement('span');
    dot.className = 'w-2 h-2 rounded-full bg-[#0071E3] animate-pulse shrink-0';

    const text = document.createElement('span');
    text.className = 'text-xs font-medium break-words';
    text.textContent = message;

    wrapper.appendChild(dot);
    wrapper.appendChild(text);
    toast.appendChild(wrapper);

    toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    this.toastTimeout = setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
      this.toastTimeout = null;
    }, 4000);
  }
}

// Instantiate on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  new App();
});
