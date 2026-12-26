import { siteConfig } from '../config.js';
import { icons, getIcon } from '../icons.js';

export function renderNavbar(activePage = 'home', sfxEnabled = false) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'trainer', label: 'Pravin Sir' },
    { id: 'programs', label: 'Programs' },
    { id: 'institutions', label: 'Institutions' },
    { id: 'readiness', label: 'Readiness' },
    { id: 'why-choose-us', label: 'Why Us' },
    { id: 'contact', label: 'Contact' }
  ];

  return `
    <header class="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300" id="mainNavbar">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 gap-3">
          
          <!-- Brand Mark: "AI" (Mother & Father's First Letters) -->
          <a href="#home" data-nav="home" class="flex items-center gap-3 group no-underline shrink-0 min-w-0">
            <div class="w-9 h-9 rounded-xl bg-[#111214] border border-amber-500/45 flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105">
              <span class="font-serif-editorial font-bold text-sm tracking-wide text-[#F3D27A]">AI</span>
            </div>
            <div class="flex flex-col min-w-0 leading-none">
              <span class="font-serif-editorial font-semibold text-base tracking-tight text-[#111214] truncate">
                ${siteConfig.companyName}
              </span>
              <span class="text-[9px] text-[#6E6E73] hidden sm:block truncate max-w-[190px] mt-0.5 tracking-wide">
                ${siteConfig.tagline}
              </span>
            </div>
          </a>

          <!-- Centered Desktop Navigation Links -->
          <nav aria-label="Primary Navigation" class="hidden xl:flex items-center gap-0.5">
            ${navItems.map(item => `
              <a href="#${item.id}" 
                 data-nav="${item.id}"
                 ${activePage === item.id ? 'aria-current="page"' : ''}
                 class="nav-link px-3 py-1.5 rounded-full text-xs font-medium tracking-tight transition-colors whitespace-nowrap ${
                   activePage === item.id 
                     ? 'text-[#111214] bg-black/[0.06] font-semibold' 
                     : 'text-[#6E6E73] hover:text-[#111214] hover:bg-black/[0.03]'
                 }">
                ${item.label}
              </a>
            `).join('')}
          </nav>

          <!-- Condensed Tablet/Small-Laptop Nav -->
          <nav aria-label="Primary Navigation" class="hidden lg:flex xl:hidden items-center gap-1">
            ${navItems.filter(i => ['home', 'trainer', 'programs', 'institutions', 'contact'].includes(i.id)).map(item => `
              <a href="#${item.id}" 
                 data-nav="${item.id}"
                 ${activePage === item.id ? 'aria-current="page"' : ''}
                 class="nav-link px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                   activePage === item.id 
                     ? 'text-[#111214] bg-black/[0.06] font-semibold' 
                     : 'text-[#6E6E73] hover:text-[#111214] hover:bg-black/[0.03]'
                 }">
                ${item.label}
              </a>
            `).join('')}
          </nav>

          <!-- Right Controls -->
          <div class="hidden lg:flex items-center gap-2 shrink-0">
            
            <!-- Subtle Sound Control -->
            <button type="button" id="sfxToggleBtn" onclick="window.toggleCyberAudio()" 
                    aria-pressed="${sfxEnabled ? 'true' : 'false'}"
                    class="px-2.5 py-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.07] text-[11px] font-medium text-[#111214] flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    title="Toggle Audio Feedback">
              <div class="eq-container ${sfxEnabled ? 'eq-active' : ''}" id="navEqualizer">
                <span class="eq-bar" style="height: 3px;"></span>
                <span class="eq-bar" style="height: 7px;"></span>
                <span class="eq-bar" style="height: 4px;"></span>
                <span class="eq-bar" style="height: 9px;"></span>
              </div>
              <span id="sfxStatusText">${sfxEnabled ? 'SFX: ON' : 'SFX: OFF'}</span>
            </button>

            <button type="button" onclick="window.openEnquiryModal('Book a Training Session')" 
                    class="apple-btn-primary text-xs py-2 px-4 whitespace-nowrap">
              <span>Book Training</span>
            </button>
          </div>

          <!-- Mobile / Tablet Hamburger -->
          <div class="flex lg:hidden shrink-0">
            <button type="button" id="mobileMenuBtn" aria-label="Toggle Navigation Menu" aria-expanded="false" aria-controls="mobileMenuDrawer" class="p-2 rounded-full text-[#111214] hover:bg-black/[0.05] transition-colors">
              ${icons.menu}
            </button>
          </div>

        </div>
      </div>

      <!-- Mobile Drawer -->
      <div id="mobileMenuDrawer" class="hidden lg:hidden border-b border-black/[0.08] bg-white/95 backdrop-blur-2xl shadow-xl px-4 pt-3 pb-6 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
        ${navItems.map(item => `
          <a href="#${item.id}" 
             data-nav="${item.id}"
             ${activePage === item.id ? 'aria-current="page"' : ''}
             class="mobile-nav-link block px-4 py-2.5 rounded-xl text-[15px] font-medium ${
               activePage === item.id 
                 ? 'text-[#111214] bg-[#F5F5F7] font-semibold' 
                 : 'text-[#6E6E73] hover:text-[#111214] hover:bg-[#F5F5F7]/70'
             }">
            ${item.label}
          </a>
        `).join('')}

        <div class="pt-4 mt-2 border-t border-black/[0.06] space-y-2.5">
          <button type="button" onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                  class="apple-btn-primary w-full justify-center text-sm py-3">
            <span>Invite Us to Your Institution</span>
            ${getIcon('arrowRight', 'w-4 h-4')}
          </button>
          <button type="button" onclick="window.openEnquiryModal('Book a Training Session')" 
                  class="apple-btn-secondary w-full justify-center text-sm py-3">
            <span>Book a Training Session</span>
          </button>
        </div>
      </div>
    </header>
  `;
}
