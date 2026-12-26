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
          <div class="section-eyebrow mb-3">Leadership &amp; Mentorship</div>
          <h2 class="apple-display text-3xl sm:text-5xl font-bold text-[#1D1D1F] tracking-tight">
            Meet Trainer Pravin. <br />
            <span class="gold-gradient-text">26 years in the field.</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            Multidisciplinary academic depth paired with over two and a half decades of real-world industrial exposure.
          </p>
        </div>

        <!-- Bento Row 1: 4 / 8 Profile Layout -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          <!-- Portrait Tile (4 col) -->
          <div class="lg:col-span-4 apple-tile-white p-8 flex flex-col items-center text-center justify-between">
            <div class="flex flex-col items-center">
              <div class="w-40 h-40 rounded-[28px] overflow-hidden bg-[#1D1D1F] shadow-xl shadow-black/15 mb-6 ring-1 ring-black/[0.08]">
                ${trainer.image ? `<img src="${trainer.image}" alt="${trainer.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />` : ''}
                <div class="w-full h-full flex-col items-center justify-center" style="display: ${trainer.image ? 'none' : 'flex'};">
                  <span class="text-5xl font-bold text-white">${trainer.initials}</span>
                  <span class="text-[10px] tracking-widest text-[#A1A1A6] mt-1 font-medium">TRAINER ${trainer.name.toUpperCase()}</span>
                </div>
              </div>

              <h3 class="apple-display text-2xl sm:text-3xl font-bold text-[#1D1D1F]">${trainer.name}</h3>
              <p class="text-sm font-medium text-[#0066CC] mt-1">${trainer.title}</p>
              <p class="text-xs text-[#6E6E73] mt-1">${trainer.experienceYears}</p>
            </div>

            <div class="w-full mt-7 space-y-2.5">
              <a href="tel:${telPravin}" class="apple-btn-primary text-xs py-2.5 px-4 w-full justify-center">
                <span>Call ${trainer.phone}</span>
              </a>
              <button type="button" onclick="window.openEnquiryModal('Invite Trainer Pravin to Campus')" 
                      class="apple-btn-secondary text-xs py-2.5 px-4 w-full justify-center">
                <span>Invite to Campus</span>
              </button>
            </div>
          </div>

          <!-- Narrative & Expertise Tile (8 col) -->
          <div class="lg:col-span-8 apple-tile-white p-8 sm:p-10 flex flex-col justify-between gap-7">
            <div class="space-y-4">
              <div class="inline-flex items-center gap-2 text-xs font-semibold text-[#6E6E73]">
                ${getIcon('award', 'w-4 h-4 text-[#9A6F1C]')}
                <span>Senior Corporate Trainer &amp; Industry Consultant</span>
              </div>

              <p class="text-base sm:text-lg text-[#1D1D1F] leading-relaxed font-normal">
                ${trainer.summary}
              </p>

              <div class="pt-2">
                <div class="text-xs font-semibold text-[#6E6E73] uppercase tracking-wider mb-3">Core Expertise</div>
                <div class="flex flex-wrap gap-2">
                  ${trainer.expertiseAreas.map(area => `
                    <span class="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] text-xs font-medium text-[#1D1D1F]">
                      ${area}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Institutional Liaison Bar -->
            <div class="pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6E6E73]">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-black/[0.06] flex items-center justify-center font-semibold text-xs shrink-0">
                  SK
                </div>
                <div>
                  <span class="text-[#1D1D1F] font-semibold">Institutional Coordination:</span> Dr. Sandeep Kale &bull;
                  <a href="tel:${telSandeep}" class="text-[#0066CC] hover:underline font-medium">
                    ${siteConfig.contact.phoneSandeep}
                  </a>
                </div>
              </div>
              <button type="button" onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                      class="apple-link text-xs whitespace-nowrap">
                <span>Book campus training</span>
                ${getIcon('chevronRight', 'w-3.5 h-3.5')}
              </button>
            </div>
          </div>

        </div>

        <!-- Bento Row 2: Symmetrical 3x2 Qualifications Grid (5 Degrees + 1 Dark Summary Tile) -->
        <div class="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${trainer.academicQualifications.map((qual, idx) => `
            <div class="apple-tile-white p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F]">
                    ${qual.badge}
                  </span>
                  <span class="text-xs font-mono text-[#86868B]">0${idx + 1}</span>
                </div>
                <h4 class="apple-display text-lg font-bold text-[#1D1D1F] leading-snug mb-1.5">
                  ${qual.degree}
                </h4>
                <p class="text-xs text-[#6E6E73] leading-relaxed">
                  ${qual.field}
                </p>
              </div>
            </div>
          `).join('')}

          <!-- 6th Tile completing the 3x2 Apple Bento rectangle -->
          <div class="apple-tile-dark p-6 sm:p-7 flex flex-col justify-between text-white">
            <div>
              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white">
                Combined Strength
              </span>
              <h4 class="apple-display text-2xl font-bold text-white mt-4 leading-tight">
                5 Degrees.<br />26 Years.<br />One Mentor.
              </h4>
            </div>
            <p class="text-xs text-[#D2D2D7] mt-4">
              Connecting effortlessly with Engineering, MBA, Pharmacy, and Science batches alike.
            </p>
          </div>
        </div>

      </div>
    </section>
  `;
}
