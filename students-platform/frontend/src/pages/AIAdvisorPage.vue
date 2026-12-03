<template>
  <div class="advisor-page">

    <!-- Sidebar -->
    <aside class="advisor-sidebar">
      <div class="sidebar-brand">
        <div class="brand-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
        </div>
        <span>AI Advisor</span>
      </div>

      <button class="new-chat-btn" @click="startFresh">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        New conversation
      </button>

      <div class="sidebar-section-label">Topics</div>
      <nav class="topic-nav">
        <button
          v-for="topic in topics"
          :key="topic.id"
          class="topic-btn"
          :class="{ active: activeTopic === topic.id }"
          @click="startTopic(topic)"
        >
          <span class="topic-icon">{{ topic.icon }}</span>
          <span>{{ topic.label }}</span>
        </button>
      </nav>

      <div class="sidebar-divider"></div>

      <div class="sidebar-profile" v-if="sessionStore.user">
        <div class="profile-avatar">{{ sessionStore.user.name?.charAt(0).toUpperCase() }}</div>
        <div class="profile-info">
          <p class="profile-name">{{ sessionStore.user.name }}</p>
          <p class="profile-sub">
            {{ sessionStore.user.fieldOfStudy || 'Field not set' }}
          </p>
        </div>
      </div>

      <router-link to="/edit-profile" class="sidebar-edit-profile">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
        </svg>
        Edit profile for better answers
      </router-link>
    </aside>

    <!-- Main chat area -->
    <div class="advisor-main">

      <!-- Welcome screen -->
      <div class="welcome-screen" v-if="messages.length === 0 && !isLoading">
        <div class="welcome-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
        </div>
        <h1 class="welcome-title">Your Study Abroad Advisor</h1>
        <p class="welcome-sub">
          Personalized guidance powered by AI and grounded in real student experiences.
          <span v-if="sessionStore.user?.destinationCountry">
            I see you're headed to <strong>{{ sessionStore.user.destinationCountry }}</strong> — let's make it happen.
          </span>
        </p>

        <div class="starter-grid">
          <button
            v-for="starter in starters"
            :key="starter.text"
            class="starter-card"
            @click="sendMessage(starter.text)"
          >
            <span class="starter-emoji">{{ starter.emoji }}</span>
            <span class="starter-text">{{ starter.text }}</span>
          </button>
        </div>
      </div>

      <!-- Messages -->
      <div class="messages-area" ref="messagesEl" v-if="messages.length > 0 || isLoading">
        <div
          v-for="(msg, i) in messages"
          :key="i"
          class="msg-row"
          :class="msg.role === 'user' ? 'msg-row-user' : 'msg-row-ai'"
        >
          <div class="msg-avatar" v-if="msg.role === 'assistant'">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
          </div>
          <div class="msg-bubble-wrap">
            <div class="msg-bubble" :class="msg.role === 'user' ? 'bubble-user' : 'bubble-ai'">
              <div v-html="formatMessage(msg.content)"></div>
            </div>
            <div class="msg-actions" v-if="msg.role === 'assistant'">
              <button class="msg-action-btn" @click="copyMessage(msg.content)" title="Copy">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Loading -->
        <div class="msg-row msg-row-ai" v-if="isLoading">
          <div class="msg-avatar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
          </div>
          <div class="msg-bubble-wrap">
            <div class="msg-bubble bubble-ai bubble-loading">
              <span class="ldot"></span><span class="ldot"></span><span class="ldot"></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Follow-up suggestions -->
      <div class="followup-row" v-if="followUps.length > 0 && !isLoading">
        <button
          v-for="fu in followUps"
          :key="fu"
          class="followup-btn"
          @click="sendMessage(fu)"
        >{{ fu }}</button>
      </div>

      <!-- Input bar -->
      <div class="input-bar">
        <div class="input-wrap" :class="{ focused: inputFocused }">
          <textarea
            ref="textareaEl"
            v-model="inputText"
            class="chat-input"
            placeholder="Ask anything about studying abroad..."
            rows="1"
            @focus="inputFocused = true"
            @blur="inputFocused = false"
            @keydown.enter.exact.prevent="onEnter"
            @input="autoResize"
            :disabled="isLoading"
          ></textarea>
          <div class="input-actions">
            <span class="input-hint">Enter to send · Shift+Enter for newline</span>
            <button
              class="send-btn"
              @click="onEnter"
              :disabled="isLoading || !inputText.trim()"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, watch } from 'vue';
