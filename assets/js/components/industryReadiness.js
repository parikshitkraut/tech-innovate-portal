import { siteConfig } from '../config.js';
import { icons } from '../icons.js';

export function renderIndustryReadinessSection() {
  const readinessPillars = [
    {
      title: "Understanding Modern Industrial Requirements",
      desc: "Demystifying corporate culture, organizational hierarchies, operational workflows, and delivery benchmarks.",
      icon: "zap",
      badge: "Culture & Systems"
    },
    {
      title: "Adapting to Changing Industrial Environments",
      desc: "Building resilience, fast-learning agility, cross-functional adaptability, and rapid response to market shifts.",
      icon: "trendingUp",
      badge: "Agile Mindset"
    },
    {
      title: "Workplace Expectations & Accountability",
      desc: "Instilling ownership, proactive reporting, milestone ownership, and professional punctuality on day one.",
      icon: "shield",
      badge: "Accountability"
    },
    {
      title: "Industrial & Cross-Functional Communication",
      desc: "Mastering formal email etiquette, executive presentations, client diplomacy, and constructive peer debate.",
      icon: "users",
      badge: "Communication"
    },
    {
      title: "Professional Ethics & Corporate Governance",
      desc: "Internalizing intellectual property confidentiality, compliance, integrity, and ethical decision-making standards.",
      icon: "award",
      badge: "Integrity"
    },
    {
      title: "Team Management & Conflict Resolution",
      desc: "Learning how to navigate team dynamics, resolve constructive disagreements, and build collaborative synergy.",
      icon: "layers",
      badge: "Team Dynamics"
    },
    {
      title: "Industry-Oriented Practical Knowledge",
      desc: "Grounded in Trainer Pravin's 26 years of actual shop-floor, commercial, management, and technical leadership.",
      icon: "graduationCap",
      badge: "26 Yrs Proven Depth"
    }
  ];

  return `
    <section class="py-28 relative z-10 border-t border-white/[0.08] bg-[#080B18]" id="readiness">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <span>Signature Employability Framework</span>
          </div>
          <h2 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Industry Readiness Training. <br />
            <span class="gold-gradient-text">Transforming Students Into Professionals.</span>
          </h2>
          <p class="text-slate-300 text-base sm:text-lg font-normal tracking-tight">
            A comprehensive institutional curriculum designed to bridge the chasm between academic theory and the daily realities of modern industrial workplaces.
          </p>
        </div>

        <!-- 7 Pillars Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${readinessPillars.map((p, idx) => `
            <div class="bento-card p-6 sm:p-8 flex flex-col justify-between group tilt-card relative overflow-hidden bg-[#0D1226]/90 border border-white/10 hover:border-amber-400/40 transition-all">
              <div class="hologram-glare"></div>
              <div class="relative z-10">
                <div class="flex items-center justify-between mb-4">
                  <span class="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center text-xs font-bold font-mono">
                    0${idx + 1}
                  </span>
                  <span class="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    ${p.badge}
                  </span>
                </div>
                <h3 class="apple-display text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  ${p.title}
                </h3>
                <p class="text-slate-300 text-sm leading-relaxed">
                  ${p.desc}
                </p>
              </div>
              <div class="pt-4 border-t border-white/5 mt-4 relative z-10 flex items-center justify-between text-xs font-mono text-amber-400">
                <span>INDUSTRY BENCHMARK</span>
                <span>&check;</span>
              </div>
            </div>
          `).join('')}

          <!-- Big Summary Card -->
          <div class="bento-card p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden bg-gradient-to-br from-amber-500/15 via-blue-900/20 to-transparent border border-amber-400/30">
            <div class="relative z-10">
              <span class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold block mb-2">
                MEASURABLE OUTCOME
              </span>
              <h3 class="apple-display text-2xl font-bold text-white mb-3">
                Higher Placement Conversions & Lower Attrition
              </h3>
              <p class="text-slate-300 text-sm leading-relaxed mb-4">
                Recruiters consistently select candidates who demonstrate self-assurance, workplace awareness, and strong professional ethics over candidates with only bookish knowledge.
              </p>
            </div>
            <div class="pt-4 relative z-10">
              <button onclick="window.openEnquiryModal('Industry Readiness Bootcamp')" 
                      class="apple-btn-gold text-xs py-2.5 px-5 w-full justify-center">
                <span>Schedule An On-Campus Drive</span>
                ${icons.arrowRight}
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  `;
}
