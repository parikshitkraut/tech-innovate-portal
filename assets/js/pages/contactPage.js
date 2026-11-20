import { siteConfig } from '../config.js';
import { icons } from '../icons.js';

export function renderContactPage() {
  return `
    <div class="pt-32 pb-24 relative z-10" id="contactPage">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <span>Institutional Bookings & Corporate Relations</span>
          </div>
          <h1 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Connect With Our <br />
            <span class="gold-gradient-text">Training & Placement Desk.</span>
          </h1>
          <p class="text-slate-300 text-base sm:text-lg font-normal leading-relaxed tracking-tight">
            Schedule an on-campus placement preparation drive, corporate workshop, or customized training series for Engineering, MBA, Pharmacy, or Science institutions.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          
          <!-- Left Column: Direct Helplines & Location -->
          <div class="lg:col-span-5 space-y-6">
            
            <div class="bento-card p-6 sm:p-8 space-y-6 bg-[#0C122C]/95 border border-white/10">
              <h2 class="apple-display text-2xl font-bold text-white tracking-tight">Direct Contacts</h2>
              <p class="text-slate-400 text-sm">
                Colleges, universities, and corporate HR teams can reach our senior trainers directly.
              </p>

              <!-- Trainer Pravin Direct -->
              <div class="flex items-start gap-4 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 group hover:border-amber-400 transition-colors">
                <div class="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0 text-lg font-bold">
                  P
                </div>
                <div class="space-y-1">
                  <div class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">Trainer Pravin</div>
                  <div class="text-xs text-slate-300">26 Years Industrial Experience</div>
                  <a href="tel:${siteConfig.contact.phonePravin}" class="text-white font-mono font-bold text-base hover:text-amber-300 transition-colors block">
                    ${siteConfig.contact.phonePravin}
                  </a>
                  <div class="text-[11px] text-amber-400 font-mono">Senior Corporate Trainer & Consultant</div>
                </div>
              </div>

              <!-- Dr. Sandeep Kale Direct -->
              <div class="flex items-start gap-4 p-5 rounded-2xl bg-blue-500/10 border border-blue-500/30 group hover:border-cyan-400 transition-colors">
                <div class="w-12 h-12 rounded-xl bg-blue-500/20 text-cyan-300 flex items-center justify-center shrink-0 text-lg font-bold">
                  SK
                </div>
                <div class="space-y-1">
                  <div class="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">Dr. Sandeep Kale</div>
                  <div class="text-xs text-slate-300">Institutional Admissions & Coordination</div>
                  <a href="tel:${siteConfig.contact.phoneSandeep}" class="text-white font-mono font-bold text-base hover:text-cyan-300 transition-colors block">
                    ${siteConfig.contact.phoneSandeep}
                  </a>
                  <div class="text-[11px] text-cyan-400 font-mono">Operations & Executive Liaison</div>
                </div>
              </div>

              <!-- Official Address -->
              <div class="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div class="w-12 h-12 rounded-xl bg-white/5 text-amber-400 flex items-center justify-center shrink-0">
                  ${icons.mapPin}
                </div>
                <div>
                  <div class="text-xs font-mono uppercase tracking-wider text-slate-400">Headquarters Address</div>
                  <div class="text-white font-medium text-sm mt-1">
                    ${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}
                  </div>
                  <div class="text-slate-300 text-sm">
                    ${siteConfig.contact.address.city}, ${siteConfig.contact.address.state} - ${siteConfig.contact.address.pincode}
                  </div>
                  <div class="text-xs text-amber-400 font-mono mt-2">
                    ${siteConfig.tagline}
                  </div>
                </div>
              </div>

              <!-- WhatsApp Direct -->
              <div class="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between">
                <div class="text-xs text-slate-300">
                  <span class="font-bold text-emerald-400 block font-mono">Instant WhatsApp Chat</span>
                  <span>Connect with Dr. Sandeep Kale directly</span>
                </div>
                <a href="https://wa.me/919049473739?text=Hello!%20Our%20college%20is%20interested%20in%20arranging%20a%20training%20program." 
                   target="_blank" rel="noopener noreferrer"
                   class="apple-btn-gold text-xs py-2 px-3 shrink-0">
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

            </div>

          </div>

          <!-- Right Column: Institutional Contact / Booking Form -->
          <div class="lg:col-span-7">
            <div class="bento-card p-6 sm:p-10 bg-[#0C122C]/95 border border-white/10">
              <div class="mb-6">
                <span class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold block mb-1">
                  INSTITUTIONAL ENQUIRY FORM
                </span>
                <h3 class="apple-display text-2xl sm:text-3xl font-bold text-white">
                  Arrange a Training Session
                </h3>
                <p class="text-slate-400 text-sm mt-1">
                  Fill in your institutional details below to receive a customized curriculum proposal and session schedule.
                </p>
              </div>

              <form id="pageEnquiryForm" onsubmit="window.handlePageContactSubmit(event)" class="space-y-4">
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                      Contact Person Name <span class="text-amber-400">*</span>
                    </label>
                    <input type="text" name="name" required placeholder="e.g. Dr. Ramesh Patil" 
                           class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
                  </div>
                  <div>
                    <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                      Designation / Role <span class="text-amber-400">*</span>
                    </label>
                    <input type="text" name="designation" required placeholder="e.g. Principal / TPO / HOD" 
                           class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                    College / Institution Name <span class="text-amber-400">*</span>
                  </label>
                  <input type="text" name="institution" required placeholder="e.g. College of Engineering & Technology" 
                         class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                      Email Address <span class="text-amber-400">*</span>
                    </label>
                    <input type="email" name="email" required placeholder="tpo@college.edu.in" 
                           class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
                  </div>
                  <div>
                    <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                      Phone / Mobile Number <span class="text-amber-400">*</span>
                    </label>
                    <input type="tel" name="phone" required placeholder="+91 98765 43210" 
                           class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                      Institution Category <span class="text-amber-400">*</span>
                    </label>
                    <select name="institutionCategory" required 
                            class="w-full px-4 py-2.5 rounded-xl bg-[#0D1226] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all">
                      <option value="">Select Category...</option>
                      <option value="Engineering College">Engineering College</option>
                      <option value="MBA / Management Institute">MBA / Management Institute</option>
                      <option value="Pharmaceutical College">Pharmaceutical College</option>
                      <option value="Biotechnology / Biochemistry">Biotechnology / Biochemistry</option>
                      <option value="Other Technical / Polytechnic">Other Technical / Polytechnic</option>
                      <option value="Corporate Enterprise">Corporate Enterprise</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                      Training Program <span class="text-amber-400">*</span>
                    </label>
                    <select name="program" required 
                            class="w-full px-4 py-2.5 rounded-xl bg-[#0D1226] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all">
                      <option value="">Select Program...</option>
                      <option value="Soft Skills Training">Soft Skills Training</option>
                      <option value="Sales Training">Sales Training</option>
                      <option value="Marketing Training">Marketing Training</option>
                      <option value="Campus Placement & Interview Preparation">Campus Placement & Interview Preparation</option>
                      <option value="Industry Readiness Training">Industry Readiness Training</option>
                      <option value="Comprehensive Package (All Tracks)">Comprehensive Package (All Tracks)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                    Target Batch Size & Dates / Specific Objectives
                  </label>
                  <textarea name="message" rows="3" placeholder="Expected number of students, preferred workshop dates, or specific areas of improvement..." 
                            class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all resize-none"></textarea>
                </div>

                <div class="pt-2">
                  <button type="submit" id="pageSubmitBtn" class="apple-btn-gold w-full justify-center text-sm py-3.5 shadow-xl font-bold">
                    <span>Submit Training Request &rarr;</span>
                  </button>
                </div>

                <div id="pageFormSuccess" class="hidden p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm text-center">
                  Thank you! Your institutional request has been logged. Trainer Pravin and our team will contact you shortly.
                </div>

              </form>
            </div>
          </div>

        </div>

        <!-- Institutional FAQs Section -->
        <div class="pt-12 border-t border-white/10">
          <div class="text-center max-w-2xl mx-auto mb-12">
            <span class="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h3 class="apple-display text-2xl sm:text-4xl font-bold text-white">
              Institutional Training Queries
            </h3>
          </div>

          <div class="max-w-4xl mx-auto space-y-4">
            ${siteConfig.faqs.map(faq => `
              <div class="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                <h4 class="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                  <span class="text-amber-400 shrink-0 font-mono font-bold">Q:</span>
                  <span>${faq.q}</span>
                </h4>
                <p class="text-sm text-slate-300 leading-relaxed pl-7">
                  ${faq.a}
                </p>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    </div>
  `;
}