import { api } from '../services/api';
import { useSessionStore } from '../store/session';
import { ElMessage } from 'element-plus';

interface ChatMessage { role: 'user' | 'assistant'; content: string; }
interface Topic { id: string; icon: string; label: string; starter: string; }

const sessionStore = useSessionStore();
const messages = ref<ChatMessage[]>([]);
const inputText = ref('');
const isLoading = ref(false);
const inputFocused = ref(false);
const activeTopic = ref('');
const followUps = ref<string[]>([]);
const messagesEl = ref<HTMLElement | null>(null);
const textareaEl = ref<HTMLTextAreaElement | null>(null);

const topics: Topic[] = [
  { id: 'universities', icon: '🎓', label: 'Universities', starter: 'Help me find the right university for my goals.' },
  { id: 'scholarships', icon: '💰', label: 'Scholarships', starter: 'What scholarships can I apply for?' },
  { id: 'visa', icon: '📋', label: 'Visa & Documents', starter: 'Walk me through the student visa process.' },
  { id: 'housing', icon: '🏠', label: 'Housing', starter: 'How do I find student housing abroad?' },
  { id: 'finances', icon: '💳', label: 'Cost & Finances', starter: 'Help me plan my budget for studying abroad.' },
  { id: 'language', icon: '🌍', label: 'Language & Culture', starter: 'What language skills do I need and how to prepare?' },
  { id: 'career', icon: '💼', label: 'Career & Jobs', starter: 'How can studying abroad boost my career?' },
  { id: 'wellbeing', icon: '❤️', label: 'Student Life', starter: 'What is student life like for internationals?' },
];

const starters = [
  { emoji: '🎓', text: 'Which universities best fit my profile?' },
  { emoji: '💰', text: 'What scholarships am I eligible for?' },
  { emoji: '📋', text: 'Walk me through the visa process step by step.' },
  { emoji: '🏠', text: 'How do I find affordable student housing?' },
  { emoji: '💳', text: 'Help me estimate my monthly budget.' },
  { emoji: '🌍', text: 'How do I prepare for culture shock?' },
];

const followUpMap: Record<string, string[]> = {
  universities: ['What are the application deadlines?', 'Which documents do I need?', 'Tell me about language requirements.'],
  scholarships: ['How competitive are these scholarships?', 'When should I apply?', 'Are there scholarships for my country?'],
  visa: ['How long does the visa process take?', 'What documents do I need?', 'What are common reasons for rejection?'],
  housing: ['How early should I look for housing?', 'What is a typical monthly rent?', 'Are there student dorms available?'],
  finances: ['What are hidden costs I should know?', 'Can I work part-time as a student?', 'What is the cheapest way to send money abroad?'],
};

function formatMessage(text: string): string {
  return text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/\n/g, '<br/>');
}

async function sendMessage(text: string) {
  const content = text.trim();
  if (!content || isLoading.value) return;

  messages.value.push({ role: 'user', content });
  inputText.value = '';
  followUps.value = [];
  isLoading.value = true;
  scrollToBottom();

  if (textareaEl.value) {
    textareaEl.value.style.height = 'auto';
  }

  try {
    const { data } = await api.post('ai/advisor', { messages: messages.value });
    messages.value.push({ role: 'assistant', content: data.reply });

    const topicMatch = topics.find(t =>
      content.toLowerCase().includes(t.id) ||
      data.reply.toLowerCase().includes(t.id)
    );
    if (topicMatch && followUpMap[topicMatch.id]) {
      followUps.value = followUpMap[topicMatch.id];
    }
  } catch {
    ElMessage.error('AI Advisor is unavailable right now. Please try again.');
    messages.value.pop();
  } finally {
    isLoading.value = false;
    scrollToBottom();
  }
}

function onEnter() {
  sendMessage(inputText.value);
}

