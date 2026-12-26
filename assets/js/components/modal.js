import { siteConfig } from '../config.js';
import { icons, getIcon } from '../icons.js';

export function renderEnquiryModal() {
  const telPravin = siteConfig.contact.phonePravin.replace(/[^+\d]/g, '');
  const telSandeep = siteConfig.contact.phoneSandeep.replace(/[^+\d]/g, '');

  const inputClass = 'w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-black/[0.06] text-[#1D1D1F] placeholder-[#86868B] text-sm focus:outline-none focus:bg-white focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15 transition-all';
  const selectClass = 'w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-black/[0.06] text-[#1D1D1F] text-sm focus:outline-none focus:bg-white focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15 transition-all';
  const labelClass = 'block text-xs font-semibold text-[#1D1D1F] mb-1.5';

  return `
    <div id="enquiryModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/40 backdrop-blur-md transition-opacity duration-300">
      <div class="relative w-full max-w-xl glass-panel-static p-6 sm:p-8 bg-white rounded-[28px] max-h-[92vh] overflow-y-auto">
        
        <button type="button" onclick="window.closeEnquiryModal()" class="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#E8E8ED] flex items-center justify-center transition-colors" aria-label="Close modal">
          ${getIcon('x', 'w-4 h-4')}
        </button>

        <div class="mb-6 pr-10">
          <div class="text-xs font-semibold text-[#0066CC] mb-1">
            Institutional &amp; Corporate Training
          </div>
          <h3 class="apple-display text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight" id="modalTitle">
            Connect With Our Training Team
          </h3>
          <p class="text-xs text-[#6E6E73] mt-1" id="modalSubtitle">
            Submit your institutional details to coordinate a tailored training proposal or campus engagement.
          </p>
        </div>

        <form id="modalEnquiryForm" onsubmit="window.handleModalSubmit(event)" class="space-y-4">
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="modalName" class="${labelClass}">
                Contact Person Name <span class="text-[#0071E3]">*</span>
              </label>
              <input id="modalName" type="text" name="name" required placeholder="e.g. Dr. Rajesh Sharma" class="${inputClass}" />
            </div>
            <div>
              <label for="modalDesignation" class="${labelClass}">
                Designation / Role <span class="text-[#0071E3]">*</span>
              </label>
              <input id="modalDesignation" type="text" name="designation" required placeholder="e.g. TPO / Principal / HOD" class="${inputClass}" />
            </div>
          </div>

          <div>
            <label for="modalInstitution" class="${labelClass}">
              College / Institution / Organization <span class="text-[#0071E3]">*</span>
            </label>
            <input id="modalInstitution" type="text" name="institution" required placeholder="e.g. Government College of Engineering" class="${inputClass}" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="modalEmail" class="${labelClass}">
                Official Email <span class="text-[#0071E3]">*</span>
              </label>
              <input id="modalEmail" type="email" name="email" required placeholder="tpo@college.edu.in" class="${inputClass}" />
            </div>
            <div>
              <label for="modalPhone" class="${labelClass}">
                Phone / WhatsApp <span class="text-[#0071E3]">*</span>
              </label>
              <input id="modalPhone" type="tel" name="phone" required placeholder="+91 98765 43210" class="${inputClass}" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="modalInstitutionType" class="${labelClass}">
                Institution Type <span class="text-[#0071E3]">*</span>
              </label>
              <select id="modalInstitutionType" name="institutionType" required class="${selectClass}">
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
              <label for="modalProgramSelect" class="${labelClass}">
                Interested Program <span class="text-[#0071E3]">*</span>
              </label>
              <select name="program" id="modalProgramSelect" required class="${selectClass}">
                <option value="">Select a Program...</option>
                <option value="Soft Skills & Executive Communication">Soft Skills &amp; Executive Communication</option>
                <option value="Commercial Sales & Negotiation">Commercial Sales &amp; Negotiation</option>
                <option value="Strategic Marketing & Brand Management">Strategic Marketing &amp; Brand Management</option>
                <option value="Campus Placement & Interview Readiness">Campus Placement &amp; Interview Readiness</option>
                <option value="Industry Readiness & Corporate Transition">Industry Readiness &amp; Corporate Transition</option>
                <option value="Comprehensive Institutional Package">Comprehensive Institutional Package</option>
                <option value="Customized Training Requirement">Customized Training Requirement</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="modalBatchSize" class="${labelClass}">Estimated Batch Size</label>
              <select id="modalBatchSize" name="batchSize" class="${selectClass}">
                <option value="30 - 60 Students">30 - 60 Students</option>
                <option value="60 - 120 Students">60 - 120 Students</option>
                <option value="120 - 300 Students">120 - 300 Students</option>
                <option value="300+ Students">300+ Students</option>
                <option value="Corporate Executive Cohort">Corporate Cohort</option>
              </select>
            </div>
            <div>
              <label for="modalTimeline" class="${labelClass}">Preferred Timeline</label>
              <input id="modalTimeline" type="text" name="preferredTimeline" placeholder="e.g. Next Month / On-Campus" class="${inputClass}" />
            </div>
          </div>

          <div>
            <label for="modalMessage" class="${labelClass}">Specific Objectives</label>
            <textarea id="modalMessage" name="message" rows="2" placeholder="Upcoming placement drive, dates, or focus areas..." class="${inputClass} resize-none"></textarea>
          </div>

          <div class="pt-2">
            <button type="submit" id="modalSubmitBtn" class="apple-btn-primary w-full justify-center text-sm py-3 font-semibold">
              <span>Submit Training Enquiry</span>
              ${getIcon('send', 'w-4 h-4')}
            </button>
          </div>

          <div class="text-[11px] text-[#6E6E73] text-center">
            Pravin Sir (<a href="tel:${telPravin}" class="text-[#8A6010] font-medium hover:underline">${siteConfig.contact.phonePravin}</a>) &bull;
            Dr. Sandeep Kale (<a href="tel:${telSandeep}" class="text-[#8A6010] font-medium hover:underline">${siteConfig.contact.phoneSandeep}</a>)
          </div>

        </form>

        <div id="modalSuccessView" class="hidden text-center py-8 space-y-4">
          <div class="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            ${getIcon('checkCircle', 'w-8 h-8')}
          </div>
          <h4 class="apple-display text-2xl font-bold text-[#1D1D1F] tracking-tight">
            Enquiry Ready to Send
          </h4>
          <p class="text-sm text-[#6E6E73] max-w-sm mx-auto leading-relaxed">
            Click below to send your details directly to Pravin Sir on WhatsApp for the fastest response.
          </p>
          <div class="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a id="modalWhatsAppBtn" href="#" target="_blank" rel="noopener noreferrer" class="apple-btn-primary text-xs py-2.5 px-6">
              ${getIcon('whatsapp', 'w-4 h-4')}
              <span>Send via WhatsApp</span>
            </a>
            <button type="button" onclick="window.closeEnquiryModal()" class="apple-btn-secondary text-xs py-2.5 px-6">
              <span>Close</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  `;
}
