<template>
  <section class="agent-matcher" data-animate>
    <div class="matcher-inner">
      <div class="matcher-header">
        <div class="matcher-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          AI-Powered
        </div>
        <h2 class="matcher-title">Your Personal Agent Matches</h2>
        <p class="matcher-subtitle">
          Our AI finds verified students who've walked your exact path, so you get advice from someone who's been there.
        </p>
      </div>

      <!-- Loading state -->
      <div class="matcher-loading" v-if="loading">
        <div class="loading-card" v-for="i in 3" :key="i">
          <div class="skeleton skeleton-avatar"></div>
          <div class="skeleton-lines">
            <div class="skeleton skeleton-line-wide"></div>
            <div class="skeleton skeleton-line-narrow"></div>
            <div class="skeleton skeleton-line-mid"></div>
          </div>
        </div>
      </div>

      <!-- No profile warning -->
      <div class="matcher-empty" v-else-if="profileIncomplete">
        <div class="empty-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
        <p class="empty-title">Complete your profile to unlock matches</p>
        <p class="empty-sub">Add your home country, field of study, and destination to get AI-matched with the right agents.</p>
        <router-link to="/profile/edit" class="empty-cta">Complete Profile</router-link>
      </div>

      <!-- Error state -->
      <div class="matcher-empty" v-else-if="error">
        <p class="empty-title">Could not load matches</p>
        <p class="empty-sub">{{ error }}</p>
        <button class="empty-cta" @click="loadMatches">Try again</button>
      </div>

      <!-- Results -->
      <div class="matcher-results" v-else-if="matches.length > 0">
        <div
          class="match-card"
          v-for="(match, i) in matches"
          :key="match.agent.id"
          :style="{ animationDelay: `${i * 0.1}s` }"
        >
          <div class="match-top">
            <div class="match-avatar-wrap">
              <img
                v-if="match.agent.avatar"
                :src="match.agent.avatar"
                :alt="match.agent.name"
                class="match-avatar"
              />
              <div v-else class="match-avatar-fallback" :style="{ background: avatarGradient(i) }">
                {{ match.agent.name.charAt(0).toUpperCase() }}
              </div>
              <span class="verified-badge" title="Verified Student">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </span>
            </div>
            <div class="match-info">
              <p class="match-name">{{ match.agent.name }}</p>
              <p class="match-username">@{{ match.agent.username }}</p>
              <div class="match-tags">
                <span class="match-tag" v-if="match.agent.fieldOfStudy">{{ match.agent.fieldOfStudy }}</span>
                <span class="match-tag match-tag-dest" v-if="match.agent.destinationCountry">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {{ match.agent.destinationCountry }}
                </span>
              </div>
            </div>
            <div class="match-score-wrap">
              <svg class="score-ring" viewBox="0 0 36 36" width="48" height="48">
                <circle class="ring-bg" cx="18" cy="18" r="15.9" fill="none" stroke="#f1f5f9" stroke-width="3"/>
                <circle
                  class="ring-fill"
                  cx="18" cy="18" r="15.9"
                  fill="none"
                  stroke="url(#scoreGrad)"
                  stroke-width="3"
                  stroke-linecap="round"
                  :stroke-dasharray="`${match.score} 100`"
                  stroke-dashoffset="25"
                />
                <defs>
                  <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#2563eb"/>
                    <stop offset="100%" stop-color="#7c3aed"/>
                  </linearGradient>
                </defs>
              </svg>
              <span class="score-text">{{ match.score }}%</span>
            </div>
          </div>

          <p class="match-reason">{{ match.reason }}</p>

          <div class="match-footer">
            <router-link :to="`/profile/${match.agent.username}`" class="match-btn match-btn-primary">
              View Profile
            </router-link>
          </div>
        </div>
      </div>

      <!-- No matches -->
      <div class="matcher-empty" v-else>
        <p class="empty-title">No verified agents yet</p>
        <p class="empty-sub">Be among the first verified agents on ISCompass. Help future students with your experience.</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { api } from '../services/api';
import { useSessionStore } from '../store/session';

interface AgentProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  country: string;
  fieldOfStudy: string;
  destinationCountry: string;
  bio: string;
  isVerified: boolean;
  followerCount: number;
}

interface MatchResult {
  agent: AgentProfile;
  score: number;
  reason: string;
}

const sessionStore = useSessionStore();
const matches = ref<MatchResult[]>([]);
const loading = ref(false);
const error = ref('');
const profileIncomplete = ref(false);

const gradients = [
  'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
  'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
  'linear-gradient(135deg, #7c3aed 0%, #db2777 100%)',
];

function avatarGradient(i: number) {
  return gradients[i % gradients.length];
}

