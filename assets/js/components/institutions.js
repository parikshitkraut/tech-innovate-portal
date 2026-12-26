import { siteConfig } from '../config.js';
import { getIcon } from '../icons.js';

export function renderInstitutionsSection() {
  const institutions = siteConfig.institutions;
  const telPravin = siteConfig.contact.phonePravin.replace(/[^+\d]/g, '');

  return `
    <section class="py-20 sm:py-28 relative z-10 bg-[#F5F5F7]" id="institutions">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="section-eyebrow mb-3">Institutions We Serve</div>
          <h2 class="apple-display text-3xl sm:text-5xl font-bold text-[#1D1D1F] tracking-tight">
            Tailored for every discipline.
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            Bespoke training modules structured around the recruitment expectations and academic priorities of each institution.
          </p>
        </div>

        <!-- Balanced 2x2 + Wide 5th Tile Apple Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${institutions.map((inst, idx) => renderInstitutionCard(inst, idx === institutions.length - 1)).join('')}
        </div>

        <!-- Full-Width Dark Apple Pro Invitation Tile -->
        <div class="mt-5 apple-tile-dark p-8 sm:p-14 text-center text-white">
          <div class="max-w-2xl mx-auto space-y-4">
            <div class="text-xs font-semibold text-[#A1A1A6] uppercase tracking-wider">For Principals, TPOs &amp; HODs</div>
            <h3 class="apple-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Commission an executive campus placement program.
            </h3>
            <p class="text-sm sm:text-base text-[#D2D2D7] leading-relaxed">
              Equip your graduating cohort with the composure, interview articulation, and corporate readiness expected by leading recruiters.
            </p>
            <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button type="button" onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                      class="apple-btn-gold text-sm py-3 px-6 whitespace-nowrap">
                <span>Invite Us to Your Institution</span>
              </button>
              <a href="tel:${telPravin}" class="executive-btn-light text-sm py-3 px-6 whitespace-nowrap">
                <span>Call Pravin Sir: ${siteConfig.contact.phonePravin}</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  `;
}

export function renderInstitutionCard(inst, isWide = false) {
  return `
    <div class="${isWide ? 'md:col-span-2' : ''} apple-tile-white p-7 sm:p-9 flex flex-col justify-between">
      <div class="${isWide ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center' : 'space-y-5'}">
        
        <div class="${isWide ? 'lg:col-span-5 space-y-4' : 'space-y-4'}">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${inst.color} text-white flex items-center justify-center shadow-sm shrink-0">
              ${getIcon(inst.icon, "w-6 h-6")}
            </div>
            <div>
              <span class="text-[11px] font-medium text-[#6E6E73] block">${inst.badge}</span>
              <h3 class="apple-display text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight leading-tight">
                ${inst.name}
              </h3>
            </div>
          </div>

          <p class="text-sm text-[#6E6E73] leading-relaxed">${inst.overview}</p>

          <button type="button" onclick="window.openEnquiryModal('Campus Training for ${inst.name}')" 
                  class="apple-link text-sm">
            <span>${inst.name.length > 34 ? 'Book for this institution' : `Book for ${inst.name}`}</span>
            ${getIcon('chevronRight', 'w-4 h-4')}
          </button>
        </div>

        <div class="${isWide ? 'lg:col-span-7' : ''} p-5 rounded-2xl bg-[#F5F5F7]">
          <ul class="space-y-2.5 text-sm text-[#1D1D1F]">
            ${inst.benefits.map(benefit => `
              <li class="flex items-start gap-2.5">
                <span class="text-[#9A6F1C] font-bold shrink-0">&check;</span>
                <span class="leading-snug text-[#424245]">${benefit}</span>
              </li>
            `).join('')}
          </ul>
        </div>

      </div>
    </div>
  `;
}
