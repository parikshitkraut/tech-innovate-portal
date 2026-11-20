import { siteConfig } from '../config.js';
import { icons } from '../icons.js';

export function renderLeadershipSection() {
  const trainer = siteConfig.trainer;

  return `
    <section class="py-28 relative z-10 border-t border-white/[0.08] bg-[#0A0E23]/80" id="trainer">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <span>Senior Corporate Trainer & Industry Consultant</span>
          </div>
          <h2 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Meet Trainer Pravin. <br />
            <span class="gold-gradient-text">26 Years of Industrial Experience.</span>
          </h2>
          <p class="text-slate-300 text-base sm:text-lg font-normal tracking-tight">
            An experienced industry professional with multidisciplinary academic qualifications and extensive industrial exposure across management, commercial strategy, technical systems, and life sciences.
          </p>
        </div>

        <!-- Master Profile Bento Showcase -->
        <div class="max-w-5xl mx-auto bento-card p-6 sm:p-10 md:p-12 border border-white/15 bg-[#0C122B]/95 shadow-2xl rounded-3xl relative overflow-hidden">
          <div class="hologram-glare"></div>

          <!-- Ambient corner glow -->
          <div class="absolute -top-20 -right-20 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"></div>

          <div class="relative z-10">
            
            <!-- Top Bar: Milestone Banner -->
            <div class="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10 text-xs font-mono">
              <div class="flex items-center gap-2 text-amber-300 font-bold tracking-wider uppercase">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                <span>MAJOR STRENGTH: 26 YEARS INDUSTRIAL EXPERIENCE</span>
              </div>
              <div class="flex items-center gap-2 text-slate-400">
                <span class="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-amber-300 font-semibold">
                  Multidisciplinary Master Trainer
                </span>
              </div>
            </div>

            <!-- Profile Overview: Image / Avatar, Title, Narrative -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
              
              <!-- Left Column: Trainer Visual & Contact Direct -->
              <div class="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
                
                <div class="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-tr from-amber-400 via-yellow-500 to-amber-600 p-[2px] shadow-2xl shadow-amber-500/20 mb-6 group-hover:scale-105 transition-transform">
                  <div class="w-full h-full bg-[#0E162F] rounded-[22px] overflow-hidden flex flex-col items-center justify-center relative">
                    <span class="text-5xl sm:text-6xl font-black font-heading text-white bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
                      ${trainer.initials}
                    </span>
                    <span class="text-[10px] font-mono uppercase tracking-widest text-amber-300 mt-2 font-bold">
                      TRAINER PRAVIN
                    </span>
                  </div>
                </div>

                <h3 class="apple-display text-3xl font-extrabold text-white">
                  ${trainer.name}
                </h3>
                <div class="text-sm text-amber-300 font-semibold mt-1">
                  ${trainer.title}
                </div>
                <div class="text-xs text-slate-400 mt-1 font-mono">
                  ${trainer.experienceYears}
                </div>

                <!-- Direct Phone Button for Trainer Pravin -->
                <div class="mt-6 w-full space-y-2">
                  <a href="tel:${trainer.phone}" class="apple-btn-gold text-xs py-2.5 px-4 w-full justify-center">
                    <span>Call Pravin: ${trainer.phone}</span>
                  </a>
                  <button onclick="window.openEnquiryModal('Invite Trainer Pravin to Campus')" 
                          class="apple-btn-secondary text-xs py-2 px-4 w-full justify-center">
                    <span>Invite to Your Institution</span>
                  </button>
                </div>
              </div>

              <!-- Right Column: Professional Experience Narrative & Expertise -->
              <div class="lg:col-span-8 space-y-6">
                <div>
                  <h4 class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-2 flex items-center gap-1.5">
                    <span>${icons.award}</span>
                    <span>Professional Background & Industrial Profile:</span>
                  </h4>
                  <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                    ${trainer.summary}
                  </p>
                </div>

                <!-- Core Expertise Areas -->
                <div>
                  <h4 class="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-3">
                    Multidisciplinary Expertise Areas:
                  </h4>
                  <div class="flex flex-wrap gap-2">
                    ${trainer.expertiseAreas.map(area => `
                      <span class="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-200 font-medium hover:border-amber-400/40 hover:text-amber-300 transition-colors">
                        &bull; ${area}
                      </span>
                    `).join('')}
                  </div>
                </div>

                <!-- Academic Credibility for Colleges Note -->
                <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25">
                  <p class="text-xs text-amber-200/90 leading-relaxed font-sans">
                    <strong class="font-bold text-amber-300">Why Institutions Rely on Trainer Pravin:</strong> 
                    Having worked extensively across industrial administration and technical domains for over 26 years, he bridges the exact skill deficiencies observed when fresh graduates join corporate, engineering, pharma, and business enterprises.
                  </p>
                </div>
              </div>

            </div>

            <!-- Academic Qualifications Matrix (EXACT 5 DEGREES PROVIDED) -->
            <div class="border-t border-white/10 pt-8">
              <div class="flex items-center justify-between mb-6">
                <div>
                  <span class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold block">
                    VERIFIED ACADEMIC CREDENTIALS
                  </span>
                  <h4 class="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
                    Multidisciplinary Academic Qualifications
                  </h4>
                </div>
                <span class="hidden sm:inline-block text-xs font-mono text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  5 Advanced Degrees & Technical Diplomas
                </span>
              </div>

              <!-- Degrees Grid -->
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${trainer.academicQualifications.map((qual, idx) => `
                  <div class="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between">
                    <div>
                      <div class="flex items-center justify-between mb-3">
                        <span class="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold">
                          ${qual.badge}
                        </span>
                        <span class="text-xs font-mono text-slate-500">#0${idx + 1}</span>
                      </div>
                      <h5 class="text-base font-bold text-white mb-1.5 leading-snug">
                        ${qual.degree}
                      </h5>
                      <p class="text-xs text-slate-300 leading-relaxed">
                        ${qual.field}
                      </p>
                    </div>
                    <div class="pt-3 mt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-amber-400">
                      <span>VERIFIED QUALIFICATION</span>
                      <span>&check;</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Institutional Coordination Liaison Note -->
            <div class="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-white text-xs">
                  SK
                </div>
                <div>
                  <span class="text-white font-semibold">Institutional Admissions & Coordination: </span>
                  <span>Dr. Sandeep Kale</span> &bull; 
                  <a href="tel:${siteConfig.contact.phoneSandeep}" class="text-amber-300 hover:underline font-mono">
                    ${siteConfig.contact.phoneSandeep}
                  </a>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <button onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                        class="apple-btn-gold text-xs py-2 px-4 whitespace-nowrap">
                  <span>Enquire For College Placement Training &rarr;</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  `;
}
