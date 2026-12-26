import { siteConfig } from '../config.js';
import { getIcon } from '../icons.js';

export function renderContactPage() {
  const telPravin = siteConfig.contact.phonePravin.replace(/[^+\d]/g, '');
  const telSandeep = siteConfig.contact.phoneSandeep.replace(/[^+\d]/g, '');
  const waSandeep = siteConfig.contact.whatsapp.replace(/[^0-9]/g, '');

  const inputClass = 'w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/[0.1] text-[#1D1D1F] placeholder-[#86868B] text-sm focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15 transition-all';
  const selectClass = 'w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/[0.1] text-[#1D1D1F] text-sm focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15 transition-all';
  const labelClass = 'block text-xs font-semibold text-[#1D1D1F] mb-1.5';

  return `
    <div class="pt-28 pb-24 relative z-10 bg-white" id="contactPage">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="section-eyebrow mb-3">Contact &amp; Booking</div>
          <h1 class="apple-display text-4xl sm:text-6xl font-bold text-[#111214] tracking-tight">
            Connect with our <br />
            <span class="font-serif-editorial italic font-semibold apple-blue-gradient">training desk.</span>
          </h1>
          <p class="mt-5 text-base sm:text-xl text-[#6E6E73] leading-relaxed">
            Schedule an on-campus placement drive, corporate workshop, or customized training program.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-16">
          
          <!-- Left Direct Contacts Bento Column (5 col) -->
          <div class="lg:col-span-5 grid grid-cols-1 gap-4">
            
            <div class="apple-tile p-6 flex items-start gap-4">
              <div class="w-12 h-12 rounded-2xl bg-[#1D1D1F] text-white flex items-center justify-center shrink-0 font-bold">
                P
              </div>
              <div class="space-y-0.5">
                <div class="text-xs font-semibold text-[#8A6010]">Senior Corporate Trainer &amp; Mentor</div>
                <div class="text-base font-serif-editorial font-bold text-[#111214]">Pravin Sir</div>
                <a href="tel:${telPravin}" class="text-[#8A6010] font-semibold text-base hover:underline block pt-0.5">
                  ${siteConfig.contact.phonePravin}
                </a>
                <div class="text-xs text-[#6E6E73]">Dr. Pravin Kale &bull; 26 Years Industrial Experience</div>
              </div>
            </div>

            <div class="apple-tile p-6 flex items-start gap-4">
              <div class="w-12 h-12 rounded-2xl bg-[#9A6F1C] text-white flex items-center justify-center shrink-0 font-bold text-sm">
                SK
              </div>
              <div class="space-y-0.5">
                <div class="text-xs font-semibold text-[#6E6E73]">Admissions &amp; Coordination</div>
                <div class="text-base font-bold text-[#111214]">Dr. Sandeep Kale</div>
                <a href="tel:${telSandeep}" class="text-[#8A6010] font-semibold text-base hover:underline block pt-0.5">
                  ${siteConfig.contact.phoneSandeep}
                </a>
                <div class="text-xs text-[#6E6E73]">Operations &amp; Executive Liaison</div>
              </div>
            </div>

            <a href="${siteConfig.contact.address.mapUrl}" target="_blank" rel="noopener noreferrer"
               class="apple-tile p-6 flex items-start gap-4">
              <div class="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] text-[#1D1D1F] flex items-center justify-center shrink-0 shadow-sm">
                ${getIcon('mapPin', 'w-5 h-5')}
              </div>
              <div class="space-y-0.5">
                <div class="text-xs font-semibold text-[#6E6E73]">Headquarters</div>
                <div class="text-sm font-semibold text-[#1D1D1F]">
                  ${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}
                </div>
                <div class="text-sm text-[#6E6E73]">
                  ${siteConfig.contact.address.city}, ${siteConfig.contact.address.state} - ${siteConfig.contact.address.pincode}
                </div>
                <div class="text-xs font-medium text-[#0066CC] pt-1">View on Maps &rsaquo;</div>
              </div>
            </a>

            <div class="apple-tile-dark p-6 text-white flex items-center justify-between gap-4">
              <div>
                <div class="text-xs font-medium text-[#A1A1A6]">Instant Response</div>
                <div class="text-sm font-semibold text-white mt-0.5">Chat on WhatsApp</div>
              </div>
              <a href="https://wa.me/${waSandeep}?text=Hello!%20Our%20college%20is%20interested%20in%20arranging%20a%20training%20program." 
                 target="_blank" rel="noopener noreferrer"
                 class="apple-btn-primary text-xs py-2.5 px-4 shrink-0 whitespace-nowrap">
                <span>Open Chat</span>
              </a>
            </div>

          </div>

          <!-- Right Form Bento Tile (7 col) -->
          <div class="lg:col-span-7 apple-tile p-7 sm:p-10">
            <div class="mb-6">
              <div class="text-xs font-semibold text-[#0066CC] mb-1">Institutional Enquiry</div>
              <h2 class="apple-display text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
                Arrange a training session.
              </h2>
              <p class="text-sm text-[#6E6E73] mt-1">
                Submit your requirements to receive a tailored curriculum proposal and scheduling options.
              </p>
            </div>

            <form id="pageEnquiryForm" onsubmit="window.handlePageContactSubmit(event)" class="space-y-4">
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="pageName" class="${labelClass}">Contact Person Name <span class="text-[#0071E3]">*</span></label>
                  <input id="pageName" type="text" name="name" required placeholder="e.g. Dr. Ramesh Patil" class="${inputClass}" />
                </div>
                <div>
                  <label for="pageDesignation" class="${labelClass}">Designation / Role <span class="text-[#0071E3]">*</span></label>
                  <input id="pageDesignation" type="text" name="designation" required placeholder="e.g. Principal / TPO / HOD" class="${inputClass}" />
                </div>
              </div>

              <div>
                <label for="pageInstitution" class="${labelClass}">College / Institution Name <span class="text-[#0071E3]">*</span></label>
                <input id="pageInstitution" type="text" name="institution" required placeholder="e.g. College of Engineering & Technology" class="${inputClass}" />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="pageEmail" class="${labelClass}">Email Address <span class="text-[#0071E3]">*</span></label>
                  <input id="pageEmail" type="email" name="email" required placeholder="tpo@college.edu.in" class="${inputClass}" />
                </div>
                <div>
                  <label for="pagePhone" class="${labelClass}">Phone / Mobile <span class="text-[#0071E3]">*</span></label>
                  <input id="pagePhone" type="tel" name="phone" required placeholder="+91 98765 43210" class="${inputClass}" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="pageInstitutionCategory" class="${labelClass}">Institution Category <span class="text-[#0071E3]">*</span></label>
                  <select id="pageInstitutionCategory" name="institutionCategory" required class="${selectClass}">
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
                  <label for="pageProgram" class="${labelClass}">Training Program <span class="text-[#0071E3]">*</span></label>
                  <select id="pageProgram" name="program" required class="${selectClass}">
                    <option value="">Select Program...</option>
                    <option value="Soft Skills & Executive Communication">Soft Skills &amp; Executive Communication</option>
                    <option value="Commercial Sales & Negotiation">Commercial Sales &amp; Negotiation</option>
                    <option value="Strategic Marketing & Brand Management">Strategic Marketing &amp; Brand Management</option>
                    <option value="Campus Placement & Interview Readiness">Campus Placement &amp; Interview Readiness</option>
                    <option value="Industry Readiness & Corporate Transition">Industry Readiness &amp; Corporate Transition</option>
                    <option value="Comprehensive Institutional Package">Comprehensive Institutional Package</option>
                  </select>
                </div>
              </div>

              <div>
                <label for="pageMessage" class="${labelClass}">Batch Size, Dates &amp; Objectives</label>
                <textarea id="pageMessage" name="message" rows="3" placeholder="Expected student count, preferred dates, or focus areas..." class="${inputClass} resize-none"></textarea>
              </div>

              <div class="pt-2">
                <button type="submit" id="pageSubmitBtn" class="apple-btn-primary w-full justify-center text-sm py-3 font-semibold">
                  <span>Submit Training Request</span>
                  ${getIcon('arrowRight', 'w-4 h-4')}
                </button>
              </div>

              <div id="pageFormSuccess" class="hidden p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm text-center space-y-3">
                <p>Thank you! Your enquiry is ready. Send it via WhatsApp for the fastest response.</p>
                <a id="pageWhatsAppBtn" href="#" target="_blank" rel="noopener noreferrer" class="apple-btn-primary text-xs py-2 px-5 inline-flex">
                  ${getIcon('whatsapp', 'w-4 h-4')}
                  <span>Send via WhatsApp</span>
                </a>
              </div>

            </form>
          </div>

        </div>

        <!-- FAQ Bento Grid -->
        <div class="pt-12 border-t border-black/[0.06]">
          <div class="text-center max-w-2xl mx-auto mb-10">
            <div class="section-eyebrow mb-2">FAQ</div>
            <h3 class="apple-display text-2xl sm:text-4xl font-bold text-[#1D1D1F]">
              Frequently asked questions.
            </h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${siteConfig.faqs.map((faq, idx) => `
              <div class="${idx === siteConfig.faqs.length - 1 && siteConfig.faqs.length % 2 === 1 ? 'md:col-span-2' : ''} apple-tile p-6 sm:p-7">
                <h4 class="text-base font-bold text-[#1D1D1F] mb-2">${faq.q}</h4>
                <p class="text-sm text-[#6E6E73] leading-relaxed">${faq.a}</p>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    </div>
  `;
}
