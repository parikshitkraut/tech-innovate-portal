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
    this.init();
  }

  init() {
    // 1. Initialize 60FPS Neural Constellation Canvas
    this.canvas = new NeuralCanvas('neuralCanvas');

    // 2. Parse current URL hash
    this.handleRoute();

    // 3. Listen to hash changes (back / forward / clicks)
    window.addEventListener('hashchange', () => {
      sound.playWarp();
      this.handleRoute();
    });

    // 4. Setup global listeners
    this.setupGlobalListeners();
  }

  handleRoute() {
    const rawHash = window.location.hash.replace('#', '').trim();
    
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
      trainer: `About Trainer Pravin | 26 Years Industrial Experience - ${siteConfig.companyName}`,
      programs: `Training Programs Offered | Soft Skills, Sales, Marketing, Placements - ${siteConfig.companyName}`,
      institutions: `Institutions We Serve | Engineering, MBA, Pharmacy, Biotech - ${siteConfig.companyName}`,
      readiness: `Industry Readiness Training | ${siteConfig.companyName}`,
      'why-choose-us': `Why Choose Our Training? | 26 Years Proven Depth - ${siteConfig.companyName}`,
      contact: `Institutional Booking & Contact Desk | ${siteConfig.companyName}`
    };
    document.title = pageTitles[this.currentPage] || siteConfig.companyName;

    // Render the view
    this.render(rawHash);

    // Close mobile drawer if open
    const drawer = document.getElementById('mobileMenuDrawer');
    if (drawer && !drawer.classList.contains('hidden')) {
      drawer.classList.add('hidden');
    }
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
      ${renderNavbar(this.currentPage)}
      <main id="mainContent" class="min-h-screen">
        ${pageContent}
      </main>
      ${renderFooter()}
      ${renderEnquiryModal()}
      <div id="toastNotification" class="fixed bottom-6 right-6 z-50 transform translate-y-24 opacity-0 transition-all duration-300 pointer-events-none"></div>
    `;

    // Handle scroll position or section target
    if (this.currentPage === 'home' && rawHash && rawHash !== 'home') {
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

    // Initialize interactive features
    this.initCourseFilters();
    this.initMobileMenu();
    this.initNavbarScrollEffect();

    // Initialize 3D tilt physics
    init3DTilt();

    // Attach audio feedback
    this.attachAudioTriggers();
  }

  attachAudioTriggers() {
    const interactiveElements = document.querySelectorAll('button, a, .bento-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => sound.playHover());
      el.addEventListener('click', () => sound.playClick());
    });
  }

  initNavbarScrollEffect() {
    const navbar = document.getElementById('mainNavbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('shadow-2xl', 'shadow-black/70', 'bg-[#080B18]/98');
      } else {
        navbar.classList.remove('shadow-2xl', 'shadow-black/70', 'bg-[#080B18]/98');
      }
    });
  }

  initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileMenuDrawer');
    if (btn && drawer) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        drawer.classList.toggle('hidden');
      });
    }
  }

  initCourseFilters() {
    const filterBtns = document.querySelectorAll('.course-filter-btn');
    const cards = document.querySelectorAll('.course-item');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sound.playClick();
        filterBtns.forEach(b => {
          b.className = 'course-filter-btn px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 bg-white/[0.06] text-slate-300 border border-white/10 hover:bg-white/15 hover:text-white';
        });
        btn.className = 'course-filter-btn px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 bg-amber-400 text-black shadow-lg shadow-amber-400/20';

        const filter = btn.getAttribute('data-filter');
        cards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  setupGlobalListeners() {
    // Cyber Audio Toggle
    window.toggleCyberAudio = () => {
      const active = sound.toggle();
      const sfxText = document.getElementById('sfxStatusText');
      const eq = document.getElementById('navEqualizer');
      if (sfxText) sfxText.innerText = active ? 'SFX: ON' : 'SFX: OFF';
      if (eq) {
        if (active) eq.classList.add('eq-active');
        else eq.classList.remove('eq-active');
      }
      this.showToast(active ? 'Audio Sound FX Activated 🔊' : 'Audio Sound FX Muted 🔇');
    };

    // Modal Open Helper
    window.openEnquiryModal = (programName = '') => {
      sound.playWarp();
      const modal = document.getElementById('enquiryModal');
      const select = document.getElementById('modalProgramSelect');
      const form = document.getElementById('modalEnquiryForm');
      const successView = document.getElementById('modalSuccessView');

      if (modal) {
        modal.classList.remove('hidden');
        if (form) form.classList.remove('hidden');
        if (successView) successView.classList.add('hidden');

        if (select && programName) {
          let found = false;
          for (let opt of select.options) {
            if (opt.value.toLowerCase().includes(programName.toLowerCase())) {
              select.value = opt.value;
              found = true;
              break;
            }
          }
          if (!found) {
            select.selectedIndex = 0;
          }
        }
      }
    };

    // Modal Close Helper
    window.closeEnquiryModal = () => {
      sound.playClick();
      const modal = document.getElementById('enquiryModal');
      if (modal) {
        modal.classList.add('hidden');
      }
    };

    // Modal Submit Handler
    window.handleModalSubmit = (e) => {
      e.preventDefault();
      sound.playSuccess();
      const form = e.target;
      const formData = new FormData(form);
      const data = {
        name: formData.get('name') || '',
        designation: formData.get('designation') || '',
        institution: formData.get('institution') || '',
        email: formData.get('email') || '',
        phone: formData.get('phone') || '',
        institutionType: formData.get('institutionType') || '',
        program: formData.get('program') || '',
        batchSize: formData.get('batchSize') || '',
        preferredTimeline: formData.get('preferredTimeline') || '',
        message: formData.get('message') || ''
      };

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

      const formEl = document.getElementById('modalEnquiryForm');
      const successView = document.getElementById('modalSuccessView');

      if (formEl && successView) {
        formEl.classList.add('hidden');
        successView.classList.remove('hidden');
      }

      form.reset();
      this.showToast(`Training request for "${data.institution}" logged successfully!`);
    };

    // Page Form Submit Handler
    window.handlePageContactSubmit = (e) => {
      e.preventDefault();
      sound.playSuccess();
      const form = e.target;
      const successMsg = document.getElementById('pageFormSuccess');
      if (successMsg) {
        successMsg.classList.remove('hidden');
      }
      form.reset();
      this.showToast('Institutional training request received!');
    };
  }

  showToast(message) {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;

    toast.innerHTML = `
      <div class="px-5 py-3 rounded-xl bg-[#0F172A] border border-amber-500/40 text-white shadow-2xl flex items-center gap-3">
        <span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
        <span class="text-sm font-medium font-mono">${message}</span>
      </div>
    `;
    toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
    }, 4000);
  }
}

// Instantiate on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  new App();
});
