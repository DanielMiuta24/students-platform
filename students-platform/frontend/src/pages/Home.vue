<template>
  <main class="home-page">

    <!-- ═══════════════════════ HERO ═══════════════════════ -->
    <section class="hero-section">
      <div class="hero-bg-orb hero-orb-1"></div>
      <div class="hero-bg-orb hero-orb-2"></div>
      <div class="container hero-container">

        <div class="hero-content">
          <div class="hero-badge">
            <span class="badge-dot"></span>
            Students Supporting Students — Worldwide
          </div>

          <h1 class="hero-headline">
            Your entire study&nbsp;abroad<br/>
            <span class="headline-gradient">journey, in one place.</span>
          </h1>

          <p class="hero-text">
            Discover universities and scholarships, connect with verified student
            guides, and get practical help for every step — visa, housing,
            jobs, and your first day of class.
          </p>

          <div class="hero-actions">
            <router-link to="/universities">
              <button class="btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                Search Universities
              </button>
            </router-link>
            <router-link to="/scholarships">
              <button class="btn-ghost">
                Find Scholarships
              </button>
            </router-link>
          </div>

          <!-- AI Search bar -->
          <div class="hero-ai-search" v-if="sessionStore.isAuthenticated">
            <div class="hero-ai-label">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              AI-powered answers from real students
            </div>
            <AISearch placeholder="e.g. How do I apply for a student visa in Germany?" />
          </div>

          <!-- Trust bar -->
          <div class="trust-bar">
            <div class="trust-item">
              <span class="trust-number">20K+</span>
              <span class="trust-label">Students worldwide</span>
            </div>
            <div class="trust-sep"></div>
            <div class="trust-item">
              <span class="trust-number">50+</span>
              <span class="trust-label">Verified agents</span>
            </div>
            <div class="trust-sep"></div>
            <div class="trust-item">
              <span class="trust-number">30+</span>
              <span class="trust-label">Partner companies</span>
            </div>
          </div>
        </div>

        <!-- Hero visual -->
        <div class="hero-visual">
          <div class="hero-card-wrap">
            <img
              src="../images/students-hero.png"
              alt="International students collaborating"
              class="hero-img"
              width="600"
              height="440"
              loading="eager"
            />
            <!-- Floating badge: Verified Agent -->
            <div class="float-badge float-badge-top">
              <div class="float-badge-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9,12 11,14 15,10"/></svg>
              </div>
              <div>
                <p class="float-badge-title">Verified Agent</p>
                <p class="float-badge-sub">Student Guide · Berlin</p>
              </div>
            </div>
            <!-- Floating badge: Scholarship matched -->
            <div class="float-badge float-badge-bottom">
              <div class="float-badge-icon float-badge-icon-green">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg>
              </div>
              <div>
                <p class="float-badge-title">Scholarship matched!</p>
                <p class="float-badge-sub">DAAD · €850/mo · Germany</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- ═══════════════ QUICK NAVIGATION CARDS ═══════════════ -->
    <section class="quick-section">
      <div class="container quick-grid">

        <router-link to="/universities" class="quick-card" data-animate>
          <div class="quick-icon-wrap qc-blue">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
          </div>
          <div class="quick-text">
            <h3>Universities</h3>
            <p>Search globally, filter by country and field</p>
          </div>
          <div class="quick-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </router-link>

        <router-link to="/scholarships" class="quick-card" data-animate>
          <div class="quick-icon-wrap qc-purple">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
          </div>
          <div class="quick-text">
            <h3>Scholarships</h3>
            <p>DAAD, Erasmus+, Chevening and 20+ more</p>
          </div>
          <div class="quick-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </router-link>

        <router-link to="/community" class="quick-card" data-animate>
          <div class="quick-icon-wrap qc-teal">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div class="quick-text">
            <h3>Community</h3>
            <p>Ask questions, get honest student advice</p>
          </div>
          <div class="quick-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </router-link>

        <router-link to="/jobs" class="quick-card" data-animate>
          <div class="quick-icon-wrap qc-orange">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          </div>
          <div class="quick-text">
            <h3>Student Jobs</h3>
            <p>Internships and working-student roles</p>
          </div>
          <div class="quick-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </router-link>

        <router-link to="/advisor" class="quick-card quick-card-ai" data-animate>
          <div class="quick-icon-wrap qc-ai">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </div>
          <div class="quick-text">
            <h3 class="quick-ai-label">AI Advisor <span class="quick-new-badge">New</span></h3>
            <p>Personalized guidance for your journey</p>
          </div>
          <div class="quick-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </router-link>

      </div>
    </section>

    <!-- ═══════════════ VERIFIED AGENTS ═══════════════ -->
    <section class="agents-section">
      <div class="container">
        <div class="section-label" data-animate>Our People</div>
        <h2 class="section-heading" data-animate>Connect with verified student guides</h2>
        <p class="section-sub" data-animate>
          Real students who've lived the journey. Each agent is verified, rated by the community, and ready to answer your questions.
        </p>

        <div class="agents-grid">

          <div class="agent-card" data-animate>
            <div class="agent-avatar agent-avatar-1">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>
            </div>
            <div class="agent-info">
              <div class="agent-name-row">
                <span class="agent-name">Amara K.</span>
                <span class="verified-badge">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9,12 11,14 15,10"/></svg>
                  Verified
                </span>
              </div>
              <p class="agent-university">TU Berlin · Computer Science</p>
              <p class="agent-tags">Germany · Visa · Housing</p>
            </div>
            <div class="agent-rating">
              <span class="rating-stars">★★★★★</span>
              <span class="rating-count">48 reviews</span>
            </div>
          </div>

          <div class="agent-card" data-animate>
            <div class="agent-avatar agent-avatar-2">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>
            </div>
            <div class="agent-info">
              <div class="agent-name-row">
                <span class="agent-name">Carlos M.</span>
                <span class="verified-badge">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9,12 11,14 15,10"/></svg>
                  Verified
                </span>
              </div>
              <p class="agent-university">KU Leuven · Business</p>
              <p class="agent-tags">Belgium · Scholarships · Jobs</p>
            </div>
            <div class="agent-rating">
              <span class="rating-stars">★★★★★</span>
              <span class="rating-count">61 reviews</span>
            </div>
          </div>

          <div class="agent-card" data-animate>
            <div class="agent-avatar agent-avatar-3">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>
            </div>
            <div class="agent-info">
              <div class="agent-name-row">
                <span class="agent-name">Priya S.</span>
                <span class="verified-badge">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9,12 11,14 15,10"/></svg>
                  Verified
                </span>
              </div>
              <p class="agent-university">University of Edinburgh · Law</p>
              <p class="agent-tags">UK · Visa · Student life</p>
            </div>
            <div class="agent-rating">
              <span class="rating-stars">★★★★★</span>
              <span class="rating-count">39 reviews</span>
            </div>
          </div>

          <div class="agent-card agent-card-cta" data-animate>
            <div class="agent-cta-content">
              <div class="agent-cta-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9,12 11,14 15,10"/></svg>
              </div>
              <p class="agent-cta-text">Want to become a verified agent?</p>
              <router-link to="/register" class="agent-cta-link">Apply now →</router-link>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ═══════════════ PARTNER COMPANIES ═══════════════ -->
    <section class="partners-section">
      <div class="container">
        <p class="partners-label">Trusted by students at companies including</p>
        <div class="partners-row">
          <div class="partner-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            <span>DAAD</span>
          </div>
          <div class="partner-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span>Erasmus+</span>
          </div>
          <div class="partner-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            <span>Chevening</span>
          </div>
          <div class="partner-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
            <span>Fulbright</span>
          </div>
          <div class="partner-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            <span>HEJUBA</span>
          </div>
          <div class="partner-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span>StudyEU</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════ AI AGENT MATCHER ═══════════════ -->
    <AgentMatcher />

    <!-- ═══════════════ FEATURES ═══════════════ -->
    <section class="features-section">
      <div class="container">
        <div class="section-label" data-animate>Everything you need</div>
        <h2 class="section-heading" data-animate>Six tools. One platform.</h2>
        <p class="section-sub" data-animate>Built by students who went through the same process. So you don't have to figure it out alone.</p>

        <div class="features-grid">

          <router-link to="/events" class="feat-card feat-blue" data-animate>
            <div class="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <h3>Events</h3>
            <p>Career fairs, open days, visa workshops, and networking events near you or online.</p>
            <span class="feat-link">Explore events →</span>
          </router-link>

          <router-link to="/jobs" class="feat-card feat-green" data-animate>
            <div class="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            </div>
            <h3>Job Board</h3>
            <p>Internships, working-student positions, and dual-study programs for international students.</p>
            <span class="feat-link">Find jobs →</span>
          </router-link>

          <router-link to="/housing" class="feat-card feat-orange" data-animate>
            <div class="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
            </div>
            <h3>Housing</h3>
            <p>Rooms, shared flats, and student apartments listed by students and landlords.</p>
            <span class="feat-link">Find housing →</span>
          </router-link>

          <router-link to="/visa" class="feat-card feat-purple" data-animate>
            <div class="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
            </div>
            <h3>Visa Guides</h3>
            <p>Step-by-step guides for Germany, UK, Switzerland, Canada, and more. Written by students who lived it.</p>
            <span class="feat-link">Read guides →</span>
          </router-link>

          <router-link to="/skills" class="feat-card feat-teal" data-animate>
            <div class="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>
            </div>
            <h3>Skills Profile</h3>
            <p>Build an ESCO-mapped skills and language profile to share with employers and universities.</p>
            <span class="feat-link">Build profile →</span>
          </router-link>

          <router-link to="/scholarships" class="feat-card feat-yellow" data-animate>
            <div class="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            </div>
            <h3>Global Scholarships</h3>
            <p>DAAD, Erasmus+, Chevening, Fulbright, and 20+ more global funding opportunities, all in one place.</p>
            <span class="feat-link">Find funding →</span>
          </router-link>

        </div>
      </div>
    </section>

    <!-- ═══════════════ HOW IT WORKS ═══════════════ -->
    <section class="how-section">
      <div class="container">
        <div class="section-label how-label" data-animate>How it works</div>
        <h2 class="section-heading" data-animate>Three steps to your future abroad.</h2>
        <p class="section-sub" data-animate>From first search to first day of class — we're with you every step.</p>

        <div class="how-grid">
          <div class="how-step" data-animate>
            <div class="how-num">01</div>
            <div class="how-icon-wrap how-icon-blue">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <h3>Discover</h3>
            <p>Search universities and scholarships across countries. Filter by nationality, language, field, and deadline. Replace forty tabs with one clear answer.</p>
          </div>

          <div class="how-connector" data-animate>
            <div class="how-connector-line"></div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>

          <div class="how-step" data-animate>
            <div class="how-num">02</div>
            <div class="how-icon-wrap how-icon-purple">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3>Connect</h3>
            <p>Chat with verified student agents already enrolled at your target university. Get honest, first-hand guidance before you even apply.</p>
          </div>

          <div class="how-connector" data-animate>
            <div class="how-connector-line"></div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>

          <div class="how-step" data-animate>
            <div class="how-num">03</div>
            <div class="how-icon-wrap how-icon-teal">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3,11 22,2 13,21 11,13"/></svg>
            </div>
            <h3>Navigate</h3>
            <p>Practical guides for every step: visa, blocked accounts, health insurance, housing, registration — written by students who lived it.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════ DARK CTA BAND ═══════════════ -->
    <section class="cta-section">
      <div class="cta-bg-orb"></div>
      <div class="container cta-container">
        <div class="cta-content" data-animate>
          <div class="section-label cta-label">Start today</div>
          <h2 class="cta-heading">Ready to start your journey?</h2>
          <p class="cta-sub">Join thousands of international students who found their university, scholarship, and community on ISCompass — for free.</p>
          <div class="cta-actions">
            <router-link to="/register">
              <button class="btn-cta-primary">Create free account</button>
            </router-link>
            <router-link to="/community">
              <button class="btn-cta-ghost">Browse community</button>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════ FAQ ═══════════════ -->
    <section class="faq-section">
      <div class="container faq-container">

        <div class="faq-intro" data-animate>
          <div class="section-label">FAQ</div>
          <h2>Frequently asked questions</h2>
          <p>Can't find what you're looking for? <router-link to="/community" class="faq-community-link">Ask our community →</router-link></p>
        </div>

        <div class="faq-card" data-animate>
          <el-collapse expand-icon-position="right">
            <el-collapse-item title="How can I find universities in a specific country?" name="1">
              <div>Use the University Search page to search by name or country. Results show the university's name and official website.</div>
            </el-collapse-item>
            <el-collapse-item title="What scholarships are available?" name="2">
              <div>The platform lists global scholarships including DAAD, Erasmus+, Chevening, Fulbright, and more. Filter by country, academic level, or keyword to find what fits your profile.</div>
            </el-collapse-item>
            <el-collapse-item title="How do visa guides work?" name="3">
              <div>Each visa guide is a step-by-step checklist with required documents and tips for each stage. Guides currently cover Germany, Switzerland, UK, Netherlands, and Canada.</div>
            </el-collapse-item>
            <el-collapse-item title="What is a Verified Agent?" name="4">
              <div>Verified Agents are students who have completed our verification process — they confirm their enrollment, university, and field. They earn a badge and can be contacted directly by other students seeking guidance.</div>
            </el-collapse-item>
            <el-collapse-item title="Can I find student jobs or internships?" name="5">
              <div>Yes. The Job Board lists working-student positions, internships, dual-study programs, and part-time roles. You can save listings and apply directly through the employer's link.</div>
            </el-collapse-item>
            <el-collapse-item title="How do I register?" name="6">
              <div>Click the Register button and create an account with your name, email, and password. It is free and takes less than a minute.</div>
            </el-collapse-item>
          </el-collapse>
        </div>

      </div>
    </section>

  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import AgentMatcher from '../components/AgentMatcher.vue';
