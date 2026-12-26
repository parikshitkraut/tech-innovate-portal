import { siteConfig } from '../config.js';
import { getIcon } from '../icons.js';

export function renderCoursesSection(isFullPage = false) {
  const displayPrograms = siteConfig.programs;

  return `
    <section class="${isFullPage ? 'py-12' : 'py-20 sm:py-28'} relative z-10 bg-white" id="programs">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-12">
          <div class="section-eyebrow mb-3">Training Programs</div>
          <h2 class="apple-display text-3xl sm:text-5xl font-bold text-[#111214] tracking-tight">
            Five specialized tracks. <br class="sm:hidden" />
            <span class="font-serif-editorial italic font-semibold apple-blue-gradient">Engineered for employability.</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            Disciplined curriculums crafted to translate academic preparation into measurable workplace performance.
          </p>
        </div>

        <!-- Apple Segmented Pill Switcher -->
        <div class="flex justify-center mb-12" id="courseFilterContainer">
          <div class="apple-segmented">
            <button type="button" aria-pressed="true" class="course-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 bg-white text-[#1D1D1F] shadow-sm" data-filter="all">
              All (${displayPrograms.length})
            </button>
            <button type="button" aria-pressed="false" class="course-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 text-[#6E6E73] hover:text-[#1D1D1F]" data-filter="Professional Development">
              Soft Skills
            </button>
            <button type="button" aria-pressed="false" class="course-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 text-[#6E6E73] hover:text-[#1D1D1F]" data-filter="Commercial Mastery">
              Sales &amp; Marketing
            </button>
            <button type="button" aria-pressed="false" class="course-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 text-[#6E6E73] hover:text-[#1D1D1F]" data-filter="Employability & Placements">
              Placement
            </button>
            <button type="button" aria-pressed="false" class="course-filter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 text-[#6E6E73] hover:text-[#1D1D1F]" data-filter="Corporate Transition">
              Readiness
            </button>
          </div>
        </div>

        <!-- Balanced 6-col Apple Bento Grid: Top Row 3+3, Bottom Row 2+2+2 (Zero Orphan Cards!) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5" id="courseCardsGrid">
          ${displayPrograms.map((program, idx) => renderProgramCard(program, idx)).join('')}
        </div>

        <!-- Slim Customization Strip -->
        <div class="mt-5 apple-tile p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 class="apple-display text-xl sm:text-2xl font-bold text-[#111214]">Require a bespoke curriculum for your department?</h3>
            <p class="text-sm text-[#6E6E73] mt-1">Modules are individually calibrated for Engineering, MBA, Pharmacy, and Biotechnology cohorts.</p>
          </div>
          <button type="button" onclick="window.openEnquiryModal('Customized Training Program')" 
                  class="apple-btn-primary text-xs py-2.5 px-5 whitespace-nowrap shrink-0">
            <span>Request Institutional Proposal</span>
          </button>
        </div>

      </div>
    </section>
  `;
}

export function renderProgramCard(program, idx = 0) {
  const colSpan = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
  return `
    <div class="${colSpan} apple-tile p-7 sm:p-8 flex flex-col justify-between course-item tilt-card" data-category="${program.category}">
      <div class="hologram-glare"></div>
      
      <div class="relative z-10">
        <div class="flex items-center justify-between mb-6 gap-2">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${program.color} text-white flex items-center justify-center shadow-sm shrink-0">
            ${getIcon(program.icon, "w-6 h-6")}
          </div>
          <span class="text-[11px] font-medium px-3 py-1 rounded-full bg-white border border-black/[0.06] text-[#6E6E73]">
            ${program.badge}
          </span>
        </div>

        <div class="text-xs font-medium text-[#6E6E73] mb-1">${program.category}</div>
        <h3 class="apple-display text-2xl font-bold text-[#1D1D1F] mb-3 tracking-tight">
          ${program.name}
        </h3>

        <p class="text-sm text-[#6E6E73] leading-relaxed mb-6">
          ${program.description}
        </p>

        <div class="p-4 rounded-2xl bg-white border border-black/[0.05] space-y-2.5 mb-5">
          <div class="text-xs font-semibold text-[#111214] flex items-center gap-1.5">
            ${getIcon('layers', 'w-3.5 h-3.5 text-[#9A6F1C]')}
            <span>Key Modules (${program.modules.length})</span>
          </div>
          <ul class="space-y-1.5 text-xs text-[#6E6E73]">
            ${program.modules.map(module => `
              <li class="flex items-start gap-2">
                <span class="text-[#9A6F1C] font-bold shrink-0">&check;</span>
                <span class="leading-snug">${module}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>

      <div class="pt-4 border-t border-black/[0.06] relative z-10 flex items-center justify-between gap-3">
        <button type="button" onclick="window.openEnquiryModal('${program.name}')" 
                class="apple-btn-primary text-xs py-2.5 px-5 w-full justify-center">
          <span>Book This Program</span>
          ${getIcon('arrowRight', 'w-3.5 h-3.5')}
        </button>
      </div>
    </div>
  `;
}
