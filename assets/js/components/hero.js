import { siteConfig } from '../config.js';
import { getIcon } from '../icons.js';

export function renderHero() {
  return `
    <section class="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden" id="hero">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Centered Keynote Hero -->
        <div class="text-center max-w-4xl mx-auto">
          <div class="mb-5">
            <button type="button"
                 class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-xs font-medium text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors"
                 onclick="window.openEnquiryModal('Invite Us to Your Institution')">
              <span class="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0"></span>
              <span>Academic-to-Industry Training</span>
              <span class="text-[#6E6E73] hidden sm:inline">&bull; 26 Years Industrial Experience</span>
              <span class="text-[#0066CC] flex items-center">${getIcon('chevronRight', 'w-3.5 h-3.5')}</span>
            </button>
          </div>

          <h1 class="apple-display text-4xl sm:text-6xl md:text-7xl font-bold text-[#1D1D1F] tracking-tight">
            Bridge the gap. <br />
            <span class="apple-blue-gradient">Build what’s next.</span>
          </h1>

          <p class="mt-6 text-lg sm:text-xl text-[#6E6E73] max-w-2xl mx-auto font-normal leading-relaxed tracking-tight">
            ${siteConfig.subtitle}
          </p>

          <!-- Clean Apple Action Row -->
          <div class="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3.5">
            <button type="button" onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                    class="apple-btn-primary w-full sm:w-auto py-3 px-6 whitespace-nowrap">
              <span>Invite Us to Your Institution</span>
            </button>
            <button type="button" onclick="window.openEnquiryModal('Book a Training Session')" 
                    class="apple-btn-secondary w-full sm:w-auto py-3 px-6 whitespace-nowrap">
              ${getIcon('calendar', 'w-4 h-4')}
              <span>Book a Training Session</span>
            </button>
          </div>

          <div class="mt-4 flex items-center justify-center gap-5 text-sm flex-wrap">
            <button type="button" onclick="window.openEnquiryModal('Contact for Campus Placement Training')" class="apple-link">
              <span>Campus Placement Training</span>
              ${getIcon('chevronRight', 'w-4 h-4')}
            </button>
            <a href="#trainer" class="apple-link">
              <span>Meet Trainer Pravin</span>
              ${getIcon('chevronRight', 'w-4 h-4')}
            </a>
          </div>
        </div>

        <!-- Apple Bento Grid: 4 Equal Metric Tiles -->
        <div class="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div class="apple-tile p-6 sm:p-8 text-center">
            <div class="spec-number text-3xl sm:text-5xl text-[#1D1D1F]">26<span class="text-[#0071E3]">+</span></div>
            <div class="text-sm font-semibold text-[#1D1D1F] mt-2">Years Experience</div>
            <div class="text-xs text-[#6E6E73] mt-0.5">Industrial Leadership</div>
          </div>
          <div class="apple-tile p-6 sm:p-8 text-center">
            <div class="spec-number text-3xl sm:text-5xl text-[#1D1D1F]">5</div>
            <div class="text-sm font-semibold text-[#1D1D1F] mt-2">Core Tracks</div>
            <div class="text-xs text-[#6E6E73] mt-0.5">Soft Skills to Placement</div>
          </div>
          <div class="apple-tile p-6 sm:p-8 text-center">
            <div class="spec-number text-3xl sm:text-5xl text-[#1D1D1F]">5</div>
            <div class="text-sm font-semibold text-[#1D1D1F] mt-2">Institution Types</div>
            <div class="text-xs text-[#6E6E73] mt-0.5">Engg, MBA, Pharma, Biotech</div>
          </div>
          <div class="apple-tile p-6 sm:p-8 text-center">
            <div class="spec-number text-3xl sm:text-5xl text-[#1D1D1F]">100<span class="text-[#0071E3]">%</span></div>
            <div class="text-sm font-semibold text-[#1D1D1F] mt-2">Industry Aligned</div>
            <div class="text-xs text-[#6E6E73] mt-0.5">Placement Conversion Focus</div>
          </div>
        </div>

        <!-- Wide Apple Feature Bento Tile -->
        <div class="mt-5 apple-tile p-7 sm:p-10 md:p-12">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <!-- Left Orbit Visual -->
            <div class="lg:col-span-5 flex flex-col items-center justify-center">
              <div class="tech-cube-wrapper scale-90 sm:scale-100">
                <div class="tech-ring-1"></div>
                <div class="tech-ring-2"></div>
                
                <div class="tech-core">
                  <div class="text-center p-3">
                    <div class="text-white mx-auto mb-1.5 flex justify-center">
                      ${getIcon('award', 'w-7 h-7')}
                    </div>
                    <div class="text-[11px] font-semibold tracking-wider text-white uppercase">Industry</div>
                    <div class="text-[10px] text-[#A1A1A6] tracking-wide">Readiness</div>
                  </div>
                </div>

                <div class="floating-badge badge-top-left">
                  <span class="w-2 h-2 rounded-full bg-[#0071E3]"></span>
                  <span>Engineering</span>
                </div>
                <div class="floating-badge badge-top-right">
                  <span class="text-[#9A6F1C]">${getIcon('trendingUp', 'w-3.5 h-3.5')}</span>
                  <span>MBA</span>
                </div>
                <div class="floating-badge badge-bottom-left">
                  <span class="text-emerald-600">${getIcon('shield', 'w-3.5 h-3.5')}</span>
                  <span>Pharmacy</span>
                </div>
                <div class="floating-badge badge-bottom-right">
                  <span class="text-violet-600">${getIcon('atom', 'w-3.5 h-3.5')}</span>
                  <span>Biotech</span>
                </div>
              </div>
            </div>

            <!-- Right Two-Card Comparison Stack -->
            <div class="lg:col-span-7 space-y-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <span class="text-xs font-semibold text-[#6E6E73] uppercase tracking-wider">Academic–Industry Bridge</span>
                <span class="text-xs font-medium text-[#0066CC]">Campus to Corporate</span>
              </div>

              <h2 class="apple-display text-2xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Designed for how modern workplaces actually hire.
              </h2>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div class="apple-tile-white p-5">
                  <div class="text-xs font-semibold text-rose-600 mb-2">The Challenge</div>
                  <p class="text-sm text-[#6E6E73] leading-relaxed">
                    Academic syllabi prioritize theory, leaving graduates underprepared for real client handling, interviews, and workplace hierarchies.
                  </p>
                </div>
                <div class="apple-tile-white p-5">
                  <div class="text-xs font-semibold text-emerald-700 mb-2">Our Transformation</div>
                  <p class="text-sm text-[#6E6E73] leading-relaxed">
                    Mentorship grounded in 26 years of industrial experience — building STAR interview skills, commercial acumen, and day-one readiness.
                  </p>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-2.5 pt-2 text-xs font-medium text-[#1D1D1F]">
                <div class="flex items-center gap-2"><span class="text-[#0071E3]">&check;</span> Mock HR &amp; Technical Panels</div>
                <div class="flex items-center gap-2"><span class="text-[#0071E3]">&check;</span> ATS Resume Transformation</div>
                <div class="flex items-center gap-2"><span class="text-[#0071E3]">&check;</span> Group Discussion Mastery</div>
                <div class="flex items-center gap-2"><span class="text-[#0071E3]">&check;</span> Corporate Ethics &amp; Etiquette</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  `;
}
