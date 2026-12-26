import { siteConfig } from '../config.js';

export function renderCTA() {
  const telPravin = siteConfig.contact.phonePravin.replace(/[^+\d]/g, '');
  const telSandeep = siteConfig.contact.phoneSandeep.replace(/[^+\d]/g, '');

  return `
    <section class="py-16 sm:py-24 relative z-10 bg-white" id="cta">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="apple-tile-dark p-8 sm:p-14 lg:p-16 text-center rounded-[2rem] text-white">
          <div class="max-w-3xl mx-auto space-y-5">
            
            <div class="text-xs font-semibold text-[#F3D27A] uppercase tracking-widest">
              Partner With AI
            </div>

            <h2 class="apple-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Ready to transform <br class="hidden sm:inline" />
              <span class="gold-gradient-text-light">your next graduating batch?</span>
            </h2>

            <p class="text-[#D2D2D7] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Practical soft skills, sales &amp; marketing mastery, interview confidence, and day-one workplace readiness.
            </p>

            <div class="pt-4 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onclick="window.openEnquiryModal('Invite Us to Your Institution')" 
                      class="apple-btn-gold text-sm py-3 px-6 whitespace-nowrap">
                <span>Invite Us</span>
              </button>
              <button type="button" onclick="window.openEnquiryModal('Book a Training Session')" 
                      class="bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-full font-medium text-sm py-3 px-6 transition-colors cursor-pointer whitespace-nowrap">
                <span>Book Training</span>
              </button>
              <button type="button" onclick="window.openEnquiryModal('Enquire About Corporate Training')" 
                      class="executive-btn-light text-sm py-3 px-6 whitespace-nowrap">
                <span>Corporate Training</span>
              </button>
              <button type="button" onclick="window.openEnquiryModal('Contact for Campus Placement Training')" 
                      class="executive-btn-light text-sm py-3 px-6 whitespace-nowrap">
                <span>Campus Placement</span>
              </button>
            </div>

            <div class="pt-4 text-xs text-[#A1A1A6] flex flex-wrap items-center justify-center gap-3">
              <a href="tel:${telPravin}" class="hover:text-white transition-colors">
                Pravin Sir: <span class="text-white font-medium">${siteConfig.contact.phonePravin}</span>
              </a>
              <span>&bull;</span>
              <a href="tel:${telSandeep}" class="hover:text-white transition-colors">
                Dr. Sandeep Kale: <span class="text-white font-medium">${siteConfig.contact.phoneSandeep}</span>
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
  const telPravin = siteConfig.contact.phonePravin.replace(/[^+\d]/g, '');
  const telSandeep = siteConfig.contact.phoneSandeep.replace(/[^+\d]/g, '');

  return `
    <footer class="bg-[#F5F5F7] border-t border-black/[0.08] text-[#6E6E73] relative z-10 pt-14 pb-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-black/[0.08]">
          
          <div class="lg:col-span-2 space-y-3">
            <a href="#home" data-nav="home" class="flex items-center gap-2.5 no-underline w-fit">
              <div class="w-9 h-9 rounded-xl bg-[#111214] border border-amber-500/45 flex items-center justify-center">
                <span class="font-serif-editorial font-bold text-sm text-[#F3D27A]">AI</span>
              </div>
              <span class="font-serif-editorial font-semibold text-lg text-[#111214]">
                ${siteConfig.companyName}
              </span>
            </a>

            <p class="text-xs leading-relaxed max-w-sm text-[#6E6E73]">
              ${siteConfig.companyLegalName}. ${siteConfig.tagline}.
            </p>

            ${siteConfig.brandStory?.footnote ? `
              <p class="text-xs text-[#424245] italic leading-relaxed max-w-sm border-l-2 border-[#B8860B]/50 pl-3">
                ${siteConfig.brandStory.footnote}
              </p>
            ` : ''}
          </div>

          <div class="space-y-2.5">
            <h4 class="font-semibold text-xs text-[#1D1D1F]">Programs</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="#programs" class="hover:text-[#1D1D1F] transition-colors">Soft Skills Training</a></li>
              <li><a href="#programs" class="hover:text-[#1D1D1F] transition-colors">Sales Training</a></li>
              <li><a href="#programs" class="hover:text-[#1D1D1F] transition-colors">Marketing Training</a></li>
              <li><a href="#programs" class="hover:text-[#1D1D1F] transition-colors">Campus Placement Prep</a></li>
              <li><a href="#readiness" class="hover:text-[#1D1D1F] transition-colors">Industry Readiness</a></li>
            </ul>
          </div>

          <div class="space-y-2.5">
            <h4 class="font-semibold text-xs text-[#1D1D1F]">Institutions</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="#institutions" class="hover:text-[#1D1D1F] transition-colors">Engineering Colleges</a></li>
              <li><a href="#institutions" class="hover:text-[#1D1D1F] transition-colors">MBA &amp; Management</a></li>
              <li><a href="#institutions" class="hover:text-[#1D1D1F] transition-colors">Pharmaceutical Colleges</a></li>
              <li><a href="#institutions" class="hover:text-[#1D1D1F] transition-colors">Biotech &amp; Biochemistry</a></li>
              <li><a href="#institutions" class="hover:text-[#1D1D1F] transition-colors">Polytechnic &amp; Technical</a></li>
            </ul>
          </div>

          <div class="space-y-2.5">
            <h4 class="font-semibold text-xs text-[#1D1D1F]">Contact</h4>
            <div class="text-xs space-y-2">
              <div>
                ${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2},<br />
                ${siteConfig.contact.address.city}, ${siteConfig.contact.address.state}
              </div>
              <div>
                Pravin Sir: <a href="tel:${telPravin}" class="text-[#8A6010] font-medium hover:underline">${siteConfig.contact.phonePravin}</a>
              </div>
              <div>
                Dr. Sandeep Kale: <a href="tel:${telSandeep}" class="text-[#8A6010] font-medium hover:underline">${siteConfig.contact.phoneSandeep}</a>
              </div>
            </div>
          </div>

        </div>

        <div class="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#86868B] gap-3">
          <p>Copyright &copy; ${currentYear} ${siteConfig.companyName}. All rights reserved.</p>
          <a href="#home" class="text-[#424245] hover:text-[#1D1D1F] transition-colors">Back to top &uarr;</a>
        </div>

      </div>
    </footer>
  `;
}
