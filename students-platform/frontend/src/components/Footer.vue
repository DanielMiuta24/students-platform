<template>
  <el-footer class="site-footer" style="height: auto; padding: 0;">
    <div class="footer-inner">

      <!-- Top grid -->
      <div class="footer-grid">

        <!-- Brand column -->
        <div class="footer-brand">
          <a href="/" class="footer-logo-link">
            <span class="footer-logo-text">ISCompass</span>
          </a>
          <p class="footer-tagline">
            Your guide to studying abroad — universities, scholarships, visa, housing, and a community of students who've lived it.
          </p>
          <div class="footer-socials">
            <a href="https://www.tiktok.com/@petra_tales" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="TikTok">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.19 8.19 0 0 0 4.79 1.53V6.77a4.85 4.85 0 0 1-1.02-.08z"/></svg>
            </a>
            <a href="https://github.com/DanielMiuta24/students-platform" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="GitHub">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
            </a>
            <a href="https://iscompass.de" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Website">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </a>
          </div>
        </div>

        <!-- Platform links -->
        <div class="footer-col">
          <h4 class="footer-col-heading">Platform</h4>
          <ul class="footer-links">
            <li><router-link to="/universities">Universities</router-link></li>
            <li><router-link to="/scholarships">Scholarships</router-link></li>
            <li><router-link to="/community">Community</router-link></li>
            <li><router-link to="/events">Events</router-link></li>
            <li><router-link to="/jobs">Job Board</router-link></li>
          </ul>
        </div>

        <!-- Resources links -->
        <div class="footer-col">
          <h4 class="footer-col-heading">Resources</h4>
          <ul class="footer-links">
            <li><router-link to="/visa">Visa Guides</router-link></li>
            <li><router-link to="/housing">Housing</router-link></li>
            <li><router-link to="/skills">Skills Profile</router-link></li>
            <li><router-link to="/videos">Videos</router-link></li>
            <li><router-link to="/support">Report a Problem</router-link></li>
          </ul>
        </div>

      </div>

      <!-- Bottom bar -->
      <div class="footer-bottom">
        <p class="footer-copy">
          © {{ new Date().getFullYear() }} International Student Compass. All rights reserved.
        </p>
        <p class="footer-made">
          Built by students, for students. 🌍
        </p>
      </div>

    </div>
  </el-footer>
</template>

<style scoped>
.site-footer {
  background: #0c1f4a !important;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  display: block;
  width: 100%;
  height: auto !important;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 72px 1.5rem 32px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 48px;
  margin-bottom: 56px;
}

/* Brand */
.footer-logo-link { display: inline-block; margin-bottom: 16px; text-decoration: none; }
.footer-logo-text {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
}

.footer-tagline {
  font-size: 13.5px;
  color: rgba(255,255,255,0.55);
  line-height: 1.72;
  margin: 0 0 20px;
  max-width: 280px;
}

.footer-socials {
  display: flex;
  gap: 10px;
}
.social-link {
  width: 34px; height: 34px;
  background: rgba(255,255,255,0.08);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: rgba(255,255,255,0.6);
  text-decoration: none;
  transition: background 0.18s, color 0.18s;
}
.social-link:hover {
  background: rgba(255,255,255,0.15);
  color: #ffffff;
}

/* Columns */
.footer-col-heading {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.4);
  margin-bottom: 20px;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.footer-links a {
  font-size: 14px;
  color: rgba(255,255,255,0.65);
  text-decoration: none;
  transition: color 0.18s;
}
.footer-links a:hover { color: #ffffff; }

/* Badges */
.footer-badges {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.footer-badge {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px;
  padding: 10px 12px;
}
.footer-badge-icon {
  width: 30px; height: 30px;
  background: rgba(37,99,235,0.25);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: #60a5fa;
  flex-shrink: 0;
}
.footer-badge-icon-green {
  background: rgba(22,163,74,0.2);
  color: #4ade80;
}
.footer-badge-title {
  font-size: 12px;
  font-weight: 700;
  color: rgba(255,255,255,0.85);
  margin: 0;
  line-height: 1.3;
}
.footer-badge-sub {
  font-size: 11px;
  color: rgba(255,255,255,0.4);
  margin: 0;
  line-height: 1.3;
}

/* Bottom bar */
.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.08);
  padding-top: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.footer-copy {
  font-size: 13px;
  color: rgba(255,255,255,0.35);
  margin: 0;
}
.footer-made {
  font-size: 13px;
  color: rgba(255,255,255,0.35);
  margin: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 36px; }
  .footer-brand { grid-column: 1 / -1; }
  .footer-tagline { max-width: 100%; }
}
@media (max-width: 640px) {
  .footer-grid { grid-template-columns: 1fr; gap: 28px; }
  .footer-inner { padding: 56px 1rem 28px; }
  .footer-bottom { flex-direction: column; align-items: flex-start; }
}
</style>
