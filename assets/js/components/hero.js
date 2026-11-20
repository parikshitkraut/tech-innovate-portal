import { siteConfig } from '../config.js';
import { icons } from '../icons.js';

export function renderHero() {
  return `
    <section class="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden" id="hero">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Executive Badge Announcement -->
        <div class="flex justify-center mb-6 px-2">
          <div class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-tight shadow-lg shadow-amber-500/5 cursor-pointer hover:bg-amber-500/15 transition-all"
               onclick="window.openEnquiryModal('Invite Us to Your Institution')">
            <span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping shrink-0"></span>
            <span>Bridging Academic Education & Industrial Expectations</span>
            <span class="text-amber-400 text-xs hidden sm:inline">&bull; 26 Years of Industrial Experience</span>
            <span class="text-amber-400 text-xs ml-1">${icons.arrowRight}</span>
          </div>
        </div>

        <!-- Main Display Headline -->
        <div class="text-center max-w-4xl mx-auto space-y-5">
          <h1 class="apple-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
            Bridge The Academic Gap. <br />
            <span class="gold-gradient-text">Build Industry-Ready Talent.</span>
          </h1>

          <p class="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed tracking-tight">
            ${siteConfig.subtitle}
          </p>

          <!-- Core Call to Action Buttons -->
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <button onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                    class="apple-btn-gold w-full sm:w-auto text-sm sm:text-base py-3.5 px-7">
              <span>Invite Us to Your Institution</span>
              ${icons.arrowRight}
            </button>
            <button onclick="window.openEnquiryModal('Book a Training Session')" 
                    class="apple-btn-primary w-full sm:w-auto text-sm sm:text-base py-3.5 px-7">
              <span>Book a Training Session</span>
              ${icons.calendar || icons.zap}
            </button>
            <button onclick="window.openEnquiryModal('Contact for Campus Placement Training')" 
                    class="apple-btn-secondary w-full sm:w-auto text-sm sm:text-base py-3.5 px-6">
              <span>Campus Placement Training</span>
              ${icons.graduationCap}
            </button>
          </div>

          <!-- Secondary Quick Action Links -->
          <div class="flex items-center justify-center gap-6 pt-2 text-xs font-medium text-slate-400">
            <button onclick="window.openEnquiryModal('Enquire About Corporate Training')" class="hover:text-amber-300 transition-colors flex items-center gap-1.5 underline decoration-slate-600 underline-offset-4">
              <span>Enquire About Corporate Training</span>
              <span>&rarr;</span>
            </button>
            <span class="text-slate-600">&bull;</span>
            <a href="#trainer" class="hover:text-amber-300 transition-colors flex items-center gap-1.5 underline decoration-slate-600 underline-offset-4">
              <span>Meet Trainer Pravin (26 Yrs Exp)</span>
              <span>&darr;</span>
            </a>
          </div>

          <!-- Key Institutional Impact Metrics -->
          <div class="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto border-t border-white/10">
            <div class="p-3 rounded-2xl bg-white/[0.02] border border-white/5">
              <div class="spec-number text-2xl sm:text-4xl text-amber-300 font-bold">26 Yrs</div>
              <div class="text-xs sm:text-sm text-slate-300 mt-1 font-semibold">Industrial Experience</div>
              <div class="text-[11px] text-slate-400">Direct Senior Leadership</div>
            </div>
            <div class="p-3 rounded-2xl bg-white/[0.02] border border-white/5">
              <div class="spec-number text-2xl sm:text-4xl text-white font-bold">5 Tracks</div>
              <div class="text-xs sm:text-sm text-slate-300 mt-1 font-semibold">Training Programs</div>
              <div class="text-[11px] text-slate-400">Soft Skills to Placement</div>
            </div>
            <div class="p-3 rounded-2xl bg-white/[0.02] border border-white/5">
              <div class="spec-number text-2xl sm:text-4xl text-cyan-400 font-bold">5 Types</div>
              <div class="text-xs sm:text-sm text-slate-300 mt-1 font-semibold">Target Institutions</div>
              <div class="text-[11px] text-slate-400">Engg, MBA, Pharma & Biotech</div>
            </div>
            <div class="p-3 rounded-2xl bg-white/[0.02] border border-white/5">
              <div class="spec-number text-2xl sm:text-4xl text-emerald-400 font-bold">100%</div>
              <div class="text-xs sm:text-sm text-slate-300 mt-1 font-semibold">Industry Aligned</div>
              <div class="text-[11px] text-slate-400">Placement Conversion Focus</div>
            </div>
          </div>
        </div>

        <!-- Institutional Showcase Interactive Window -->
        <div class="mt-14 max-w-5xl mx-auto relative">
          
          <!-- Outer Ambient Glow Aura -->
          <div class="absolute -inset-4 bg-gradient-to-r from-amber-500/20 via-blue-600/20 to-cyan-400/20 rounded-[2.5rem] blur-3xl -z-10 opacity-60"></div>

          <!-- Studio Chassis Card -->
          <div class="bento-card p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl relative overflow-hidden bg-[#0A0F24]/90">
            <div class="hologram-glare"></div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              <!-- Left: Target Institutions Radar -->
              <div class="lg:col-span-5 flex flex-col items-center justify-center text-center">
                <div class="tech-cube-wrapper scale-90 sm:scale-100 my-2">
                  <div class="tech-ring-1" style="border-color: rgba(212, 175, 55, 0.4);"></div>
                  <div class="tech-ring-2" style="border-color: rgba(56, 107, 255, 0.4);"></div>
                  
                  <!-- Central Glowing Core -->
                  <div class="tech-core bg-[#0E162F] border border-amber-400/40">
                    <div class="text-center p-3">
                      <div class="text-amber-400 mx-auto mb-1 flex justify-center">
                        ${icons.award}
                      </div>
                      <div class="text-xs font-mono font-bold tracking-wider text-white">INDUSTRY</div>
                      <div class="text-[9px] font-mono text-amber-300 font-semibold">READINESS CORE</div>
                    </div>
                  </div>

                  <!-- Floating Badges representing the 5 key focus sectors -->
                  <div class="floating-badge badge-top-left" style="border-color: rgba(56, 107, 255, 0.4);">
                    <span class="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                    <span class="text-white font-bold font-mono text-xs">Engineering</span>
                  </div>

                  <div class="floating-badge badge-top-right" style="border-color: rgba(212, 175, 55, 0.4);">
                    <span class="text-amber-400">${icons.trendingUp}</span>
                    <span class="text-white font-bold font-mono text-xs">MBA & Mgmt</span>
                  </div>

                  <div class="floating-badge badge-bottom-left" style="border-color: rgba(16, 185, 129, 0.4);">
                    <span class="text-emerald-400">${icons.shield}</span>
                    <span class="text-white font-bold font-mono text-xs">Pharmacy</span>
                  </div>

                  <div class="floating-badge badge-bottom-right" style="border-color: rgba(168, 85, 247, 0.4);">
                    <span class="text-purple-400">${icons.atom}</span>
                    <span class="text-white font-bold font-mono text-xs">Biotech/Biochem</span>
                  </div>
                </div>

                <div class="mt-4 text-xs font-mono text-amber-300/90 flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                  <span>BRIDGING CAMPUS TO CORPORATE</span>
                </div>
              </div>

              <!-- Right: Academic vs Industry Comparison Terminal -->
              <div class="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between pb-3 mb-4 border-b border-white/10 text-xs font-mono">
                    <span class="text-amber-300 font-semibold flex items-center gap-1.5">
                      <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                      THE CORE CHALLENGE & OUR SOLUTION
                    </span>
                    <span class="text-slate-400 text-[11px]">Academic-Industry Bridge</span>
                  </div>

                  <div class="space-y-3">
                    <div class="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
                      <div class="text-xs font-bold font-mono text-rose-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                        Academic Challenge Today:
                      </div>
                      <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Curriculums emphasize theoretical syllabi, leaving students unfamiliar with actual workplace expectations, client handling, corporate interview etiquette, and corporate communication hierarchies.
                      </p>
                    </div>

                    <div class="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                      <div class="text-xs font-bold font-mono text-emerald-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        AI Tech Industry Transformation:
                      </div>
                      <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Direct training by Trainer Pravin (26 years industrial experience), instilling modern workplace readiness, STAR-based interview performance, high-impact sales/marketing techniques, and professional behaviour.
                      </p>
                    </div>
                  </div>

                  <!-- Quick Institutional Highlights -->
                  <div class="grid grid-cols-2 gap-2 mt-4 text-[11px] font-mono text-slate-300">
                    <div class="flex items-center gap-1.5">
                      <span class="text-amber-400">&check;</span>
                      <span>Mock HR & Technical Panels</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <span class="text-amber-400">&check;</span>
                      <span>Resume & CV Transformation</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <span class="text-amber-400">&check;</span>
                      <span>Group Discussion Mastery</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <span class="text-amber-400">&check;</span>
                      <span>Workplace Ethics & Etiquette</span>
                    </div>
                  </div>
                </div>

                <div class="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div class="text-xs text-slate-400">
                    Interested in an on-campus seminar or workshop?
                  </div>
                  <button onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                          class="apple-btn-gold text-xs py-2 px-4">
                    <span>Invite Us &rarr;</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  `;
}