import AISearch from '../components/AISearch.vue';
import { useSessionStore } from '../store/session';

const sessionStore = useSessionStore();

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
  );

  document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
});
</script>

<style scoped>
/* ── Base ── */
.home-page {
  background: #ffffff;
  overflow-x: hidden;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  width: 100%;
  box-sizing: border-box;
}

/* ── Scroll animations ── */
[data-animate] {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
[data-animate].is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* staggered children inside grids */
.quick-grid [data-animate]:nth-child(2) { transition-delay: 0.08s; }
.quick-grid [data-animate]:nth-child(3) { transition-delay: 0.16s; }
.quick-grid [data-animate]:nth-child(4) { transition-delay: 0.24s; }
.quick-grid [data-animate]:nth-child(5) { transition-delay: 0.32s; }
.features-grid [data-animate]:nth-child(2) { transition-delay: 0.07s; }
.features-grid [data-animate]:nth-child(3) { transition-delay: 0.14s; }
.features-grid [data-animate]:nth-child(4) { transition-delay: 0.21s; }
.features-grid [data-animate]:nth-child(5) { transition-delay: 0.28s; }
.features-grid [data-animate]:nth-child(6) { transition-delay: 0.35s; }
.agents-grid [data-animate]:nth-child(2) { transition-delay: 0.09s; }
.agents-grid [data-animate]:nth-child(3) { transition-delay: 0.18s; }
.agents-grid [data-animate]:nth-child(4) { transition-delay: 0.27s; }

/* ── Shared section labels ── */
.section-label {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #2563eb;
  background: #eff6ff;
  padding: 5px 14px;
  border-radius: 999px;
  margin-bottom: 16px;
}

.section-heading {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  font-size: 40px;
  font-weight: 800;
  color: #0f2a5f;
  line-height: 1.15;
  margin-bottom: 14px;
}

.section-sub {
  font-size: 17px;
  color: #64748b;
  line-height: 1.75;
  max-width: 580px;
  margin-bottom: 52px;
}

/* ── Buttons ── */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #ffffff;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 15px;
  font-weight: 700;
  padding: 14px 28px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(37, 99, 235, 0.35);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(37, 99, 235, 0.42);
}

