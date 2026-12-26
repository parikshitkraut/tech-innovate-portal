import { siteConfig } from '../config.js';
import { getIcon } from '../icons.js';

export function renderCoursesPage() {
  const telPravin = siteConfig.contact.phonePravin.replace(/[^+\d]/g, '');

  return `
    <div class="pt-28 pb-24 relative z-10 bg-white" id="coursesPage">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="section-eyebrow mb-3">Training Programs</div>
          <h1 class="apple-display text-4xl sm:text-6xl font-bold text-[#111214] tracking-tight">
            Executive programs. <br />
            <span class="font-serif-editorial italic font-semibold apple-blue-gradient">Engineered for employability.</span>
          </h1>
          <p class="mt-5 text-base sm:text-xl text-[#6E6E73] leading-relaxed">
            Structured to align academic education with contemporary corporate expectations, under the mentorship of Pravin Sir (26 years of industrial experience).
          </p>
        </div>

        <div class="space-y-6">
          ${siteConfig.programs.map((program, idx) => `
            <div class="apple-tile p-7 sm:p-10 tilt-card">
              <div class="hologram-glare"></div>

              <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                
                <div class="lg:col-span-5 space-y-5">
                  <div class="flex items-center gap-4">
                    <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${program.color} text-white flex items-center justify-center shadow-sm shrink-0">
                      ${getIcon(program.icon, "w-7 h-7")}
                    </div>
                    <div>
                      <span class="text-xs font-medium text-[#6E6E73] block">
                        Track 0${idx + 1} &bull; ${program.category}
                      </span>
                      <h2 class="apple-display text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                        ${program.name}
                      </h2>
                    </div>
                  </div>

                  <p class="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                    ${program.description}
                  </p>

                  <div class="grid grid-cols-1 gap-3">
                    <div class="p-4 rounded-2xl bg-white border border-black/[0.06]">
                      <div class="text-xs font-semibold text-[#1D1D1F] flex items-center gap-1.5 mb-1">
                        ${getIcon('users', 'w-4 h-4 text-[#0071E3]')}
                        <span>Target Audience</span>
                      </div>
                      <div class="text-xs text-[#6E6E73]">${program.targetAudience}</div>
                    </div>

                    <div class="p-4 rounded-2xl bg-white border border-black/[0.06]">
                      <div class="text-xs font-semibold text-[#1D1D1F] flex items-center gap-1.5 mb-1">
                        ${getIcon('zap', 'w-4 h-4 text-[#9A6F1C]')}
                        <span>Delivery Format</span>
                      </div>
                      <div class="text-xs text-[#6E6E73]">${program.deliveryFormat}</div>
                    </div>
                  </div>

                  <div class="pt-1 flex flex-wrap gap-3">
                    <button type="button" onclick="window.openEnquiryModal('Book Program: ${program.name}')" 
                            class="apple-btn-primary text-xs py-2.5 px-5">
                      <span>Book For Your Institution</span>
                      ${getIcon('arrowRight', 'w-3.5 h-3.5')}
                    </button>
                    <a href="tel:${telPravin}" class="apple-btn-secondary text-xs py-2.5 px-4">
                      <span>Call Pravin Sir: ${siteConfig.contact.phonePravin}</span>
                    </a>
                  </div>
                </div>

                <div class="lg:col-span-7 space-y-3">
                  <div class="text-xs font-semibold text-[#1D1D1F] flex items-center gap-2 mb-3">
                    ${getIcon('layers', 'w-4 h-4 text-[#0071E3]')}
                    <span>Curriculum Modules (${program.modules.length})</span>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${program.modules.map((module, mIdx) => `
                      <div class="p-4 rounded-2xl bg-white border border-black/[0.05] flex items-start gap-3 text-xs sm:text-sm text-[#1D1D1F]">
                        <span class="w-5 h-5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-semibold flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                          ${mIdx + 1}
                        </span>
                        <span class="leading-snug text-[#424245]">${module}</span>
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
