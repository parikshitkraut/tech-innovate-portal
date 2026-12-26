import { siteConfig } from '../config.js';
import { getIcon } from '../icons.js';

export function renderHero() {
  return `
    <section class="relative pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden" id="hero">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Executive Keynote Header -->
        <div class="text-center max-w-5xl mx-auto">
          <div class="mb-5">
            <button type="button"
                 class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FAF8F4] border border-amber-700/20 text-xs font-medium text-[#111214] hover:border-amber-700/40 transition-colors shadow-sm"
                 onclick="window.openEnquiryModal('Invite Us to Your Institution')">
              <span class="w-1.5 h-1.5 rounded-full bg-[#9A6F1C] shrink-0"></span>
              <span class="font-semibold text-[#8A6010]">Led by Pravin Sir</span>
              <span class="text-[#6E6E73] hidden sm:inline">&bull; 26 Years of Industrial Experience</span>
              <span class="text-[#9A6F1C] flex items-center">${getIcon('chevronRight', 'w-3.5 h-3.5')}</span>
            </button>
          </div>

          <h1 class="apple-display text-4xl sm:text-5xl lg:text-[4.15rem] font-bold text-[#111214] tracking-tight">
            Where academic excellence <br class="hidden md:inline" />
            becomes <span class="font-serif-editorial italic font-semibold apple-blue-gradient">executive readiness.</span>
          </h1>

          <p class="mt-6 text-lg sm:text-xl text-[#6E6E73] max-w-2xl mx-auto font-normal leading-relaxed tracking-tight">
            ${siteConfig.subtitle}
          </p>

          <!-- Clean Action Row -->
          <div class="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3.5">
            <button type="button" onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                    class="apple-btn-primary w-full sm:w-auto py-3 px-7 whitespace-nowrap">
              <span>Invite Us to Your Institution</span>
            </button>
            <button type="button" onclick="window.openEnquiryModal('Book a Training Session')" 
                    class="apple-btn-secondary w-full sm:w-auto py-3 px-7 whitespace-nowrap">
              ${getIcon('calendar', 'w-4 h-4')}
              <span>Book a Training Session</span>
            </button>
          </div>

          <div class="mt-4 flex items-center justify-center gap-6 text-sm flex-wrap">
            <button type="button" onclick="window.openEnquiryModal('Contact for Campus Placement Training')" class="apple-link">
              <span>Campus Placement Training</span>
              ${getIcon('chevronRight', 'w-4 h-4')}
            </button>
            <a href="#trainer" class="apple-link">
              <span>Meet Pravin Sir</span>
              ${getIcon('chevronRight', 'w-4 h-4')}
            </a>
          </div>
        </div>

        <!-- Cinematic Full-Width Photorealistic Auditorium Showcase -->
        <div class="mt-14 photo-frame aspect-[16/9] max-h-[580px] w-full bg-[#111214]">
          <img src="assets/images/hero-keynote.jpg"
               alt="Distinguished senior corporate mentor delivering a keynote seminar in a sunlit architectural auditorium"
               class="w-full h-full object-cover object-center" />
          
          <!-- Subtle editorial gradient scrim -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none"></div>

          <!-- Frosted Bottom Metrics Strip (Apple Keynote Style) -->
          <div class="absolute inset-x-0 bottom-0 p-4 sm:p-6 md:p-8">
            <div class="frosted-overlay rounded-2xl sm:rounded-3xl p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-white">
              <div class="sm:border-r sm:border-white/15 sm:pr-4">
                <div class="spec-number text-2xl sm:text-4xl text-[#F3D27A]">26+</div>
                <div class="text-xs sm:text-sm font-semibold text-white mt-1">Years Experience</div>
                <div class="text-[11px] text-white/70 hidden sm:block">Industrial Leadership</div>
              </div>
              <div class="lg:border-r lg:border-white/15 lg:pr-4">
                <div class="spec-number text-2xl sm:text-4xl text-white">5</div>
                <div class="text-xs sm:text-sm font-semibold text-white mt-1">Core Tracks</div>
                <div class="text-[11px] text-white/70 hidden sm:block">Soft Skills to Placement</div>
              </div>
              <div class="sm:border-r sm:border-white/15 sm:pr-4">
                <div class="spec-number text-2xl sm:text-4xl text-white">5</div>
                <div class="text-xs sm:text-sm font-semibold text-white mt-1">Institution Types</div>
                <div class="text-[11px] text-white/70 hidden sm:block">Engg, MBA, Pharma, Biotech</div>
              </div>
              <div>
                <div class="spec-number text-2xl sm:text-4xl text-[#F3D27A]">100%</div>
                <div class="text-xs sm:text-sm font-semibold text-white mt-1">Industry Aligned</div>
                <div class="text-[11px] text-white/70 hidden sm:block">Placement Conversion Focus</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Subtle Editorial Caption Under Hero Photograph -->
        <div class="mt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6E6E73] gap-2 px-2">
          <span><strong class="text-[#111214]">${siteConfig.companyLegalName}</strong> &mdash; ${siteConfig.tagline}</span>
          <span>Engineering &bull; Management &bull; Pharmacy &bull; Biotechnology &bull; Corporate</span>
        </div>

      </div>
    </section>
  `;
}