.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: #1d4ed8;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 15px;
  font-weight: 600;
  padding: 14px 28px;
  border-radius: 12px;
  border: 2px solid #bfdbfe;
  cursor: pointer;
  transition: border-color 0.18s, background 0.18s;
}
.btn-ghost:hover {
  border-color: #2563eb;
  background: #eff6ff;
}

/* ── Hero ── */
.hero-section {
  position: relative;
  background: linear-gradient(145deg, #f0f7ff 0%, #e8f0fe 50%, #dbeafe 100%);
  padding: 96px 0 80px;
  overflow: hidden;
}

.hero-bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}
.hero-orb-1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 70%);
  top: -100px; right: -80px;
}
.hero-orb-2 {
  width: 350px; height: 350px;
  background: radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%);
  bottom: -60px; left: -60px;
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.8);
  border: 1px solid #bfdbfe;
  color: #1e40af;
  font-size: 13px;
  font-weight: 600;
  padding: 7px 16px;
  border-radius: 999px;
  margin-bottom: 24px;
  backdrop-filter: blur(8px);
}

.badge-dot {
  width: 8px; height: 8px;
  background: #22c55e;
  border-radius: 50%;
  box-shadow: 0 0 0 3px rgba(34,197,94,0.25);
  animation: pulse-dot 2s infinite;
}
@keyframes pulse-dot {
  0%, 100% { box-shadow: 0 0 0 3px rgba(34,197,94,0.25); }
  50% { box-shadow: 0 0 0 6px rgba(34,197,94,0.1); }
}

