import { siteConfig } from '../config.js';
import { icons, getIcon } from '../icons.js';

export function renderTrustSection() {
  return `
    <section class="py-24 relative z-10 border-t border-b border-white/[0.08] bg-[#0A0E21]/70" id="about">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <span>Website Purpose & Core Mission</span>
          </div>
          <h2 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-5">
            Bridging The Gap Between <br />
            <span class="gold-gradient-text">Academic Education & Industry.</span>
          </h2>
          <p class="text-slate-300 text-base sm:text-xl font-normal leading-relaxed tracking-tight">
            ${siteConfig.subtitle}
          </p>
        </div>

        <!-- Purpose Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          <!-- Bento Tile 1: 8-Column Core Purpose -->
          <div class="md:col-span-8 bento-card p-8 sm:p-12 flex flex-col justify-between group bg-[#0C122C]/90 border border-white/10">
            <div class="hologram-glare"></div>
            <div class="relative z-10 space-y-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-600 p-[1px] shadow-lg mb-6">
                <div class="w-full h-full bg-[#0E162F] rounded-[15px] flex items-center justify-center text-amber-300">
                  ${icons.award}
                </div>
              </div>
              <span class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold block">
                OUR CENTRAL OBJECTIVE
              </span>
              <h3 class="apple-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Empowering Students and Professionals for Modern Industrial Requirements
              </h3>
              <p class="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
                Academic institutions impart fundamental theory, but campus recruiters test for executive presence, structured problem solving, behavioral teamwork, sales aptitude, and modern industrial maturity. Our mission is to bridge this divide with structured, experiential corporate training.
              </p>
            </div>

            <div class="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 relative z-10">
              <div>
                <div class="text-2xl font-bold text-amber-300 font-mono">26 Years</div>
                <div class="text-xs text-slate-300 font-medium">Industrial Exposure</div>
              </div>
              <div>
                <div class="text-2xl font-bold text-white font-mono">5 Tracks</div>
                <div class="text-xs text-slate-300 font-medium">Training Curriculums</div>
              </div>
              <div>
                <div class="text-2xl font-bold text-cyan-400 font-mono">Employability</div>
                <div class="text-xs text-slate-300 font-medium">Placement Driven</div>
              </div>
            </div>
          </div>

          <!-- Bento Tile 2: 4-Column Academic-to-Corporate Transformation -->
          <div class="md:col-span-4 bento-card p-8 sm:p-10 flex flex-col justify-between group bg-[#0C122C]/90 border border-white/10">
            <div class="hologram-glare"></div>
            <div class="relative z-10">
              <div class="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-cyan-400 flex items-center justify-center mb-6">
                ${icons.graduationCap}
              </div>
              <span class="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold block mb-2">
                CAMPUS TO CORPORATE
              </span>
              <h3 class="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                Placement Mastery
              </h3>
              <p class="text-slate-300 text-sm leading-relaxed mb-6">
                Transforming hesitations into confident verbal clarity, structured technical responses, and polished HR interview performance that wins offers.
              </p>
            </div>

            <div class="pt-4 border-t border-white/10 relative z-10">
              <button onclick="window.openEnquiryModal('Campus Placement Preparation')" 
                      class="apple-btn-gold text-xs py-2 px-4 w-full justify-center">
                <span>Explore Placement Prep</span>
              </button>
            </div>
          </div>

          <!-- Bento Tile 3: 6-Column Multidisciplinary Edge -->
          <div class="md:col-span-6 bento-card p-8 sm:p-10 flex flex-col justify-between group bg-[#0C122C]/90 border border-white/10">
            <div class="hologram-glare"></div>
            <div class="relative z-10">
              <div class="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center justify-center mb-6">
                ${icons.layers}
              </div>
              <span class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold block mb-2">
                MULTIDISCIPLINARY CAPABILITY
              </span>
              <h3 class="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                For Engineering, Management, Pharma & Science
              </h3>
              <p class="text-slate-300 text-sm leading-relaxed">
                Few trainers can bridge engineering logic, MBA marketing strategy, labor relations, and pharmaceutical sciences. Led by Trainer Pravin with qualifications across Business Administration, Marketing, Biotech, IR, and Electrical Services.
              </p>
            </div>
            <div class="pt-4 border-t border-white/10 mt-6 relative z-10 flex items-center justify-between text-xs text-amber-300 font-mono font-semibold">
              <a href="#institutions" class="hover:underline flex items-center gap-1.5">
                <span>VIEW INSTITUTIONS WE SERVE</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>

          <!-- Bento Tile 4: 6-Column Industry Readiness -->
          <div class="md:col-span-6 bento-card p-8 sm:p-10 flex flex-col justify-between group bg-[#0C122C]/90 border border-white/10">
            <div class="hologram-glare"></div>
            <div class="relative z-10">
              <div class="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-6">
                ${icons.zap}
              </div>
              <span class="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block mb-2">
                CORPORATE AGILITY
              </span>
              <h3 class="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                Day-One Professional Readiness
              </h3>
              <p class="text-slate-300 text-sm leading-relaxed">
                We groom participants on work ethics, accountability, industrial reporting hierarchies, team conflict management, and client communication, minimizing ramp-up time for corporate employers.
              </p>
            </div>
            <div class="pt-4 border-t border-white/10 mt-6 relative z-10 flex items-center justify-between text-xs text-emerald-400 font-mono font-semibold">
              <a href="#readiness" class="hover:underline flex items-center gap-1.5">
                <span>VIEW INDUSTRY READINESS FRAMEWORK</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  `;
}

export function renderWhyChooseUs() {
  const pillars = siteConfig.whyChooseUs;

  return `
    <section class="py-28 relative z-10 border-t border-white/[0.08] bg-[#080B18]" id="why-choose-us">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <span>Competitive Advantages</span>
          </div>
          <h2 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Why Choose Our Training? <br />
            <span class="gold-gradient-text">26 Years of Proven Excellence.</span>
          </h2>
          <p class="text-slate-300 text-base sm:text-lg font-normal tracking-tight">
            Distinguished by multidisciplinary academic credentials, real-world industrial exposure, and quantifiable placement outcomes.
          </p>
        </div>

        <!-- 6 Pillars Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${pillars.map((pillar, idx) => `
            <div class="bento-card p-6 sm:p-8 flex flex-col justify-between group tilt-card relative overflow-hidden bg-[#0D1226]/90 border border-white/10 hover:border-amber-400/40 transition-all">
              <div class="hologram-glare"></div>
              
              <div class="relative z-10">
                <div class="flex items-center justify-between mb-6">
                  <div class="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-amber-300 flex items-center justify-center font-bold">
                    ${getIcon(pillar.icon, "w-6 h-6")}
                  </div>
                  <span class="text-xs font-mono font-bold text-amber-400">
                    0${idx + 1}
                  </span>
                </div>

                <h3 class="apple-display text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
                  ${pillar.title}
                </h3>

                <p class="text-slate-300 text-sm leading-relaxed">
                  ${pillar.description}
                </p>
              </div>

              <div class="pt-4 border-t border-white/5 mt-6 relative z-10 flex items-center justify-between text-xs font-mono text-amber-400 font-semibold">
                <span>PROVEN INSTITUTIONAL VALUE</span>
                <span>&check;</span>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Institutional CTA Strip -->
        <div class="mt-16 text-center">
          <button onclick="window.openEnquiryModal('Schedule Institutional Discussion')" 
                  class="apple-btn-gold text-sm py-3.5 px-8 shadow-xl">
            <span>Invite Us to Your Institution &rarr;</span>
          </button>
        </div>

      </div>
    </section>
  `;
}
