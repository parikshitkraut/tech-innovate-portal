import { getIcon } from '../icons.js';

export function renderIndustryReadinessSection() {
  const readinessPillars = [
    {
      title: "Industrial Expectations",
      desc: "Clarifying corporate architecture, reporting hierarchies, operational workflows, and delivery benchmarks.",
      badge: "Governance"
    },
    {
      title: "Organizational Agility",
      desc: "Cultivating resilience, continuous learning, and calm judgment across evolving business environments.",
      badge: "Adaptability"
    },
    {
      title: "Professional Accountability",
      desc: "Instilling ownership, punctual execution, disciplined reporting, and commitment to standards.",
      badge: "Ownership"
    },
    {
      title: "Executive Communication",
      desc: "Refining formal correspondence, boardroom presentations, diplomacy, and stakeholder dialogue.",
      badge: "Expression"
    },
    {
      title: "Ethics & Integrity",
      desc: "Embedding confidentiality, regulatory compliance, integrity, and principled decision-making.",
      badge: "Standards"
    },
    {
      title: "Collaborative Leadership",
      desc: "Building effectiveness within cross-functional teams and resolving differences constructively.",
      badge: "Teamwork"
    },
    {
      title: "Applied Industry Insight",
      desc: "Informed by Pravin Sir’s 26 years of operational, administrative, and commercial leadership.",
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
            to <span class="font-serif-editorial italic font-semibold apple-blue-gradient">seasoned professional.</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-[#6E6E73]">
            Seven foundational competencies preparing graduates for sustained performance in contemporary workplaces.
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
                Stronger placements. Lasting performance.
              </h3>
              <p class="text-[#D2D2D7] text-xs leading-relaxed">
                Employers value candidates who bring composure, accountability, and workplace maturity from their first day.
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
