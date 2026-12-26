import { siteConfig } from '../config.js';
import { getIcon } from '../icons.js';
import { renderLeadershipSection } from '../components/leadership.js';
import { renderCoFounderCard } from '../components/trustWhy.js';

export function renderAboutPage() {
  return `
    <div class="pt-28 pb-16 relative z-10 bg-white" id="aboutPage">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="section-eyebrow mb-3">About ${siteConfig.companyName}</div>
          <h1 class="apple-display text-4xl sm:text-6xl font-bold text-[#111214] tracking-tight">
            Bridging education <br />
            <span class="font-serif-editorial italic font-semibold apple-blue-gradient">and industry.</span>
          </h1>
          <p class="mt-5 text-base sm:text-xl text-[#6E6E73] leading-relaxed">
            ${siteConfig.subtitle}
          </p>
        </div>

        <!-- Mission / Edge Asymmetric 7/5 Bento -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-5 mb-5">
          <div class="md:col-span-7 apple-tile p-8 sm:p-11 flex flex-col justify-between">
            <div>
              <div class="w-12 h-12 rounded-2xl bg-[#1D1D1F] text-white flex items-center justify-center mb-6">
                ${getIcon('compass', 'w-6 h-6')}
              </div>
              <div class="text-xs font-semibold text-[#6E6E73] mb-2">Core Mission</div>
              <h2 class="apple-display text-2xl sm:text-3xl font-bold text-[#1D1D1F] mb-3">
                Preparing students and professionals for modern industrial demands.
              </h2>
              <p class="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                We bridge the divide between theoretical academic curricula and workplace expectations through disciplined, experiential training in executive communication, commercial mastery, placement readiness, and corporate governance.
              </p>
            </div>
          </div>

          <div class="md:col-span-5 apple-tile-dark p-8 sm:p-11 text-white flex flex-col justify-between">
            <div>
              <div class="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6">
                ${getIcon('award', 'w-6 h-6')}
              </div>
              <div class="text-xs font-semibold text-[#A1A1A6] mb-2">Our Edge</div>
              <h2 class="apple-display text-2xl sm:text-3xl font-bold text-white mb-3">
                26 years of proven industrial grounding.
              </h2>
              <p class="text-sm text-[#D2D2D7] leading-relaxed">
                Led by Pravin Sir with multidisciplinary degrees spanning Business Administration, Marketing, Biotech &amp; Biochemistry, Industrial Relations, and Electrical Service.
              </p>
            </div>
          </div>
        </div>

        <!-- Co-Founder Details: Dr. Sandeep Kale -->
        <div class="mb-5">
          ${renderCoFounderCard()}
        </div>

        <!-- Symmetrical 4-Tile Pillars Row -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          <div class="apple-tile p-6">
            <div class="text-[#1D1D1F] mb-4">${getIcon('users', 'w-6 h-6')}</div>
            <h3 class="font-bold text-[#1D1D1F] text-base mb-1">Executive Soft Skills</h3>
            <p class="text-[#6E6E73] text-xs leading-relaxed">Communication, personality development, workplace etiquette, and problem-solving.</p>
          </div>
          <div class="apple-tile p-6">
            <div class="text-[#0071E3] mb-4">${getIcon('trendingUp', 'w-6 h-6')}</div>
            <h3 class="font-bold text-[#1D1D1F] text-base mb-1">Commercial Acumen</h3>
            <p class="text-[#6E6E73] text-xs leading-relaxed">Sales techniques, negotiation, branding, market research, and client handling.</p>
          </div>
          <div class="apple-tile p-6">
            <div class="text-emerald-600 mb-4">${getIcon('graduationCap', 'w-6 h-6')}</div>
            <h3 class="font-bold text-[#1D1D1F] text-base mb-1">Placement Prep</h3>
            <p class="text-[#6E6E73] text-xs leading-relaxed">Mock interviews, HR/Technical rounds, GD mastery, and ATS-optimized resumes.</p>
          </div>
          <div class="apple-tile p-6">
            <div class="text-violet-600 mb-4">${getIcon('zap', 'w-6 h-6')}</div>
            <h3 class="font-bold text-[#1D1D1F] text-base mb-1">Industry Readiness</h3>
            <p class="text-[#6E6E73] text-xs leading-relaxed">Workplace expectations, corporate ethics, industrial communication, and teamwork.</p>
          </div>
        </div>

      </div>

      ${renderLeadershipSection()}
    </div>
  `;
}
