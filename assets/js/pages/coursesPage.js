import { siteConfig } from '../config.js';
import { icons, getIcon } from '../icons.js';

export function renderCoursesPage() {
  return `
    <div class="pt-32 pb-24 relative z-10" id="coursesPage">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <span>Institutional & Corporate Curriculums</span>
          </div>
          <h1 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Professional Training Programs. <br />
            <span class="gold-gradient-text">Engineered For Employability.</span>
          </h1>
          <p class="text-slate-300 text-base sm:text-lg font-normal leading-relaxed tracking-tight">
            Designed to bridge the gap between academic education and modern industrial expectations. Led by Trainer Pravin with 26 years of industrial experience.
          </p>
        </div>

        <!-- In-Depth Programs List -->
        <div class="space-y-10">
          ${siteConfig.programs.map((program, idx) => `
            <div class="bento-card p-6 sm:p-10 border border-white/15 bg-[#0C122C]/90 transition-all duration-300 tilt-card">
              <div class="hologram-glare"></div>

              <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                
                <!-- Left: Header & Meta -->
                <div class="lg:col-span-5 space-y-4">
                  <div class="flex items-center gap-4">
                    <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${program.color} p-[1px] shadow-xl shrink-0">
                      <div class="w-full h-full bg-[#0E162F] rounded-[15px] flex items-center justify-center text-amber-300">
                        ${getIcon(program.icon, "w-7 h-7")}
                      </div>
                    </div>
                    <div>
                      <span class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold block">
                        Track 0${idx + 1} &bull; ${program.category}
                      </span>
                      <h2 class="apple-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        ${program.name}
                      </h2>
                    </div>
                  </div>

                  <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                    ${program.description}
                  </p>

                  <!-- Target Audience Box -->
                  <div class="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                    <div class="text-xs font-mono uppercase tracking-wider text-amber-300 font-semibold flex items-center gap-1.5">
                      <span>${icons.users}</span>
                      <span>Target Audience:</span>
                    </div>
                    <div class="text-xs text-slate-300">
                      ${program.targetAudience}
                    </div>
                  </div>

                  <!-- Delivery Format Box -->
                  <div class="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                    <div class="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold flex items-center gap-1.5">
                      <span>${icons.zap}</span>
                      <span>Delivery Format:</span>
                    </div>
                    <div class="text-xs text-slate-300">
                      ${program.deliveryFormat}
                    </div>
                  </div>

                  <!-- Action Buttons -->
                  <div class="pt-2 flex flex-wrap gap-3">
                    <button onclick="window.openEnquiryModal('Book Program: ${program.name}')" 
                            class="apple-btn-gold text-xs py-3 px-6 shadow-xl">
                      <span>Book For Your Institution</span>
                      ${icons.arrowRight}
                    </button>
                    <a href="tel:${siteConfig.contact.phonePravin}" 
                       class="apple-btn-secondary text-xs py-3 px-4">
                      <span>Call Pravin: ${siteConfig.contact.phonePravin}</span>
                    </a>
                  </div>
                </div>

                <!-- Right: All Modules & Checklist -->
                <div class="lg:col-span-7 space-y-4 lg:pl-6 lg:border-l lg:border-white/10">
                  <div class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-2">
                    <span>${icons.layers}</span>
                    <span>Complete Modules & Training Curriculum (${program.modules.length}):</span>
                  </div>

                  <div class="space-y-2.5">
                    ${program.modules.map((module, mIdx) => `
                      <div class="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                        <span class="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-mono flex items-center justify-center shrink-0 text-[11px] font-bold mt-0.5">
                          ${mIdx + 1}
                        </span>
                        <span class="leading-snug">${module}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>

              </div>
            </div>
          `).join('')}
        </div>

      </div>
    </div>
  `;
}
