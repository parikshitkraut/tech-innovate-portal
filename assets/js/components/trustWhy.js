import { siteConfig } from '../config.js';
import { icons, getIcon } from '../icons.js';

export function renderBrandStoryCard() {
  const story = siteConfig.brandStory;
  if (!story) return '';

  return `
    <div class="apple-tile p-8 sm:p-12 md:p-14 border border-black/[0.05] bg-gradient-to-br from-[#F5F5F7] via-[#FAF9F6] to-[#F3EFE4]/70 relative overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        
        <div class="lg:col-span-7 space-y-4">
          <div class="inline-flex items-center gap-2 text-xs font-semibold text-[#8A6010]">
            <span>${getIcon('heart', 'w-4 h-4')}</span>
            <span>${story.label}</span>
          </div>

          <h3 class="apple-display text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
            ${story.heading}
          </h3>

          <p class="text-base sm:text-lg font-semibold text-[#1D1D1F] leading-relaxed">
            ${story.meaning}
          </p>

          <p class="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
            ${story.narrative}
          </p>
        </div>

        <div class="lg:col-span-5 grid grid-cols-1 gap-3">
          ${story.pillars.map((item, idx) => `
            <div class="apple-tile-white p-5 flex items-start gap-3.5 rounded-2xl">
              <span class="w-8 h-8 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                ${idx + 1}
              </span>
              <div>
                <div class="text-sm font-semibold text-[#1D1D1F]">${item.title}</div>
                <div class="text-xs text-[#6E6E73] leading-relaxed mt-0.5">${item.desc}</div>
              </div>
            </div>
          `).join('')}
        </div>

      </div>
    </div>
  `;
}

export function renderTrustSection() {
  return `
    <section class="py-20 sm:py-28 relative z-10 bg-white" id="about">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="section-eyebrow mb-3">Our Purpose</div>
          <h2 class="apple-display text-3xl sm:text-5xl font-bold text-[#1D1D1F] tracking-tight">
            Where academic learning meets <br class="hidden sm:inline" />
            real-world readiness.
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            ${siteConfig.subtitle}
          </p>
        </div>

        <!-- Asymmetric Apple Bento Grid: 7/5 + 6/6 + 12 -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          <!-- Tile 1 (7 col): Core Objective -->
          <div class="md:col-span-7 apple-tile p-8 sm:p-11 flex flex-col justify-between">
            <div>
              <div class="w-12 h-12 rounded-2xl bg-[#1D1D1F] text-white flex items-center justify-center mb-6">
                ${getIcon('award', 'w-6 h-6')}
              </div>
              <div class="text-xs font-semibold text-[#6E6E73] mb-2">Central Objective</div>
              <h3 class="apple-display text-2xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Preparing students for day one at work.
              </h3>
              <p class="mt-4 text-[#6E6E73] text-sm sm:text-base leading-relaxed max-w-xl">
                Colleges teach fundamentals, while recruiters evaluate executive presence, structured problem-solving, teamwork, and commercial maturity. We close that gap through experiential training.
              </p>
            </div>
            <div class="mt-8 pt-6 border-t border-black/[0.06] grid grid-cols-3 gap-4">
              <div>
                <div class="text-2xl font-bold text-[#1D1D1F] tracking-tight">26 Yrs</div>
                <div class="text-xs text-[#6E6E73]">Industrial Depth</div>
              </div>
              <div>
                <div class="text-2xl font-bold text-[#1D1D1F] tracking-tight">5 Tracks</div>
                <div class="text-xs text-[#6E6E73]">Curriculums</div>
              </div>
              <div>
                <div class="text-2xl font-bold text-[#0071E3] tracking-tight">Placement</div>
                <div class="text-xs text-[#6E6E73]">Outcome Focus</div>
              </div>
            </div>
          </div>

          <!-- Tile 2 (5 col): Dark Apple Contrast Tile -->
          <div class="md:col-span-5 apple-tile-dark p-8 sm:p-11 flex flex-col justify-between text-white">
            <div>
              <div class="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6">
                ${getIcon('graduationCap', 'w-6 h-6')}
              </div>
              <div class="text-xs font-semibold text-[#A1A1A6] mb-2">Campus to Corporate</div>
              <h3 class="apple-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Placement Mastery.
              </h3>
              <p class="mt-4 text-[#D2D2D7] text-sm sm:text-base leading-relaxed">
                Turning hesitation into confident verbal clarity, structured answers, and polished HR interview performance that wins offers.
              </p>
            </div>
            <div class="mt-8">
              <button type="button" onclick="window.openEnquiryModal('Campus Placement Preparation')" 
                      class="apple-btn-primary text-xs py-2.5 px-5">
                <span>Explore Placement Prep</span>
              </button>
            </div>
          </div>

          <!-- Tile 3 (6 col) -->
          <div class="md:col-span-6 apple-tile p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div class="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] text-[#1D1D1F] flex items-center justify-center mb-5 shadow-sm">
                ${getIcon('layers', 'w-6 h-6')}
              </div>
              <h3 class="apple-display text-xl sm:text-2xl font-bold text-[#1D1D1F] mb-2.5">
                Engineering, MBA, Pharma &amp; Science.
              </h3>
              <p class="text-[#6E6E73] text-sm sm:text-base leading-relaxed">
                Led by Trainer Pravin with multidisciplinary qualifications spanning Business Administration, Marketing, Biotechnology, Industrial Relations, and Electrical Services.
              </p>
            </div>
            <div class="mt-6">
              <a href="#institutions" class="apple-link text-sm">
                <span>View institutions we serve</span>
                ${getIcon('chevronRight', 'w-4 h-4')}
              </a>
            </div>
          </div>

          <!-- Tile 4 (6 col) -->
          <div class="md:col-span-6 apple-tile p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div class="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] text-[#0071E3] flex items-center justify-center mb-5 shadow-sm">
                ${getIcon('zap', 'w-6 h-6')}
              </div>
              <h3 class="apple-display text-xl sm:text-2xl font-bold text-[#1D1D1F] mb-2.5">
                Day-one corporate readiness.
              </h3>
              <p class="text-[#6E6E73] text-sm sm:text-base leading-relaxed">
                Ethics, accountability, reporting hierarchies, conflict resolution, and client diplomacy — minimizing ramp-up time for employers.
              </p>
            </div>
            <div class="mt-6">
              <a href="#readiness" class="apple-link text-sm">
                <span>View readiness framework</span>
                ${getIcon('chevronRight', 'w-4 h-4')}
              </a>
            </div>
          </div>

          <!-- Tile 5 (12 col): Brand Heritage Story -->
          <div class="md:col-span-12">
            ${renderBrandStoryCard()}
          </div>

        </div>

      </div>
    </section>
  `;
}

