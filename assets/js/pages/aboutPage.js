import { siteConfig } from '../config.js';
import { icons } from '../icons.js';
import { renderLeadershipSection } from '../components/leadership.js';

export function renderAboutPage() {
  return `
    <div class="pt-32 pb-24 relative z-10" id="aboutPage">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <span>About ${siteConfig.companyName}</span>
          </div>
          <h1 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Bridging The Gap Between <br />
            <span class="gold-gradient-text">Academic Education & Industry.</span>
          </h1>
          <p class="text-slate-300 text-base sm:text-lg font-normal leading-relaxed tracking-tight">
            ${siteConfig.subtitle}
          </p>
        </div>

        <!-- Mission & Objective Dual Bento Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          
          <div class="bento-card p-8 sm:p-12 relative overflow-hidden group bg-[#0C122C]/90 border border-white/10">
            <div class="hologram-glare"></div>
            <div class="relative z-10">
              <div class="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center justify-center mb-6">
                ${icons.compass}
              </div>
              <div class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-2">Our Core Mission</div>
              <h3 class="apple-display text-2xl sm:text-3xl font-bold text-white mb-4">
                Preparing Students & Professionals for Modern Industrial Demands
              </h3>
              <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                To bridge the divide between theoretical college curricula and corporate workplace expectations by providing actionable, experiential training in soft skills, corporate sales, marketing, campus placement preparation, and industry readiness.
              </p>
            </div>
          </div>

          <div class="bento-card p-8 sm:p-12 relative overflow-hidden group bg-[#0C122C]/90 border border-white/10">
            <div class="hologram-glare"></div>
            <div class="relative z-10">
              <div class="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-cyan-400 flex items-center justify-center mb-6">
                ${icons.award}
              </div>
              <div class="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">Our Edge</div>
              <h3 class="apple-display text-2xl sm:text-3xl font-bold text-white mb-4">
                26 Years of Proven Industrial & Management Grounding
              </h3>
              <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                Led by Trainer Pravin with over two and a half decades of hands-on industrial experience and multidisciplinary qualifications (Ph.D. in Business Administration, MBA in Marketing, M.Sc. in Biotechnology & Biochemistry, MIRTM, and Diploma in Electrical Service).
              </p>
            </div>
          </div>

        </div>

        <!-- 4 Core Pillars -->
        <div class="mb-20">
          <div class="text-center max-w-2xl mx-auto mb-12">
            <h2 class="apple-display text-2xl sm:text-4xl font-bold text-white tracking-tight mb-2">Institutional Training Pillars</h2>
            <p class="text-slate-400 text-sm">How we build employability and institutional placement success.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="bento-card p-6 bg-[#0D1226]/90 border border-white/10">
              <div class="text-amber-400 mb-3">${icons.users}</div>
              <h4 class="font-bold text-white text-base mb-1">Executive Soft Skills</h4>
              <p class="text-slate-300 text-xs leading-relaxed">Communication, personality development, workplace etiquette, and problem-solving.</p>
            </div>
            <div class="bento-card p-6 bg-[#0D1226]/90 border border-white/10">
              <div class="text-cyan-400 mb-3">${icons.trendingUp}</div>
              <h4 class="font-bold text-white text-base mb-1">Commercial Acumen</h4>
              <p class="text-slate-300 text-xs leading-relaxed">Sales techniques, negotiation, branding, market research, and client handling.</p>
            </div>
            <div class="bento-card p-6 bg-[#0D1226]/90 border border-white/10">
              <div class="text-emerald-400 mb-3">${icons.graduationCap}</div>
              <h4 class="font-bold text-white text-base mb-1">Placement Preparation</h4>
              <p class="text-slate-300 text-xs leading-relaxed">Mock interviews, HR/Technical rounds, GD mastery, and ATS-optimized resume building.</p>
            </div>
            <div class="bento-card p-6 bg-[#0D1226]/90 border border-white/10">
              <div class="text-purple-400 mb-3">${icons.zap}</div>
              <h4 class="font-bold text-white text-base mb-1">Industry Readiness</h4>
              <p class="text-slate-300 text-xs leading-relaxed">Workplace expectations, corporate ethics, industrial communication, and team management.</p>
            </div>
          </div>
        </div>

        <!-- Trainer Profile Section -->
        ${renderLeadershipSection()}

      </div>
    </div>
  `;
}
