import { getIcon } from '../icons.js';

export function renderIndustryReadinessSection() {
  const readinessPillars = [
    {
      title: "Industrial Requirements",
      desc: "Demystifying corporate culture, hierarchies, operational workflows, and delivery benchmarks.",
      badge: "Culture"
    },
    {
      title: "Agile Adaptation",
      desc: "Building resilience, fast-learning agility, and calm response to changing markets.",
      badge: "Mindset"
    },
    {
      title: "Accountability",
      desc: "Instilling ownership, proactive reporting, punctuality, and milestone discipline.",
      badge: "Ownership"
    },
    {
      title: "Workplace Communication",
      desc: "Formal email etiquette, executive presentations, diplomacy, and peer collaboration.",
      badge: "Expression"
    },
    {
      title: "Ethics & Governance",
      desc: "Internalizing confidentiality, compliance, integrity, and sound judgment.",
      badge: "Integrity"
    },
    {
      title: "Team Dynamics",
      desc: "Navigating cross-functional teams and resolving conflict constructively.",
      badge: "Leadership"
    },
    {
      title: "Practical Knowledge",
      desc: "Grounded in Pravin Sir’s 26 years of operational and commercial leadership.",
      badge: "26 Yrs Depth"
    }
  ];

  return `
    <section class="py-20 sm:py-28 relative z-10 bg-white" id="readiness">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="section-eyebrow mb-3">Industry Readiness</div>
          <h2 class="apple-display text-3xl sm:text-5xl font-bold text-[#111214] tracking-tight">
            From student mindset <br class="hidden sm:inline" />
            to <span class="font-serif-editorial italic font-semibold gold-gradient-text">seasoned professional.</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            Seven core competencies that prepare graduates for the daily reality of modern corporate workplaces.
          </p>
        </div>

        <!-- Perfect 4x2 Apple Bento Grid (7 Pillars + 1 Dark Outcome Tile) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${readinessPillars.map((p, idx) => `
            <div class="apple-tile p-6 sm:p-7 flex flex-col justify-between tilt-card">
              <div class="hologram-glare"></div>
              <div class="relative z-10">
                <div class="flex items-center justify-between mb-5">
                  <span class="text-xs font-mono font-semibold text-[#86868B]">0${idx + 1}</span>
                  <span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white border border-black/[0.06] text-[#1D1D1F]">
                    ${p.badge}
                  </span>
                </div>
                <h3 class="apple-display text-lg font-bold text-[#1D1D1F] mb-2 tracking-tight">
                  ${p.title}
                </h3>
                <p class="text-[#6E6E73] text-xs sm:text-sm leading-relaxed">
                  ${p.desc}
                </p>
              </div>
            </div>
          `).join('')}

          <!-- 8th Tile: Dark Apple Outcome Card -->
          <div class="apple-tile-dark p-6 sm:p-7 flex flex-col justify-between text-white">
            <div>
              <span class="text-[11px] font-medium text-[#A1A1A6]">Outcome</span>
              <h3 class="apple-display text-xl font-bold text-white mt-2 mb-2 tracking-tight">
                Higher offers. Lower attrition.
              </h3>
              <p class="text-[#D2D2D7] text-xs leading-relaxed">
                Employers pick candidates with workplace awareness and composure on day one.
              </p>
            </div>
            <div class="pt-5">
              <button type="button" onclick="window.openEnquiryModal('Industry Readiness Bootcamp')" 
                      class="apple-btn-gold text-xs py-2.5 px-4 w-full justify-center whitespace-nowrap">
                <span>Schedule a Drive</span>
                ${getIcon('arrowRight', 'w-3.5 h-3.5')}
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  `;
}
