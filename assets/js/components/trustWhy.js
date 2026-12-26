import { siteConfig } from '../config.js';
import { getIcon } from '../icons.js';

export function renderCoFounderCard() {
  const cf = siteConfig.coFounder;
  if (!cf) return '';
  const telCF = cf.phone.replace(/[^+\d]/g, '');
  const waCF = cf.whatsapp.replace(/[^0-9]/g, '');

  return `
    <div class="apple-tile p-8 sm:p-12 md:p-14 border border-black/[0.06] bg-gradient-to-br from-[#FAF8F4] via-white to-[#F5F5F7] relative overflow-hidden">
      <div class="absolute -top-24 -right-24 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        <div class="lg:col-span-7 space-y-5">
          <div class="section-eyebrow">
            <span>Co-Founder &amp; Leadership</span>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center gap-5 pt-1">
            <div class="w-28 h-28 sm:w-32 sm:h-32 rounded-[24px] overflow-hidden bg-[#111214] shadow-xl shadow-black/15 ring-1 ring-amber-500/35 shrink-0">
              ${cf.image ? `<img src="${cf.image}" alt="${cf.name} — ${cf.role}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />` : ''}
              <div class="w-full h-full flex-col items-center justify-center" style="display: ${cf.image ? 'none' : 'flex'};">
                <span class="font-serif-editorial text-3xl font-bold text-[#F3D27A]">${cf.initials}</span>
              </div>
            </div>
            <div>
              <h3 class="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#111214] leading-tight">
                ${cf.name}
              </h3>
              <p class="text-sm font-semibold text-[#8A6010] mt-1">${cf.role} &bull; ${cf.title}</p>
              <p class="text-xs text-[#6E6E73] mt-1">${cf.location}</p>
            </div>
          </div>

          <p class="text-sm sm:text-base text-[#424245] leading-relaxed max-w-2xl">
            ${cf.summary}
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <a href="tel:${telCF}" class="apple-btn-primary text-xs py-2.5 px-5 whitespace-nowrap">
              ${getIcon('phone', 'w-4 h-4')}
              <span>Call ${cf.phone}</span>
            </a>
            <a href="https://wa.me/${waCF}?text=Hello%20Dr.%20Sandeep%20Kale%2C%20our%20institution%20would%20like%20to%20enquire%20about%20a%20training%20program."
               target="_blank" rel="noopener noreferrer"
               class="apple-btn-secondary text-xs py-2.5 px-5 whitespace-nowrap">
              ${getIcon('whatsapp', 'w-4 h-4')}
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div class="lg:col-span-5 grid grid-cols-1 gap-3.5">
          ${cf.pillars.map((item, idx) => `
            <div class="apple-tile-white p-5 sm:p-6 flex items-start gap-4 rounded-2xl">
              <span class="w-8 h-8 rounded-full bg-[#111214] text-[#F3D27A] flex items-center justify-center text-xs font-semibold shrink-0">
                0${idx + 1}
              </span>
              <div>
                <div class="text-sm font-bold text-[#111214]">${item.title}</div>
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
          <h2 class="apple-display text-3xl sm:text-5xl font-bold text-[#111214] tracking-tight">
            Where academic rigour meets <br class="hidden sm:inline" />
            <span class="font-serif-editorial italic font-semibold gold-gradient-text">corporate distinction.</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            ${siteConfig.subtitle}
          </p>
        </div>

        <!-- Editorial Photographic Bento Grid: 7/5 + 5/7 + 12 Heritage -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          <!-- Row 1 Left (7 col): Photorealistic Workshop Tile -->
          <div class="md:col-span-7 photo-frame min-h-[380px] sm:min-h-[420px] bg-[#111214]">
            <img src="assets/images/workshop-seminar.jpg"
                 alt="University students collaborating during an executive seminar workshop"
                 class="w-full h-full object-cover object-center absolute inset-0" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
            <div class="relative z-10 h-full flex flex-col justify-end p-8 sm:p-10 text-white">
              <div class="text-xs font-semibold tracking-wider uppercase text-[#F3D27A] mb-2">Experiential Workshops</div>
              <h3 class="apple-display text-2xl sm:text-3xl font-bold text-white leading-tight max-w-lg">
                Cultivating workplace confidence and professional maturity from day one.
              </h3>
              <p class="mt-3 text-sm text-white/80 max-w-lg leading-relaxed">
                Every cohort develops practical mastery through structured case studies, moderated discussions, and executive coaching led by Pravin Sir.
              </p>
            </div>
          </div>

          <!-- Row 1 Right (5 col): Obsidian Contrast Tile -->
          <div class="md:col-span-5 apple-tile-dark p-8 sm:p-10 flex flex-col justify-between text-white min-h-[380px]">
            <div>
              <div class="w-12 h-12 rounded-2xl bg-white/10 text-[#F3D27A] flex items-center justify-center mb-6">
                ${getIcon('graduationCap', 'w-6 h-6')}
              </div>
              <div class="text-xs font-semibold tracking-wider uppercase text-[#F3D27A] mb-2">Campus to Corporate</div>
              <h3 class="apple-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Placement Mastery.
              </h3>
              <p class="mt-4 text-[#D2D2D7] text-sm sm:text-base leading-relaxed">
                Transforming hesitation into articulate communication, structured behavioural responses, and composed interview presence suited to discerning corporate recruiters.
              </p>
            </div>
            <div class="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span class="text-xs text-white/70">Guided by Pravin Sir</span>
              <button type="button" onclick="window.openEnquiryModal('Campus Placement Preparation')" 
                      class="apple-btn-gold text-xs py-2.5 px-5">
                <span>Explore Prep</span>
              </button>
            </div>
          </div>

          <!-- Row 2 Left (5 col): Clean Core Objective Tile -->
          <div class="md:col-span-5 apple-tile p-8 sm:p-10 flex flex-col justify-between min-h-[360px]">
            <div>
              <div class="w-12 h-12 rounded-2xl bg-[#111214] text-[#F3D27A] flex items-center justify-center mb-6">
                ${getIcon('award', 'w-6 h-6')}
              </div>
              <div class="text-xs font-semibold tracking-wider uppercase text-[#8A6010] mb-2">Multidisciplinary Reach</div>
              <h3 class="apple-display text-2xl sm:text-3xl font-bold text-[#111214] tracking-tight">
                Engineering, MBA, Pharma &amp; Science.
              </h3>
              <p class="mt-3 text-[#6E6E73] text-sm sm:text-base leading-relaxed">
                Curriculums crafted to honour each branch’s distinct career pathways — from shop-floor engineering to clinical pharma and corporate management.
              </p>
            </div>
            <div class="mt-6">
              <a href="#institutions" class="apple-link text-sm">
                <span>View institutions we serve</span>
                ${getIcon('chevronRight', 'w-4 h-4')}
              </a>
            </div>
          </div>

          <!-- Row 2 Right (7 col): Photorealistic Mock Interview Tile -->
          <div class="md:col-span-7 photo-frame min-h-[360px] sm:min-h-[400px] bg-[#111214]">
            <img src="assets/images/placement-interview.jpg"
                 alt="Realistic mock campus placement interview panel in a modern office"
                 class="w-full h-full object-cover object-center absolute inset-0" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>
            <div class="relative z-10 h-full flex flex-col justify-end p-8 sm:p-10 text-white">
              <div class="text-xs font-semibold tracking-wider uppercase text-[#F3D27A] mb-2">Simulated Interview Panels</div>
              <h3 class="apple-display text-2xl sm:text-3xl font-bold text-white leading-tight max-w-lg">
                Entering every placement drive composed, prepared, and articulate.
              </h3>
              <p class="mt-3 text-sm text-white/80 max-w-lg leading-relaxed">
                Authentic simulated HR and technical panels delivering individualized guidance on presence, articulation, storytelling, and corporate etiquette.
              </p>
            </div>
          </div>

          <!-- Row 3 Full-Width (12 col): Co-Founder Dr. Sandeep Kale -->
          <div class="md:col-span-12">
            ${renderCoFounderCard()}
          </div>

        </div>

        <!-- 4-Phase Experiential Methodology Band (Adds Substantive Institutional Depth) -->
        <div class="mt-20">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div class="section-eyebrow mb-2">How We Train</div>
              <h3 class="apple-display text-2xl sm:text-4xl font-bold text-[#111214]">
                A disciplined four-phase pathway to career readiness.
              </h3>
            </div>
            <p class="text-sm text-[#6E6E73] max-w-sm">
              Every institutional engagement follows a structured, measurable progression under Pravin Sir.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${siteConfig.methodology.map(m => `
              <div class="apple-tile-white p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between mb-5">
                    <span class="font-serif-editorial text-3xl font-semibold text-[#9A6F1C]">${m.step}</span>
                    <span class="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[#424245]">${m.phase}</span>
                  </div>
                  <h4 class="apple-display text-lg font-bold text-[#111214] mb-2">${m.title}</h4>
                  <p class="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">${m.desc}</p>
                </div>
              </div>
            `).join('')}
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
          <div class="section-eyebrow mb-3">Why Choose AI</div>
          <h2 class="apple-display text-3xl sm:text-5xl font-bold text-[#111214] tracking-tight">
            Built on 26 years of <br class="hidden sm:inline" />
            <span class="font-serif-editorial italic font-semibold gold-gradient-text">proven industrial depth.</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            Six institutional pillars defining the standard of Pravin Sir’s mentorship.
          </p>
        </div>

        <!-- Symmetrical 3x2 Apple Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${pillars.map((pillar, idx) => `
            <div class="apple-tile p-7 sm:p-8 flex flex-col justify-between tilt-card">
              <div class="hologram-glare"></div>
              <div class="relative z-10">
                <div class="flex items-center justify-between mb-6">
                  <div class="w-11 h-11 rounded-2xl bg-white border border-black/[0.07] text-[#111214] flex items-center justify-center shadow-sm">
                    ${getIcon(pillar.icon, "w-5 h-5")}
                  </div>
                  <span class="font-serif-editorial text-lg text-[#9A6F1C]">0${idx + 1}</span>
                </div>

                <h3 class="apple-display text-xl font-bold text-[#111214] mb-2.5 tracking-tight">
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
                  class="apple-btn-primary text-sm py-3 px-7">
            <span>Invite Us to Your Institution</span>
            ${getIcon('arrowRight', 'w-4 h-4')}
          </button>
        </div>

      </div>
    </section>
  `;
}