export function renderWhyChooseUs() {
  const pillars = siteConfig.whyChooseUs;

  return `
    <section class="py-20 sm:py-28 relative z-10 bg-white" id="why-choose-us">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="section-eyebrow mb-3">Why AI Tech</div>
          <h2 class="apple-display text-3xl sm:text-5xl font-bold text-[#1D1D1F] tracking-tight">
            Built on 26 years of <br class="hidden sm:inline" />
            <span class="gold-gradient-text">proven industrial depth.</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            Six pillars that separate practical corporate readiness from generic classroom lectures.
          </p>
        </div>

        <!-- Perfect 3x2 Apple Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${pillars.map((pillar, idx) => `
            <div class="apple-tile p-7 sm:p-8 flex flex-col justify-between tilt-card">
              <div class="hologram-glare"></div>
              <div class="relative z-10">
                <div class="flex items-center justify-between mb-6">
                  <div class="w-11 h-11 rounded-2xl bg-white border border-black/[0.06] text-[#1D1D1F] flex items-center justify-center shadow-sm">
                    ${getIcon(pillar.icon, "w-5 h-5")}
                  </div>
                  <span class="text-xs font-mono font-medium text-[#86868B]">0${idx + 1}</span>
                </div>

                <h3 class="apple-display text-xl font-bold text-[#1D1D1F] mb-2.5 tracking-tight">
                  ${pillar.title}
                </h3>

                <p class="text-[#6E6E73] text-sm leading-relaxed">
                  ${pillar.description}
                </p>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="mt-12 text-center">
          <button type="button" onclick="window.openEnquiryModal('Schedule Institutional Discussion')" 
                  class="apple-btn-dark text-sm py-3 px-7">
            <span>Invite Us to Your Institution</span>
            ${getIcon('arrowRight', 'w-4 h-4')}
          </button>
        </div>

      </div>
    </section>
  `;
}