.hero-headline {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  font-size: 56px;
  font-weight: 800;
  color: #0f2a5f;
  line-height: 1.08;
  margin-bottom: 24px;
}

.headline-gradient {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-text {
  color: #475569;
  font-size: 17px;
  line-height: 1.8;
  max-width: 520px;
  margin-bottom: 36px;
}

.hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}
.hero-actions a { text-decoration: none; }

.hero-ai-search {
  margin-top: 24px;
  max-width: 560px;
}
.hero-ai-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: #7c3aed;
  margin-bottom: 8px;
  letter-spacing: 0.03em;
}

.trust-bar {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}
.trust-item { display: flex; flex-direction: column; }
.trust-number {
  font-size: 20px;
  font-weight: 800;
  color: #1d4ed8;
  line-height: 1;
}
.trust-label {
  font-size: 11px;
  font-weight: 600;
  color: #64748b;
  margin-top: 3px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.trust-sep {
  width: 1px; height: 32px;
  background: #cbd5e1;
}

/* Hero visual */
.hero-visual { position: relative; }

.hero-card-wrap {
  position: relative;
  background: rgba(255,255,255,0.7);
  border-radius: 28px;
  padding: 24px;
  box-shadow: 0 24px 56px rgba(15, 42, 95, 0.16), 0 0 0 1px rgba(37,99,235,0.08);
  backdrop-filter: blur(12px);
}

.hero-img {
  width: 100%;
  height: auto;
  border-radius: 18px;
  display: block;
  object-fit: cover;
}

/* Floating badges */
.float-badge {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #ffffff;
  border-radius: 14px;
  padding: 10px 16px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  border: 1px solid rgba(37,99,235,0.1);
  min-width: 190px;
}
.float-badge-top { top: -18px; right: 24px; }
.float-badge-bottom { bottom: -18px; left: 24px; }

.float-badge-icon {
  width: 32px; height: 32px;
  background: #eff6ff;
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.float-badge-icon-green { background: #dcfce7; }

.float-badge-title {
  font-size: 12px;
  font-weight: 700;
  color: #0f2a5f;
  margin: 0;
  line-height: 1.3;
}
.float-badge-sub {
  font-size: 11px;
  color: #64748b;
  margin: 0;
  line-height: 1.3;
}

/* ── Quick cards ── */
.quick-section {
  padding: 32px 0 72px;
  background: #ffffff;
  margin-top: -32px;
  position: relative;
  z-index: 2;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.quick-card {
  background: #ffffff;
  border-radius: 18px;
  padding: 22px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 4px 20px rgba(15, 42, 95, 0.08), 0 0 0 1px rgba(15,42,95,0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.quick-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(15, 42, 95, 0.14);
}

.quick-icon-wrap {
  width: 48px; height: 48px;
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.qc-blue   { background: #dbeafe; color: #2563eb; }
.qc-purple { background: #ede9fe; color: #7c3aed; }
.qc-teal   { background: #ccfbf1; color: #0d9488; }
.qc-orange { background: #ffedd5; color: #ea580c; }
.qc-ai     { background: linear-gradient(135deg, rgba(37,99,235,0.12) 0%, rgba(124,58,237,0.12) 100%); color: #2563eb; }

.quick-card-ai { border: 1.5px solid rgba(37,99,235,0.15); }
.quick-card-ai:hover { border-color: rgba(37,99,235,0.3); }

.quick-ai-label {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: flex;
  align-items: center;
  gap: 8px;
}
.quick-new-badge {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  -webkit-text-fill-color: white;
  color: white;
  padding: 2px 6px;
  border-radius: 50px;
}

.quick-text h3 {
  font-size: 15px;
  font-weight: 700;
  color: #0f2a5f;
  margin: 0 0 4px;
}
.quick-text p {
  font-size: 12px;
  color: #64748b;
  margin: 0;
  line-height: 1.4;
}

.quick-arrow {
  margin-left: auto;
  color: #93c5fd;
  flex-shrink: 0;
  transition: transform 0.2s, color 0.2s;
}
.quick-card:hover .quick-arrow {
  transform: translateX(3px);
  color: #2563eb;
}

/* ── Agents section ── */
.agents-section {
  background: #f8fbff;
  padding: 88px 0;
}

.agents-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.agent-card {
  background: #ffffff;
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 4px 16px rgba(15, 42, 95, 0.07);
  border: 1px solid #e5efff;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: transform 0.2s, box-shadow 0.2s;
}
.agent-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 28px rgba(15, 42, 95, 0.12);
}

.agent-avatar {
  width: 56px; height: 56px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.agent-avatar-1 { background: linear-gradient(135deg, #2563eb, #7c3aed); }
.agent-avatar-2 { background: linear-gradient(135deg, #0d9488, #2563eb); }
.agent-avatar-3 { background: linear-gradient(135deg, #ea580c, #dc2626); }

.agent-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.agent-name {
  font-size: 15px;
  font-weight: 700;
  color: #0f2a5f;
}
.verified-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 700;
  color: #2563eb;
  background: #eff6ff;
  padding: 2px 8px;
  border-radius: 999px;
}
.agent-university {
  font-size: 13px;
  color: #475569;
  margin: 0;
  font-weight: 500;
}
.agent-tags {
  font-size: 12px;
  color: #94a3b8;
  margin: 0;
}
.agent-rating {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: auto;
}
.rating-stars {
  font-size: 13px;
  color: #f59e0b;
  letter-spacing: 0.05em;
}
.rating-count {
  font-size: 11px;
  color: #94a3b8;
}

.agent-card-cta {
  background: linear-gradient(135deg, #1e40af 0%, #2563eb 100%);
  border: none;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.agent-cta-content { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.agent-cta-icon {
  width: 48px; height: 48px;
  background: rgba(255,255,255,0.15);
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  color: #ffffff;
}
.agent-cta-text {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255,255,255,0.9);
  margin: 0;
  line-height: 1.4;
}
.agent-cta-link {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  border-bottom: 2px solid rgba(255,255,255,0.4);
  padding-bottom: 2px;
  transition: border-color 0.2s;
}
.agent-cta-link:hover { border-color: #ffffff; }

/* ── Partners ── */
.partners-section {
  background: #ffffff;
  padding: 48px 0;
  border-top: 1px solid #f1f5f9;
  border-bottom: 1px solid #f1f5f9;
}
.partners-label {
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #94a3b8;
  margin-bottom: 24px;
}
.partners-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 48px;
  flex-wrap: wrap;
}
.partner-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #94a3b8;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.03em;
  transition: color 0.2s;
}
.partner-logo:hover { color: #2563eb; }

/* ── Features ── */
.features-section {
  background: #ffffff;
  padding: 96px 0 104px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.feat-card {
  border-radius: 20px;
  padding: 28px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-decoration: none;
  color: inherit;
  border: 1px solid transparent;
  position: relative;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.feat-card::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.2s;
}
.feat-card:hover { transform: translateY(-4px); }
.feat-card:hover::before { opacity: 1; }

.feat-blue   { background: #eff6ff; border-color: #dbeafe; }
.feat-blue:hover { box-shadow: 0 12px 32px rgba(37,99,235,0.14); }
.feat-green  { background: #f0fdf4; border-color: #dcfce7; }
.feat-green:hover { box-shadow: 0 12px 32px rgba(22,163,74,0.12); }
.feat-orange { background: #fff7ed; border-color: #fed7aa; }
.feat-orange:hover { box-shadow: 0 12px 32px rgba(234,88,12,0.12); }
.feat-purple { background: #faf5ff; border-color: #e9d5ff; }
.feat-purple:hover { box-shadow: 0 12px 32px rgba(124,58,237,0.12); }
.feat-teal   { background: #f0fdfa; border-color: #ccfbf1; }
.feat-teal:hover { box-shadow: 0 12px 32px rgba(13,148,136,0.12); }
.feat-yellow { background: #fefce8; border-color: #fef08a; }
.feat-yellow:hover { box-shadow: 0 12px 32px rgba(161,98,7,0.1); }

.feat-icon {
  width: 44px; height: 44px;
  border-radius: 12px;
  background: rgba(255,255,255,0.8);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 4px;
}
.feat-blue .feat-icon   { color: #2563eb; }
.feat-green .feat-icon  { color: #16a34a; }
.feat-orange .feat-icon { color: #ea580c; }
.feat-purple .feat-icon { color: #7c3aed; }
.feat-teal .feat-icon   { color: #0d9488; }
.feat-yellow .feat-icon { color: #a16207; }

.feat-card h3 {
  font-size: 16px;
  font-weight: 700;
  color: #0f2a5f;
  margin: 0;
}
.feat-card p {
  font-size: 13.5px;
  color: #64748b;
  line-height: 1.65;
  margin: 0;
  flex: 1;
}
.feat-link {
  font-size: 13px;
  font-weight: 600;
  margin-top: 4px;
}
.feat-blue .feat-link   { color: #2563eb; }
.feat-green .feat-link  { color: #16a34a; }
.feat-orange .feat-link { color: #ea580c; }
.feat-purple .feat-link { color: #7c3aed; }
.feat-teal .feat-link   { color: #0d9488; }
.feat-yellow .feat-link { color: #a16207; }

/* ── How it works ── */
.how-section {
  background: #f8fbff;
  padding: 96px 0;
}
.how-label { background: #f0fdf4; color: #16a34a; }

.how-grid {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
}

.how-step {
  background: #ffffff;
  border-radius: 24px;
  padding: 40px 32px;
  flex: 1;
  max-width: 300px;
  box-shadow: 0 8px 24px rgba(15, 42, 95, 0.08);
  border: 1px solid #e5efff;
  text-align: center;
}
.how-num {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.15em;
  color: #93c5fd;
  margin-bottom: 16px;
  text-transform: uppercase;
}
.how-icon-wrap {
  width: 56px; height: 56px;
  border-radius: 16px;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 20px;
}
.how-icon-blue   { background: #dbeafe; color: #2563eb; }
.how-icon-purple { background: #ede9fe; color: #7c3aed; }
.how-icon-teal   { background: #ccfbf1; color: #0d9488; }
.how-step h3 {
  font-size: 20px;
  font-weight: 800;
  color: #0f2a5f;
  margin-bottom: 12px;
}
.how-step p {
  font-size: 14px;
  color: #64748b;
  line-height: 1.72;
  margin: 0;
}

.how-connector {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 6px;
  padding: 0 16px;
  flex-shrink: 0;
  margin-top: -24px;
}
.how-connector-line {
  width: 2px;
  height: 24px;
  background: linear-gradient(to bottom, #bfdbfe, transparent);
}

/* ── Dark CTA ── */
.cta-section {
  background: linear-gradient(135deg, #0f2a5f 0%, #1e3a8a 50%, #1d4ed8 100%);
  padding: 96px 0;
  position: relative;
  overflow: hidden;
}
.cta-bg-orb {
  position: absolute;
  width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%);
  top: -200px; right: -150px;
  border-radius: 50%;
  pointer-events: none;
}
.cta-container { position: relative; z-index: 1; }
.cta-content { max-width: 640px; }
.cta-label { background: rgba(255,255,255,0.12); color: rgba(255,255,255,0.9); }
.cta-heading {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  font-size: 44px;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.12;
  margin-bottom: 16px;
}
.cta-sub {
  font-size: 17px;
  color: rgba(255,255,255,0.75);
  line-height: 1.75;
  margin-bottom: 36px;
  max-width: 520px;
}
.cta-actions { display: flex; gap: 14px; flex-wrap: wrap; }
.cta-actions a { text-decoration: none; }

.btn-cta-primary {
  background: #ffffff;
  color: #1d4ed8;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 15px;
  font-weight: 700;
  padding: 14px 28px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
  transition: transform 0.18s, box-shadow 0.18s;
}
.btn-cta-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.25); }

.btn-cta-ghost {
  background: transparent;
  color: rgba(255,255,255,0.9);
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 15px;
  font-weight: 600;
  padding: 14px 28px;
  border-radius: 12px;
  border: 2px solid rgba(255,255,255,0.3);
  cursor: pointer;
  transition: border-color 0.18s, background 0.18s;
}
.btn-cta-ghost:hover { border-color: rgba(255,255,255,0.7); background: rgba(255,255,255,0.08); }

/* ── FAQ ── */
.faq-section {
  background: #ffffff;
  padding: 96px 0;
}
.faq-container {
  display: grid;
  grid-template-columns: 0.65fr 1.35fr;
  gap: 56px;
  align-items: start;
}
.faq-intro .section-label { margin-bottom: 20px; }
.faq-intro h2 {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  font-size: 36px;
  font-weight: 800;
  color: #0f2a5f;
  line-height: 1.2;
  margin-bottom: 16px;
}
.faq-intro p { font-size: 15px; color: #64748b; }
.faq-community-link {
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
}
.faq-community-link:hover { text-decoration: underline; }

.faq-card {
  background: #f8fbff;
  border-radius: 20px;
  padding: 8px;
  border: 1px solid #e5efff;
}

:deep(.el-collapse) { border: none; display: flex; flex-direction: column; gap: 4px; }
:deep(.el-collapse-item) { border: 1px solid transparent; border-radius: 14px; overflow: hidden; transition: all 0.2s; }
:deep(.el-collapse-item:hover) { border-color: #bfdbfe; background: #ffffff; }
:deep(.el-collapse-item__header) {
  font-family: 'Inter', system-ui, sans-serif;
  font-weight: 600;
  color: #0f2a5f;
  font-size: 15px;
  padding: 18px 20px;
  background: transparent;
  border: none;
}
:deep(.el-collapse-item.is-active) { background: #ffffff; border-color: #bfdbfe; }
:deep(.el-collapse-item.is-active .el-collapse-item__header) { color: #2563eb; }
:deep(.el-collapse-item__wrap) { border: none; background: #ffffff; }
:deep(.el-collapse-item__content) { color: #64748b; line-height: 1.72; padding: 4px 20px 20px; font-size: 14.5px; }

/* ── Responsive ── */
@media (max-width: 1024px) {
  .agents-grid { grid-template-columns: repeat(2, 1fr); }
  .features-grid { grid-template-columns: repeat(2, 1fr); }
  .section-heading { font-size: 34px; }
}

@media (max-width: 900px) {
  .hero-container { grid-template-columns: 1fr; gap: 48px; }
  .hero-visual { order: -1; }
  .hero-headline { font-size: 42px; }
  .quick-grid { grid-template-columns: repeat(2, 1fr); }
  .faq-container { grid-template-columns: 1fr; gap: 32px; }
  .how-grid { flex-direction: column; align-items: stretch; gap: 16px; }
  .how-connector { flex-direction: row; padding: 0; margin-top: 0; justify-content: center; }
  .how-connector-line { width: 24px; height: 2px; background: linear-gradient(to right, #bfdbfe, transparent); }
  .how-step { max-width: 100%; }
  .cta-heading { font-size: 36px; }
}

@media (max-width: 640px) {
  .hero-headline { font-size: 34px; }
  .hero-text { font-size: 15px; }
  .hero-actions { flex-direction: column; }
  .hero-actions .btn-primary,
  .hero-actions .btn-ghost { width: 100%; justify-content: center; }
  .quick-grid { grid-template-columns: 1fr; }
  .agents-grid { grid-template-columns: 1fr; }
  .features-grid { grid-template-columns: 1fr; }
  .partners-row { gap: 28px; }
  .float-badge { display: none; }
  .section-heading { font-size: 28px; }
  .cta-heading { font-size: 28px; }
  .cta-actions { flex-direction: column; }
  .faq-intro h2 { font-size: 26px; }
}

@media (max-width: 375px) {
  .hero-headline { font-size: 28px; }
  .hero-section { padding: 56px 0 48px; }
}
</style>
