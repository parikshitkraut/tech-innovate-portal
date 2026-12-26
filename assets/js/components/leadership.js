import { siteConfig } from '../config.js';
import { getIcon } from '../icons.js';

export function renderLeadershipSection() {
  const trainer = siteConfig.trainer;
  const telPravin = trainer.phone.replace(/[^+\d]/g, '');
  const telSandeep = siteConfig.contact.phoneSandeep.replace(/[^+\d]/g, '');

  return `
    <section class="py-20 sm:py-28 relative z-10 bg-[#F5F5F7]" id="trainer">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="section-eyebrow mb-3">Principal Mentor &amp; Founder</div>
          <h2 class="apple-display text-3xl sm:text-5xl font-bold text-[#111214] tracking-tight">
            <span class="font-serif-editorial italic font-semibold gold-gradient-text">Pravin Sir</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            ${trainer.fullName} &mdash; 26 years of industrial leadership and five distinguished academic qualifications.
          </p>
        </div>

        <!-- Bento Row 1: 4 / 8 Profile Layout -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          <!-- Portrait Tile (4 col) -->
          <div class="lg:col-span-4 apple-tile-white p-8 flex flex-col items-center text-center justify-between">
            <div class="flex flex-col items-center">
              <div class="w-44 h-44 rounded-[28px] overflow-hidden bg-[#111214] shadow-2xl shadow-black/20 mb-6 ring-1 ring-amber-500/30">
                ${trainer.image ? `<img src="${trainer.image}" alt="${trainer.name} — ${trainer.fullName}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />` : ''}
                <div class="w-full h-full flex-col items-center justify-center" style="display: ${trainer.image ? 'none' : 'flex'};">
                  <span class="font-serif-editorial text-5xl font-bold text-[#F3D27A]">${trainer.initials}</span>
                  <span class="text-[11px] tracking-widest text-white mt-2 font-bold">PRAVIN SIR</span>
                </div>
              </div>

              <h3 class="font-serif-editorial text-3xl font-bold text-[#111214]">${trainer.name}</h3>
              <p class="text-xs font-medium text-[#6E6E73] mt-0.5">${trainer.fullName}</p>
              <p class="text-sm font-semibold text-[#8A6010] mt-2">${trainer.title}</p>
              <p class="text-xs text-[#6E6E73] mt-1">${trainer.experienceYears}</p>
            </div>

            <div class="w-full mt-7 space-y-2.5">
              <a href="tel:${telPravin}" class="apple-btn-primary text-xs py-2.5 px-4 w-full justify-center">
                <span>Call Pravin Sir: ${trainer.phone}</span>
              </a>
              <button type="button" onclick="window.openEnquiryModal('Invite Pravin Sir to Campus')" 
                      class="apple-btn-secondary text-xs py-2.5 px-4 w-full justify-center">
                <span>Invite Pravin Sir to Campus</span>
              </button>
            </div>
          </div>

          <!-- Narrative & Expertise Tile (8 col) -->
          <div class="lg:col-span-8 apple-tile-white p-8 sm:p-10 flex flex-col justify-between gap-7">
            <div class="space-y-5">
              <div class="inline-flex items-center gap-2 text-xs font-semibold text-[#8A6010] tracking-wide uppercase">
                ${getIcon('award', 'w-4 h-4')}
                <span>26 Years of Distinguished Industrial Experience</span>
              </div>

              <p class="font-serif-editorial italic text-xl sm:text-2xl text-[#111214] leading-relaxed">
                “True education achieves its purpose when graduates enter the professional world with competence, integrity, and quiet confidence.”
              </p>

              <p class="text-sm sm:text-base text-[#424245] leading-relaxed">
                ${trainer.summary}
              </p>

              <div class="pt-1">
                <div class="text-xs font-semibold text-[#6E6E73] uppercase tracking-wider mb-3">Domains of Mentorship</div>
                <div class="flex flex-wrap gap-2">
                  ${trainer.expertiseAreas.map(area => `
                    <span class="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.04] text-xs font-medium text-[#111214]">
                      ${area}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Institutional Liaison Bar -->
            <div class="pt-6 border-t border-black/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6E6E73]">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-[#111214] text-[#F3D27A] flex items-center justify-center font-serif-editorial font-bold text-xs shrink-0">
                  SK
                </div>
                <div>
                  <span class="text-[#111214] font-semibold">Institutional Coordination:</span> Dr. Sandeep Kale &bull;
                  <a href="tel:${telSandeep}" class="text-[#8A6010] hover:underline font-semibold">
                    ${siteConfig.contact.phoneSandeep}
                  </a>
                </div>
              </div>
              <button type="button" onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                      class="apple-link text-xs whitespace-nowrap">
                <span>Book a campus seminar</span>
                ${getIcon('chevronRight', 'w-3.5 h-3.5')}
              </button>
            </div>
          </div>

        </div>

        <!-- Bento Row 2: Symmetrical 3x2 Qualifications Grid -->
        <div class="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${trainer.academicQualifications.map((qual, idx) => `
            <div class="apple-tile-white p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FAF8F4] border border-amber-700/15 text-[#8A6010]">
                    ${qual.badge}
                  </span>
                  <span class="font-serif-editorial text-sm text-[#86868B]">0${idx + 1}</span>
                </div>
                <h4 class="apple-display text-lg font-bold text-[#111214] leading-snug mb-1.5">
                  ${qual.degree}
                </h4>
                <p class="text-xs text-[#6E6E73] leading-relaxed">
                  ${qual.field}
                </p>
              </div>
            </div>
          `).join('')}

          <!-- 6th Tile completing the symmetrical 3x2 rectangle -->
          <div class="apple-tile-dark p-6 sm:p-7 flex flex-col justify-between text-white">
            <div>
              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-[#F3D27A]">
                Verified Distinction
              </span>
              <h4 class="font-serif-editorial text-2xl font-semibold text-white mt-4 leading-tight">
                5 Degrees.<br />26 Years.<br />Pravin Sir.
              </h4>
            </div>
            <p class="text-xs text-[#D2D2D7] mt-4">
              Mentoring Engineering, MBA, Pharmacy, and Science cohorts with rare multidisciplinary mastery.
            </p>
          </div>
        </div>

      </div>
    </section>
  `;
}