function startTopic(topic: Topic) {
  activeTopic.value = topic.id;
  messages.value = [];
  sendMessage(topic.starter);
}

function startFresh() {
  messages.value = [];
  inputText.value = '';
  followUps.value = [];
  activeTopic.value = '';
}

function autoResize() {
  const el = textareaEl.value;
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 160) + 'px';
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesEl.value) {
      messagesEl.value.scrollTop = messagesEl.value.scrollHeight;
    }
  });
}

function copyMessage(text: string) {
  navigator.clipboard.writeText(text).then(() => {
    ElMessage.success('Copied to clipboard');
  });
}
</script>

<style scoped>
.advisor-page {
  display: flex;
  height: calc(100vh - 64px);
  font-family: 'Inter', system-ui, sans-serif;
  background: #f8fafc;
}

/* ── Sidebar ── */
.advisor-sidebar {
  width: 260px;
  flex-shrink: 0;
  background: #0f172a;
  display: flex;
  flex-direction: column;
  padding: 20px 16px;
  gap: 4px;
  overflow-y: auto;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  padding: 4px 8px 16px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  margin-bottom: 8px;
}
.brand-icon {
  width: 32px; height: 32px;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  flex-shrink: 0;
}

.new-chat-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.08);
  color: rgba(255,255,255,0.8);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  padding: 9px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  transition: background 0.15s;
  font-family: 'Inter', system-ui, sans-serif;
  margin-bottom: 16px;
}
.new-chat-btn:hover { background: rgba(255,255,255,0.14); color: #fff; }

.sidebar-section-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.3);
  padding: 0 8px 8px;
}

.topic-nav { display: flex; flex-direction: column; gap: 2px; }
.topic-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  color: rgba(255,255,255,0.6);
  font-size: 13.5px;
  padding: 9px 10px;
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
  width: 100%;
  transition: background 0.15s, color 0.15s;
  font-family: 'Inter', system-ui, sans-serif;
}
.topic-btn:hover { background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.9); }
.topic-btn.active {
  background: rgba(37,99,235,0.3);
  color: #93c5fd;
}
.topic-icon { font-size: 16px; width: 20px; text-align: center; }

.sidebar-divider { height: 1px; background: rgba(255,255,255,0.08); margin: 16px 0; }

.sidebar-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(255,255,255,0.05);
}
.profile-avatar {
  width: 32px; height: 32px;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  flex-shrink: 0;
}
.profile-name { font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.85); margin: 0; }
.profile-sub { font-size: 11px; color: rgba(255,255,255,0.4); margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 140px; }

.sidebar-edit-profile {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: rgba(255,255,255,0.3);
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 8px;
  transition: color 0.15s, background 0.15s;
  margin-top: 4px;
}
.sidebar-edit-profile:hover { color: rgba(255,255,255,0.65); background: rgba(255,255,255,0.05); }

/* ── Main chat ── */
.advisor-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  position: relative;
}

