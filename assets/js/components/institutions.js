import { siteConfig } from '../config.js';
import { icons, getIcon } from '../icons.js';

export function renderInstitutionsSection() {
  const institutions = siteConfig.institutions;

  return `
    <section class="py-28 relative z-10 border-t border-white/[0.08] bg-[#070B1B]/70" id="institutions">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-cyan-300 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <span>Academia-Industry Synergy</span>
          </div>
          <h2 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Institutions We Serve. <br />
            <span class="gold-gradient-text">Tailored For Every Discipline.</span>
          </h2>
          <p class="text-slate-300 text-base sm:text-lg font-normal tracking-tight">
            Our training curriculums are specifically customized to address the unique challenges, recruitment profiles, and industry expectations of each educational institution.
          </p>
        </div>

        <!-- Target Institutions Cards -->
        <div class="space-y-8">
          ${institutions.map((inst, index) => renderInstitutionCard(inst, index)).join('')}
        </div>

        <!-- Institutional Invitation Banner -->
        <div class="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-900/40 via-indigo-950/50 to-amber-900/30 border border-white/15 text-center relative overflow-hidden bento-card">
          <div class="hologram-glare"></div>
          <div class="relative z-10 max-w-3xl mx-auto space-y-4">
            <span class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold block">
              FOR PRINCIPALS, TPOs & HEADS OF DEPARTMENTS
            </span>
            <h3 class="apple-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Invite Us to Conduct a High-Impact On-Campus Placement Workshop
            </h3>
            <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
              Equip your graduating batch with the behavioral confidence, interview readiness, and domain presentation required by Fortune 500 recruiters and leading industrial employers.
            </p>
            <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                      class="apple-btn-gold text-sm py-3 px-8 shadow-xl">
                <span>Invite Us to Your Institution</span>
                ${icons.arrowRight}
              </button>
              <a href="tel:${siteConfig.contact.phonePravin}" class="apple-btn-secondary text-sm py-3 px-6 flex items-center gap-2">
                <span>Call Trainer Pravin Directly</span>
                <span class="font-mono text-amber-300">${siteConfig.contact.phonePravin}</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  `;
}

export function renderInstitutionCard(inst, index) {
  const isEven = index % 2 === 0;

  return `
    <div class="bento-card p-6 sm:p-10 border border-white/10 hover:border-amber-400/40 transition-all duration-300 bg-[#0A0F24]/90 relative overflow-hidden group">
      <div class="hologram-glare"></div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        <!-- Left: Category Meta & Overview -->
        <div class="lg:col-span-5 space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${inst.color} p-[1px] shadow-lg group-hover:scale-105 transition-transform shrink-0">
              <div class="w-full h-full bg-[#0E162F] rounded-[15px] flex items-center justify-center text-amber-300">
                ${getIcon(inst.icon, "w-7 h-7")}
              </div>
            </div>
            <div>
              <span class="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300 font-semibold block w-fit mb-1">
                ${inst.badge}
              </span>
              <h3 class="apple-display text-2xl sm:text-3xl font-bold text-white group-hover:text-amber-300 transition-colors">
                ${inst.name}
              </h3>
            </div>
          </div>

          <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
            ${inst.overview}
          </p>

          <div class="pt-2">
            <button onclick="window.openEnquiryModal('Campus Training for ${inst.name}')" 
                    class="apple-btn-gold text-xs py-2.5 px-5">
              <span>Book For ${inst.name} &rarr;</span>
            </button>
          </div>
        </div>

        <!-- Right: Category Benefits Box -->
        <div class="lg:col-span-7 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
          <div class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-4 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-amber-400"></span>
            <span>Targeted Training Benefits for ${inst.name}:</span>
          </div>

          <ul class="space-y-3 text-sm text-slate-200">
            ${inst.benefits.map(benefit => `
              <li class="flex items-start gap-3">
                <div class="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                  &check;
                </div>
                <span class="leading-relaxed">${benefit}</span>
              </li>
            `).join('')}
          </ul>
        </div>

      </div>
    </div>
  `;
}
