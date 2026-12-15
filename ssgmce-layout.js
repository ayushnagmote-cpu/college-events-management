(function (global) {
  function renderHeader(activeKey) {
    const el = document.getElementById('ssgmce-shared-header');
    if (!el) return;

    const navItems = [
      { key: 'home', label: 'Home', href: 'index.html' },
      { key: 'about', label: 'About', href: 'about.html' },
      { key: 'academics', label: 'Academics', href: 'about.html#departments' },
      { key: 'admissions', label: 'Admissions', href: 'admissions.html' },
      { key: 'research', label: 'Research & Innovation', href: 'research.html' },
      { key: 'facilities', label: 'Facilities', href: 'facilities.html' },
      { key: 'placements', label: 'Placements', href: 'placements.html' },
      { key: 'activities', label: 'Activities', href: 'activities.html' },
      { key: 'student', label: 'My Passes', href: 'student-portal.html' },
      { key: 'organizer', label: 'Organizer Hub', href: 'organizer.html' },
      { key: 'verify', label: 'Verify Cert', href: 'verify.html' }
    ];

    el.innerHTML = `
      <header class="sticky top-0 z-50">
        <div class="ssgmce-header-shell border-b border-white/15">
          <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2">
            <div class="hidden lg:flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/15 text-[11px]">
              <div class="flex items-center gap-1.5">
                <a href="admissions.html#fees" class="ssgmce-quick-pill px-2.5 py-0.5 rounded-full font-medium">FRA Fee Structure</a>
                <a href="about.html#vision" class="ssgmce-quick-pill px-2.5 py-0.5 rounded-full font-medium">Best Practices</a>
                <a href="https://blogssgmce.in/" target="_blank" rel="noopener" class="ssgmce-quick-pill px-2.5 py-0.5 rounded-full font-medium">SSGMCE Blog</a>
                <a href="about.html#contact" class="ssgmce-quick-pill px-2.5 py-0.5 rounded-full font-medium">Grievance Form</a>
              </div>
              <div class="flex items-center gap-1.5">
                <a href="report.html" class="ssgmce-quick-pill px-2.5 py-0.5 rounded-full font-medium">Institute Brochure</a>
                <a href="index.html#upcoming-events-anchor" class="ssgmce-quick-pill px-2.5 py-0.5 rounded-full font-medium">Academic Calendar</a>
                <a href="https://alumni.ssgmce.ac.in/" target="_blank" rel="noopener" class="ssgmce-quick-pill px-2.5 py-0.5 rounded-full font-medium">Alumni Registration</a>
                <a href="student-portal.html" class="ssgmce-quick-pill px-2.5 py-0.5 rounded-full font-medium">ERP / Student Portal</a>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <a href="index.html" class="flex items-center gap-3 min-w-0">
                <img src="/assets/ssgmce-original-logo.svg" alt="SSGMCE Original Logo" class="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-white/95 p-1 shadow">
                <div class="min-w-0">
                  <div class="text-[11px] font-semibold text-orange-200/95 tracking-wide">Shri Gajanan Shikshan Sanstha's</div>
                  <div class="text-sm sm:text-base font-extrabold font-display text-white tracking-tight leading-snug">
                    Shri Sant Gajanan Maharaj College of Engineering, Shegaon
                  </div>
                  <div class="text-[11px] text-blue-100/90">An Autonomous Institution | NAAC "A+" Accredited | Estd. 1983</div>
                </div>
              </a>

              <div class="flex items-center gap-2 shrink-0">
                <div class="px-2 py-1 rounded-xl bg-white/95 border border-amber-300/60 flex items-center shadow-sm">
                  <img src="/assets/naac-aplus.png" alt='NAAC "A+" Accredited' class="h-8 w-auto object-contain">
                </div>
                <a href="https://www.ssgmce.ac.in/" target="_blank" rel="noopener" class="ssgmce-quick-pill px-2.5 py-1 rounded-full text-[11px] font-semibold">ssgmce.ac.in ↗</a>
              </div>
            </div>
          </div>
        </div>

        <div class="ssgmce-navbar">
          <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2">
            <a href="index.html" class="flex items-center gap-2 shrink-0">
              <img src="/assets/ssgmce-original-logo.svg" alt="SSGMCE" class="w-8 h-8 rounded-lg">
              <span class="text-sm font-extrabold font-display text-[#143154]">SSGMCE</span>
            </a>

            <nav class="hidden xl:flex items-center gap-1 text-xs font-semibold">
              ${navItems.map(item => {
                const isAct = item.key === activeKey;
                return `<a href="${item.href}" class="px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${isAct ? 'bg-blue-50 text-[#1d4ed8] border-b-2 border-[#ea580c] font-bold' : 'text-[#143154] hover:text-[#ea580c] hover:bg-slate-50'}">${item.label}</a>`;
              }).join('')}
            </nav>

            <button onclick="document.getElementById('sharedMobileNav').classList.toggle('hidden')" class="xl:hidden p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200">
              <i class="fa-solid fa-bars text-base"></i>
            </button>
          </div>

          <div id="sharedMobileNav" class="hidden xl:hidden px-4 pb-3 pt-2 border-t border-slate-200 bg-white grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
            ${navItems.map(item => `<a href="${item.href}" class="px-3 py-2 rounded font-semibold ${item.key === activeKey ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-700 hover:bg-slate-50'}">${item.label}</a>`).join('')}
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    const el = document.getElementById('ssgmce-shared-footer');
    if (!el) return;
    el.innerHTML = `
      <footer class="ssgmce-footer border-t border-white/10 mt-14">
        <div class="bg-[#0a1d34] py-3 border-b border-white/10 text-center text-xs font-extrabold tracking-widest text-amber-300 uppercase">
          SHRI SANT GAJANAN MAHARAJ COLLEGE OF ENGINEERING, SHEGAON
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          <div class="space-y-3">
            <img src="/assets/ssgmce-footer-logo.png" alt="SSGMCE Official Footer Logo" class="h-12 w-auto object-contain">
            <h4 class="font-bold text-[#fb923c] uppercase tracking-wider">ABOUT SSGMCE</h4>
            <div class="text-white font-bold">Engineering education with institutional depth</div>
            <span class="inline-block px-2 py-0.5 rounded bg-white/10 text-amber-300 font-bold text-[10px]">SINCE 1983</span>
            <p class="text-slate-300 leading-relaxed">Shri Sant Gajanan Maharaj College of Engineering, Shegaon, Buldhana, Maharashtra is a premier engineering institution affiliated to Sant Gadge Baba Amravati University and approved by AICTE.</p>
          </div>

          <div class="space-y-2.5">
            <h4 class="font-bold text-[#fb923c] uppercase tracking-wider">Quick Links</h4>
            <ul class="space-y-1.5 text-slate-200">
              <li><a href="about.html" class="hover:text-amber-300">About Us</a></li>
              <li><a href="admissions.html" class="hover:text-amber-300">Admissions</a></li>
              <li><a href="about.html#departments" class="hover:text-amber-300">Departments</a></li>
              <li><a href="placements.html" class="hover:text-amber-300">Placements</a></li>
              <li><a href="research.html" class="hover:text-amber-300">Research &amp; Innovation</a></li>
              <li><a href="facilities.html" class="hover:text-amber-300">Facilities</a></li>
            </ul>
          </div>

          <div class="space-y-2.5">
            <h4 class="font-bold text-[#fb923c] uppercase tracking-wider">Campus &amp; Events</h4>
            <ul class="space-y-1.5 text-slate-200">
              <li><a href="activities.html" class="hover:text-amber-300">Activities &amp; Photo Gallery</a></li>
              <li><a href="index.html" class="hover:text-amber-300">Home &amp; Event Portal</a></li>
              <li><a href="student-portal.html" class="hover:text-amber-300">Student Passes</a></li>
              <li><a href="organizer.html" class="hover:text-amber-300">Organizer Hub</a></li>
              <li><a href="verify.html" class="hover:text-amber-300">Verify Certificate</a></li>
              <li><a href="report.html" class="hover:text-amber-300">Project Report</a></li>
            </ul>
          </div>

          <div class="space-y-2.5">
            <h4 class="font-bold text-[#fb923c] uppercase tracking-wider">Contact Info</h4>
            <ul class="space-y-2 text-slate-200">
              <li class="flex items-start gap-2"><i class="fa-solid fa-location-dot text-[#fb923c] mt-0.5"></i><span>Shegaon - 444203, Dist. Buldhana, Maharashtra, India</span></li>
              <li class="flex items-center gap-2"><i class="fa-solid fa-phone text-[#fb923c]"></i><span>+91-8669638081/82</span></li>
              <li class="flex items-center gap-2"><i class="fa-solid fa-envelope text-[#fb923c]"></i><span>principal@ssgmce.ac.in</span></li>
              <li class="flex items-center gap-2"><i class="fa-solid fa-globe text-[#fb923c]"></i><a href="https://www.ssgmce.ac.in/" target="_blank" rel="noopener" class="underline hover:text-amber-300">https://www.ssgmce.ac.in</a></li>
            </ul>
          </div>
        </div>
        <div class="bg-[#071527] border-t border-white/10 py-4 px-4 text-center text-[11px] text-slate-400 space-y-1">
          <div>&copy; 2026 SSGMCE Shegaon, Buldhana, Maharashtra. All Rights Reserved.</div>
          <div>Developed by the Students of CSE Department, SSGMCE Shegaon, Buldhana, Maharashtra.</div>
        </div>
      </footer>
      <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})" title="Back to top"
              class="no-print fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#143154] hover:bg-[#ea580c] text-white shadow-xl border border-white/20 flex items-center justify-center transition-colors">
        <i class="fa-solid fa-arrow-up"></i>
      </button>
    `;
  }

  global.SSGMCE_LAYOUT = {
    init(activeKey) {
      renderHeader(activeKey);
      renderFooter();
    }
  };
})(window);
