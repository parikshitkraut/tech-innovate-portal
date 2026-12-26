import { siteConfig } from '../config.js';
import { icons, getIcon } from '../icons.js';

export function renderServicesPage() {
  return `
    <div class="pt-36 pb-24 relative z-10" id="servicesPage">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-20">
          <div class="section-eyebrow mb-4">
            <span>Enterprise IT &amp; Digital Solutions</span>
          </div>
          <h1 class="apple-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] tracking-tighter mb-6">
            Engineering Digital Systems for <br />
            <span class="gold-gradient-text">Modern Organizations.</span>
          </h1>
          <p class="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed tracking-tight">
            We partner with startups, expanding businesses, and academic organizations across India and internationally to design, architect, and deploy high-performance websites, workflow automations, and scalable technical infrastructure.
          </p>
        </div>

        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          ${(siteConfig.services || []).map(service => `
            <div class="bento-card p-8 sm:p-10 flex flex-col justify-between group tilt-card">
              <div class="hologram-glare"></div>
              
              <div class="relative z-10">
                <div class="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-[#9A6F1C] flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                  ${getIcon(service.icon, "w-8 h-8")}
                </div>

                <h2 class="apple-display text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3 group-hover:text-[#0F2557] transition-colors">
                  ${service.name}
                </h2>

                <p class="text-slate-600 text-base leading-relaxed mb-6">
                  ${service.shortDesc}
                </p>

                <div class="space-y-3 mb-8">
                  <div class="text-xs font-mono uppercase tracking-wider text-slate-500">Core Capabilities:</div>
                  <ul class="space-y-2 text-xs text-slate-700">
                    ${service.features.map(f => `
                      <li class="flex items-start gap-2.5">
                        <span class="text-[#9A6F1C] mt-0.5 shrink-0">${icons.check}</span>
                        <span>${f}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>

              <div class="pt-6 border-t border-slate-100 relative z-10">
                <button type="button" onclick="window.openEnquiryModal('Service Consultation: ${service.name}')" 
                        class="apple-btn-secondary w-full justify-center text-xs py-3">
                  <span>Request Proposal / Consultation</span>
                  ${icons.arrowRight}
                </button>
              </div>

            </div>
          `).join('')}
        </div>

        <!-- Development Process Framework -->
        <div class="bento-card p-8 sm:p-14 mb-24 border border-slate-200">
          <div class="text-center max-w-2xl mx-auto mb-14">
            <h3 class="apple-display text-3xl sm:text-4xl font-bold text-[#0F172A] mb-3">Our Engineering Methodology</h3>
            <p class="text-slate-600 text-base">How we guarantee on-time, bug-free, and high-performance delivery.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="p-6 rounded-2xl bg-[#FAFBFD] border border-slate-200">
              <div class="text-[#9A6F1C] font-mono text-sm font-bold mb-2">01. Discovery</div>
              <h4 class="text-[#0F172A] font-bold text-lg mb-1">Architecture Planning</h4>
              <p class="text-slate-600 text-xs leading-relaxed">Requirement gathering, user journey definition, and system architecture design.</p>
            </div>
            <div class="p-6 rounded-2xl bg-[#FAFBFD] border border-slate-200">
              <div class="text-[#0F2557] font-mono text-sm font-bold mb-2">02. Design</div>
              <h4 class="text-[#0F172A] font-bold text-lg mb-1">UI/UX &amp; Prototyping</h4>
              <p class="text-slate-600 text-xs leading-relaxed">Interactive wireframes, responsive design systems, and client alignment.</p>
            </div>
            <div class="p-6 rounded-2xl bg-[#FAFBFD] border border-slate-200">
              <div class="text-violet-700 font-mono text-sm font-bold mb-2">03. Build</div>
              <h4 class="text-[#0F172A] font-bold text-lg mb-1">Agile Engineering</h4>
              <p class="text-slate-600 text-xs leading-relaxed">Clean code, automated tests, scalable databases, and security hardening.</p>
            </div>
            <div class="p-6 rounded-2xl bg-[#FAFBFD] border border-slate-200">
              <div class="text-emerald-700 font-mono text-sm font-bold mb-2">04. Deploy</div>
              <h4 class="text-[#0F172A] font-bold text-lg mb-1">Cloud Launch &amp; Support</h4>
              <p class="text-slate-600 text-xs leading-relaxed">CI/CD deployment, performance monitoring, and SLA-backed maintenance.</p>
            </div>
          </div>
        </div>

        <!-- Enterprise CTA -->
        <div class="text-center">
          <button type="button" onclick="window.openEnquiryModal('Enterprise Project Discussion')" class="apple-btn-primary text-sm py-4 px-10">
            <span>Schedule a Technical Discovery Call</span>
            ${icons.arrowRight}
          </button>
        </div>

      </div>
    </div>
  `;
}
