import { siteConfig } from '../config.js';
import { icons } from '../icons.js';

export function renderEnquiryModal() {
  return `
    <div id="enquiryModal" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300">
      <div class="relative w-full max-w-xl glass-panel-static p-6 sm:p-8 bg-[#0D1226] border border-amber-500/30 shadow-2xl rounded-2xl max-h-[92vh] overflow-y-auto">
        
        <!-- Close Button -->
        <button onclick="window.closeEnquiryModal()" class="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors" aria-label="Close modal">
          ${icons.x}
        </button>

        <div class="mb-6">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
            <span>Institutional & Corporate Training Booking</span>
          </div>
          <h3 class="text-2xl font-bold text-white tracking-tight" id="modalTitle">
            Connect With Our Training Team
          </h3>
          <p class="text-xs text-slate-300 mt-1" id="modalSubtitle">
            Arrange on-campus training, corporate workshops, or campus recruitment prep. Led by Trainer Pravin (26 Years Industrial Experience).
          </p>
        </div>

        <!-- Form -->
        <form id="modalEnquiryForm" onsubmit="window.handleModalSubmit(event)" class="space-y-4">
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Contact Person Name <span class="text-amber-400">*</span>
              </label>
              <input type="text" name="name" required placeholder="e.g. Dr. Rajesh Sharma" 
                     class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
            </div>
            <div>
              <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Designation / Role <span class="text-amber-400">*</span>
              </label>
              <input type="text" name="designation" required placeholder="e.g. TPO / Principal / HOD / HR Head" 
                     class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
              College / Institution / Organization Name <span class="text-amber-400">*</span>
            </label>
            <input type="text" name="institution" required placeholder="e.g. Government College of Engineering / Institute of Management" 
                   class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Official Email Address <span class="text-amber-400">*</span>
              </label>
              <input type="email" name="email" required placeholder="tpo@college.edu.in" 
                     class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
            </div>
            <div>
              <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Phone / WhatsApp <span class="text-amber-400">*</span>
              </label>
              <input type="tel" name="phone" required placeholder="+91 98765 43210" 
                     class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Institution Type <span class="text-amber-400">*</span>
              </label>
              <select name="institutionType" required 
                      class="w-full px-4 py-2.5 rounded-xl bg-[#0D1226] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all">
                <option value="">Select Category...</option>
                <option value="Engineering College">Engineering College</option>
                <option value="MBA / Management Institute">MBA / Management Institute</option>
                <option value="Pharmaceutical College">Pharmaceutical College</option>
                <option value="Biotechnology / Biochemistry">Biotechnology / Biochemistry</option>
                <option value="Technical / Polytechnic">Other Technical / Polytechnic</option>
                <option value="Corporate Enterprise">Corporate Enterprise</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Interested Program <span class="text-amber-400">*</span>
              </label>
              <select name="program" id="modalProgramSelect" required 
                      class="w-full px-4 py-2.5 rounded-xl bg-[#0D1226] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all">
                <option value="">Select a Program...</option>
                <option value="Soft Skills Training">Soft Skills Training</option>
                <option value="Sales Training">Sales Training</option>
                <option value="Marketing Training">Marketing Training</option>
                <option value="Campus Placement & Interview Preparation">Campus Placement & Interview Preparation</option>
                <option value="Industry Readiness Training">Industry Readiness Training</option>
                <option value="Comprehensive Institutional Package">Comprehensive Institutional Package (All Modules)</option>
                <option value="Customized Training Requirement">Customized Training Requirement</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Estimated Batch Size
              </label>
              <select name="batchSize" 
                      class="w-full px-4 py-2.5 rounded-xl bg-[#0D1226] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all">
                <option value="30 - 60 Students">30 - 60 Students (Classroom)</option>
                <option value="60 - 120 Students">60 - 120 Students (Batch)</option>
                <option value="120 - 300 Students">120 - 300 Students (Department)</option>
                <option value="300+ Students">300+ Students (Entire Year)</option>
                <option value="Corporate Executive Cohort">Corporate Executive Cohort</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Preferred Timeline / Mode
              </label>
              <input type="text" name="preferredTimeline" placeholder="e.g. Next Month / On-Campus / Weekend" 
                     class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
              Specific Requirements or Objectives
            </label>
            <textarea name="message" rows="2" placeholder="Tell us about your college's upcoming placement drive, specific training dates, or focus areas..." 
                      class="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all resize-none"></textarea>
          </div>

          <div class="pt-2">
            <button type="submit" id="modalSubmitBtn" class="apple-btn-gold w-full justify-center text-sm py-3.5 shadow-xl shadow-amber-500/20 font-bold">
              <span>Submit Institutional Training Enquiry</span>
              ${icons.send}
            </button>
          </div>

          <!-- Direct Hotline -->
          <div class="text-[11px] text-slate-400 text-center font-mono">
            Direct Coordination: Trainer Pravin (<a href="tel:${siteConfig.contact.phonePravin}" class="text-amber-300 underline">${siteConfig.contact.phonePravin}</a>) &bull; Dr. Sandeep Kale (<a href="tel:${siteConfig.contact.phoneSandeep}" class="text-amber-300 underline">${siteConfig.contact.phoneSandeep}</a>)
          </div>

        </form>

        <!-- Success Feedback View (Initially hidden) -->
        <div id="modalSuccessView" class="hidden text-center py-6 space-y-4">
          <div class="w-16 h-16 mx-auto rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
            ${icons.checkCircle}
          </div>
          <h4 class="text-2xl font-bold text-white tracking-tight">
            Enquiry Received Successfully!
          </h4>
          <p class="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
            Thank you for reaching out. Trainer Pravin and our institutional relations team will contact you directly within 24 hours to coordinate dates, curriculum customization, and workshop logistics.
          </p>
          <div class="pt-4">
            <button onclick="window.closeEnquiryModal()" class="apple-btn-gold text-xs py-2.5 px-6">
              <span>Close Window</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  `;
}
