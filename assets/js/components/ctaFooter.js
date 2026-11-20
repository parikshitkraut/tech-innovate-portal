import { siteConfig } from '../config.js';
import { icons } from '../icons.js';

export function renderCTA() {
  return `
    <section class="py-24 relative z-10 overflow-hidden" id="cta">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="relative rounded-[2.5rem] overflow-hidden p-8 sm:p-14 lg:p-16 text-center border border-white/20 bg-gradient-to-r from-blue-950/60 via-slate-900/80 to-amber-950/50 backdrop-blur-2xl shadow-2xl shadow-amber-500/10 bento-card">
          <div class="hologram-glare"></div>
          
          <!-- Background Ambient Glows -->
          <div class="absolute -top-24 -left-24 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div class="absolute -bottom-24 -right-24 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>

          <div class="relative z-10 max-w-3xl mx-auto space-y-6">
            
            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold tracking-wider uppercase mb-2">
              <span>Empower Your Students & Workforce</span>
            </div>

            <h2 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              Ready to Bridge the Industry Gap at <br class="hidden sm:inline" />
              <span class="gold-gradient-text">Your College or Organization?</span>
            </h2>

            <p class="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto tracking-tight leading-relaxed">
              Equip your students with practical soft skills, modern sales & marketing acumen, structured interview etiquette, and day-one workplace readiness.
            </p>

            <!-- 4 Call to Action Buttons -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-6 max-w-4xl mx-auto">
              <button onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                      class="apple-btn-gold text-xs sm:text-sm py-3.5 px-4 shadow-xl">
                <span>Invite Us to Institution</span>
              </button>
              <button onclick="window.openEnquiryModal('Book a Training Session')" 
                      class="apple-btn-primary text-xs sm:text-sm py-3.5 px-4">
                <span>Book Training Session</span>
              </button>
              <button onclick="window.openEnquiryModal('Enquire About Corporate Training')" 
                      class="apple-btn-secondary text-xs sm:text-sm py-3.5 px-4">
                <span>Corporate Training</span>
              </button>
              <button onclick="window.openEnquiryModal('Contact for Campus Placement Training')" 
                      class="apple-btn-secondary text-xs sm:text-sm py-3.5 px-4">
                <span>Campus Placement</span>
              </button>
            </div>

            <!-- Direct Hotline -->
            <div class="pt-4 text-xs font-mono text-slate-400 flex flex-wrap items-center justify-center gap-4">
              <span>Direct Hotline:</span>
              <a href="tel:${siteConfig.contact.phonePravin}" class="text-amber-300 hover:underline">
                Trainer Pravin: ${siteConfig.contact.phonePravin}
              </a>
              <span>&bull;</span>
              <a href="tel:${siteConfig.contact.phoneSandeep}" class="text-amber-300 hover:underline">
                Dr. Sandeep Kale: ${siteConfig.contact.phoneSandeep}
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  `;
}

export function renderFooter() {
  const currentYear = new Date().getFullYear();

  return `
    <footer class="border-t border-white/10 bg-[#060913] relative z-10 pt-16 pb-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/10">
          
          <!-- Column 1: Company Profile -->
          <div class="lg:col-span-2 space-y-4">
            <a href="#home" data-nav="home" class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-amber-400 p-[1px]">
                <div class="w-full h-full bg-[#080B18] rounded-[11px] flex items-center justify-center text-white">
                  <span class="font-bold text-lg font-mono bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">AI</span>
                </div>
              </div>
              <div class="flex flex-col">
                <span class="font-heading font-bold text-xl tracking-tight text-white">
                  ${siteConfig.companyName}
                </span>
                <span class="text-[10px] tracking-wider font-mono uppercase text-amber-300">
                  ${siteConfig.tagline}
                </span>
              </div>
            </a>

            <p class="text-slate-400 text-sm leading-relaxed max-w-sm">
              ${siteConfig.companyLegalName}. Bridging the gap between academic education and modern industrial expectations through professional training, corporate development, and employability programs.
            </p>

            <div class="text-xs font-mono text-amber-400/90 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span>Led by Trainer Pravin (26 Years Industrial Experience)</span>
            </div>
          </div>

          <!-- Column 2: Training Programs -->
          <div class="space-y-3">
            <h4 class="font-bold text-white text-xs uppercase tracking-wider font-mono text-amber-300">
              Training Programs
            </h4>
            <ul class="space-y-2 text-sm text-slate-400">
              <li><a href="#programs" class="hover:text-amber-300 transition-colors">Soft Skills Training</a></li>
              <li><a href="#programs" class="hover:text-amber-300 transition-colors">Sales Training</a></li>
              <li><a href="#programs" class="hover:text-amber-300 transition-colors">Marketing Training</a></li>
              <li><a href="#programs" class="hover:text-amber-300 transition-colors">Campus Placement Prep</a></li>
              <li><a href="#readiness" class="hover:text-amber-300 transition-colors">Industry Readiness</a></li>
            </ul>
          </div>

          <!-- Column 3: Institutions We Serve -->
          <div class="space-y-3">
            <h4 class="font-bold text-white text-xs uppercase tracking-wider font-mono text-amber-300">
              Target Institutions
            </h4>
            <ul class="space-y-2 text-sm text-slate-400">
              <li><a href="#institutions" class="hover:text-amber-300 transition-colors">Engineering Colleges</a></li>
              <li><a href="#institutions" class="hover:text-amber-300 transition-colors">MBA & Management Institutes</a></li>
              <li><a href="#institutions" class="hover:text-amber-300 transition-colors">Pharmaceutical Colleges</a></li>
              <li><a href="#institutions" class="hover:text-amber-300 transition-colors">Biotechnology & Biochem</a></li>
              <li><a href="#institutions" class="hover:text-amber-300 transition-colors">Polytechnic & Technical</a></li>
            </ul>
          </div>

          <!-- Column 4: Contact & Location -->
          <div class="space-y-3">
            <h4 class="font-bold text-white text-xs uppercase tracking-wider font-mono text-amber-300">
              Contact & Address
            </h4>
            <div class="text-xs text-slate-400 space-y-2 font-mono">
              <div>
                <span class="text-white font-sans font-semibold">Address:</span><br />
                ${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2},<br />
                ${siteConfig.contact.address.city}, ${siteConfig.contact.address.state}
              </div>
              <div>
                <span class="text-white font-sans font-semibold">Trainer Pravin:</span><br />
                <a href="tel:${siteConfig.contact.phonePravin}" class="text-amber-300 hover:underline">
                  ${siteConfig.contact.phonePravin}
                </a>
              </div>
              <div>
                <span class="text-white font-sans font-semibold">Dr. Sandeep Kale:</span><br />
                <a href="tel:${siteConfig.contact.phoneSandeep}" class="text-amber-300 hover:underline">
                  ${siteConfig.contact.phoneSandeep}
                </a>
              </div>
            </div>
          </div>

        </div>

        <!-- Bottom Copyright -->
        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>&copy; ${currentYear} ${siteConfig.companyName} (${siteConfig.tagline}). All rights reserved.</p>
          <div class="flex items-center gap-4 text-[11px] font-mono">
            <span>Corporate Development & Academic Synergy</span>
            <span>&bull;</span>
            <a href="#home" class="hover:text-white transition-colors">Back to Top &uarr;</a>
          </div>
        </div>

      </div>
    </footer>
  `;
}