/* Welcome */
.welcome-screen {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
}
.welcome-icon {
  width: 64px; height: 64px;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  border-radius: 20px;
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  margin-bottom: 20px;
  box-shadow: 0 8px 24px rgba(37,99,235,0.3);
}
.welcome-title {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  font-size: 28px;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 10px;
  letter-spacing: -0.025em;
}
.welcome-sub {
  font-size: 15px;
  color: #64748b;
  line-height: 1.65;
  max-width: 480px;
  margin: 0 0 36px;
}
.welcome-sub strong { color: #2563eb; }

.starter-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  max-width: 600px;
  width: 100%;
}
.starter-card {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: #fff;
  border: 1.5px solid #e2e8f0;
  border-radius: 14px;
  padding: 14px 16px;
  cursor: pointer;
  text-align: left;
  transition: all 0.18s;
  font-family: 'Inter', system-ui, sans-serif;
}
.starter-card:hover {
  border-color: #2563eb;
  box-shadow: 0 4px 16px rgba(37,99,235,0.1);
  transform: translateY(-2px);
}
.starter-emoji { font-size: 20px; flex-shrink: 0; }
.starter-text { font-size: 13.5px; color: #334155; font-weight: 500; line-height: 1.4; }

/* Messages */
.messages-area {
  flex: 1;
  overflow-y: auto;
  padding: 32px 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.messages-area::-webkit-scrollbar { width: 4px; }
.messages-area::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }

.msg-row { display: flex; align-items: flex-start; gap: 10px; }
.msg-row-user { justify-content: flex-end; }

.msg-avatar {
  width: 30px; height: 30px;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  flex-shrink: 0;
}

.msg-bubble-wrap { max-width: 72%; display: flex; flex-direction: column; gap: 4px; }
.msg-row-user .msg-bubble-wrap { align-items: flex-end; }

.msg-bubble {
  padding: 12px 16px;
  border-radius: 16px;
  font-size: 14.5px;
  line-height: 1.72;
}
.msg-bubble :deep(h2) { font-size: 16px; font-weight: 700; margin: 8px 0 4px; color: #0f172a; }
.msg-bubble :deep(h3) { font-size: 14px; font-weight: 700; margin: 6px 0 4px; color: #1e293b; }
.msg-bubble :deep(ul) { margin: 6px 0; padding-left: 18px; }
.msg-bubble :deep(li) { margin: 3px 0; }
.msg-bubble :deep(p) { margin: 4px 0; }
.msg-bubble :deep(strong) { font-weight: 700; }

.bubble-user {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: #fff;
  border-bottom-right-radius: 4px;
}
.bubble-ai {
  background: #fff;
  color: #1e293b;
  border: 1px solid #f1f5f9;
  border-bottom-left-radius: 4px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}

.bubble-loading {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 14px 18px;
}
.ldot {
  width: 7px; height: 7px;
  background: #cbd5e1;
  border-radius: 50%;
  animation: lbounce 1.2s infinite;
}
.ldot:nth-child(2) { animation-delay: 0.2s; }
.ldot:nth-child(3) { animation-delay: 0.4s; }
@keyframes lbounce {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
  40% { transform: translateY(-6px); opacity: 1; }
}

.msg-actions { display: flex; gap: 4px; padding: 0 2px; }
.msg-action-btn {
  background: none;
  border: none;
  color: #cbd5e1;
  cursor: pointer;
  padding: 3px;
  border-radius: 5px;
  display: flex; align-items: center;
  transition: color 0.15s;
}
.msg-action-btn:hover { color: #64748b; }

/* Follow-ups */
.followup-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 24px 12px;
}
.followup-btn {
  background: #fff;
  border: 1.5px solid #e2e8f0;
  border-radius: 50px;
  padding: 7px 16px;
  font-size: 12.5px;
  color: #475569;
  cursor: pointer;
  transition: all 0.15s;
  font-family: 'Inter', system-ui, sans-serif;
}
.followup-btn:hover { background: #eff6ff; border-color: #93c5fd; color: #2563eb; }

/* Input bar */
.input-bar {
  padding: 12px 24px 20px;
  background: #f8fafc;
  border-top: 1px solid #f1f5f9;
}
.input-wrap {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  background: #fff;
  border: 1.5px solid #e2e8f0;
  border-radius: 16px;
  padding: 12px 12px 12px 16px;
  transition: border-color 0.18s, box-shadow 0.18s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.input-wrap.focused {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
}
.chat-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14.5px;
  color: #0f172a;
  background: transparent;
  font-family: 'Inter', system-ui, sans-serif;
  resize: none;
  line-height: 1.5;
  max-height: 160px;
}
.chat-input::placeholder { color: #94a3b8; }
.input-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.input-hint {
  font-size: 11px;
  color: #cbd5e1;
  white-space: nowrap;
}
.send-btn {
  width: 36px; height: 36px;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  border: none;
  border-radius: 10px;
  color: #fff;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: opacity 0.15s, transform 0.15s;
  flex-shrink: 0;
}
.send-btn:disabled { opacity: 0.35; cursor: not-allowed; transform: none; }
.send-btn:not(:disabled):hover { transform: scale(1.06); }

/* Responsive */
@media (max-width: 768px) {
  .advisor-sidebar { display: none; }
  .starter-grid { grid-template-columns: 1fr; }
  .msg-bubble-wrap { max-width: 88%; }
  .input-hint { display: none; }
}
</style>
