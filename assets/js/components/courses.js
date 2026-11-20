import { siteConfig } from '../config.js';
import { icons, getIcon } from '../icons.js';

export function renderCoursesSection(isFullPage = false) {
  const displayPrograms = siteConfig.programs;

  return `
    <section class="${isFullPage ? 'py-12' : 'py-28'} relative z-10" id="programs">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <span>Core Curriculums</span>
          </div>
          <h2 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Training Programs Offered. <br />
            <span class="gold-gradient-text">Engineered For Employability.</span>
          </h2>
          <p class="text-slate-300 text-base sm:text-lg font-normal tracking-tight">
            Comprehensive skill development programs bridging the gap between classroom theory and real-world industrial execution.
          </p>
        </div>

        <!-- Segmented Filter Pills -->
        <div class="flex items-center justify-center gap-2 flex-wrap mb-14" id="courseFilterContainer">
          <button class="course-filter-btn px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 bg-amber-400 text-black shadow-lg shadow-amber-400/20" data-filter="all">
            All Programs (5)
          </button>
          <button class="course-filter-btn px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 bg-white/[0.06] text-slate-300 border border-white/10 hover:bg-white/15 hover:text-white" data-filter="Professional Development">
            Soft Skills
          </button>
          <button class="course-filter-btn px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 bg-white/[0.06] text-slate-300 border border-white/10 hover:bg-white/15 hover:text-white" data-filter="Commercial Mastery">
            Sales & Marketing
          </button>
          <button class="course-filter-btn px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 bg-white/[0.06] text-slate-300 border border-white/10 hover:bg-white/15 hover:text-white" data-filter="Employability & Placements">
            Campus Placement
          </button>
          <button class="course-filter-btn px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 bg-white/[0.06] text-slate-300 border border-white/10 hover:bg-white/15 hover:text-white" data-filter="Corporate Transition">
            Industry Readiness
          </button>
        </div>

        <!-- Programs Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="courseCardsGrid">
          ${displayPrograms.map(program => renderProgramCard(program)).join('')}
        </div>

        <!-- Bottom Action CTA -->
        <div class="text-center mt-16 p-8 rounded-3xl bg-white/[0.02] border border-white/10 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div class="text-left">
            <h4 class="text-xl font-bold text-white">Need a customized syllabus for your department?</h4>
            <p class="text-sm text-slate-400 mt-1">We tailor modules for Engineering, Management, Pharmacy, and Biotech branches.</p>
          </div>
          <button onclick="window.openEnquiryModal('Customized Training Program')" 
                  class="apple-btn-gold text-sm py-3 px-6 whitespace-nowrap shrink-0">
            <span>Enquire For Your College</span>
            ${icons.arrowRight}
          </button>
        </div>

      </div>
    </section>
  `;
}

export function renderProgramCard(program) {
  return `
    <div class="bento-card p-8 flex flex-col justify-between group course-item tilt-card relative overflow-hidden bg-[#0A0F24]/90 border border-white/10 hover:border-amber-400/40 transition-all duration-300" data-category="${program.category}">
      <div class="hologram-glare"></div>
      
      <div class="relative z-10">
        <!-- Top Row: Icon & Badge -->
        <div class="flex items-center justify-between mb-6">
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${program.color} p-[1px] shadow-xl group-hover:scale-105 transition-transform">
            <div class="w-full h-full bg-[#0E162F] rounded-[15px] flex items-center justify-center text-amber-300">
              ${getIcon(program.icon, "w-7 h-7")}
            </div>
          </div>
          <span class="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 font-semibold">
            ${program.badge}
          </span>
        </div>

        <!-- Category & Title -->
        <span class="text-xs font-mono uppercase text-slate-400 font-semibold block mb-1">
          ${program.category}
        </span>
        <h3 class="apple-display text-2xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
          ${program.name}
        </h3>

        <!-- Description -->
        <p class="text-slate-300 text-sm leading-relaxed mb-6">
          ${program.description}
        </p>

        <!-- Modules List -->
        <div class="space-y-3 mb-6 p-4 rounded-xl bg-white/[0.03] border border-white/5">
          <div class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
            <span>${icons.layers}</span>
            <span>Key Modules & Topics (${program.modules.length}):</span>
          </div>
          <ul class="space-y-2 text-xs text-slate-200">
            ${program.modules.map(module => `
              <li class="flex items-start gap-2">
                <span class="text-amber-400 mt-0.5 shrink-0">&check;</span>
                <span class="leading-snug">${module}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <!-- Target Audience -->
        <div class="text-xs text-slate-400 mb-6 border-t border-white/5 pt-3">
          <span class="font-mono text-slate-300 font-bold">Target: </span>
          <span>${program.targetAudience}</span>
        </div>
      </div>

      <!-- Card Action Button -->
      <div class="pt-4 border-t border-white/10 relative z-10 flex items-center justify-between">
        <button onclick="window.openEnquiryModal('Program: ${program.name}')" 
                class="apple-btn-gold text-xs py-2.5 px-5 w-full justify-center">
          <span>Book This Program</span>
          ${icons.arrowRight}
        </button>
      </div>
    </div>
  `;
}