async function loadMatches() {
  if (!sessionStore.user) return;

  loading.value = true;
  error.value = '';
  profileIncomplete.value = false;

  try {
    const { data } = await api.get('ai/match-agents');
    matches.value = data.matches;
  } catch (err: unknown) {
    const axiosMsg = (err as any)?.response?.data?.message;
    const msg = axiosMsg || (err instanceof Error ? err.message : '') || 'Failed to load matches';
    if (msg.includes('complete your profile') || msg.includes('400')) {
      profileIncomplete.value = true;
    } else {
      error.value = msg;
    }
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  if (sessionStore.user) {
    loadMatches();
  }
});
</script>

<style scoped>
.agent-matcher {
  padding: 96px 1.5rem;
  background: #fafbff;
  font-family: 'Inter', system-ui, sans-serif;
}

.matcher-inner {
  max-width: 1100px;
  margin: 0 auto;
}

.matcher-header {
  text-align: center;
  margin-bottom: 56px;
}

.matcher-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(124,58,237,0.08) 100%);
  border: 1px solid rgba(37,99,235,0.2);
  color: #2563eb;
  font-size: 12px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 50px;
  margin-bottom: 16px;
  letter-spacing: 0.03em;
}

.matcher-title {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.03em;
  margin: 0 0 14px;
  line-height: 1.15;
}

.matcher-subtitle {
  font-size: 17px;
  color: #64748b;
  line-height: 1.65;
  max-width: 540px;
  margin: 0 auto;
}

/* Results grid */
.matcher-results {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

/* Loading skeletons */
.matcher-loading {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}
.loading-card {
  background: #fff;
  border-radius: 20px;
  padding: 24px;
  display: flex;
  gap: 14px;
  border: 1px solid #f1f5f9;
}
.skeleton { background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%); background-size: 200% 100%; animation: shimmer 1.4s infinite; border-radius: 8px; }
.skeleton-avatar { width: 56px; height: 56px; border-radius: 14px; flex-shrink: 0; }
.skeleton-lines { flex: 1; display: flex; flex-direction: column; gap: 8px; padding-top: 6px; }
.skeleton-line-wide { height: 14px; width: 80%; }
.skeleton-line-narrow { height: 12px; width: 50%; }
.skeleton-line-mid { height: 12px; width: 65%; }
@keyframes shimmer { to { background-position: -200% 0; } }

/* Match card */
.match-card {
  background: #fff;
  border-radius: 20px;
  padding: 24px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
  transition: transform 0.2s, box-shadow 0.2s;
  animation: fadeInUp 0.4s ease both;
}
.match-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(37,99,235,0.1);
  border-color: rgba(37,99,235,0.15);
}
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

.match-top {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 14px;
}

.match-avatar-wrap { position: relative; flex-shrink: 0; }
.match-avatar, .match-avatar-fallback {
  width: 52px; height: 52px;
  border-radius: 14px;
  object-fit: cover;
}
.match-avatar-fallback {
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  font-size: 20px;
  font-weight: 700;
}
.verified-badge {
  position: absolute;
  bottom: -4px; right: -4px;
  width: 18px; height: 18px;
  background: #2563eb;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  border: 2px solid #fff;
}

.match-info { flex: 1; min-width: 0; }
.match-name { font-size: 15px; font-weight: 700; color: #0f172a; margin: 0 0 2px; }
.match-username { font-size: 12px; color: #94a3b8; margin: 0 0 8px; }

.match-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.match-tag {
  font-size: 11px;
  font-weight: 600;
  background: #eff6ff;
  color: #2563eb;
  border-radius: 6px;
  padding: 3px 8px;
}
.match-tag-dest {
  background: #f0fdf4;
  color: #16a34a;
  display: flex; align-items: center; gap: 4px;
}

/* Score ring */
.match-score-wrap { position: relative; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.score-ring { overflow: visible; }
.ring-fill { transition: stroke-dasharray 0.6s ease; }
.score-text {
  position: absolute;
  font-size: 11px;
  font-weight: 800;
  color: #2563eb;
  letter-spacing: -0.02em;
}

.match-reason {
  font-size: 13.5px;
  color: #475569;
  line-height: 1.65;
  margin: 0 0 18px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 10px;
  border-left: 3px solid #2563eb;
}

.match-footer { display: flex; gap: 10px; }
.match-btn {
  padding: 9px 18px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.18s;
  font-family: 'Inter', system-ui, sans-serif;
}
.match-btn-primary {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: #fff;
  flex: 1;
  text-align: center;
  border: none;
}
.match-btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }

/* Empty / error */
.matcher-empty {
  text-align: center;
  padding: 48px 24px;
}
.empty-icon {
  width: 56px; height: 56px;
  background: #eff6ff;
  border-radius: 16px;
  display: flex; align-items: center; justify-content: center;
  color: #2563eb;
  margin: 0 auto 16px;
}
.empty-title { font-size: 18px; font-weight: 700; color: #0f172a; margin: 0 0 8px; }
.empty-sub { font-size: 14px; color: #64748b; margin: 0 0 20px; }
.empty-cta {
  display: inline-block;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: #fff;
  padding: 10px 24px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  border: none;
  cursor: pointer;
  font-family: 'Inter', system-ui, sans-serif;
}
</style>
