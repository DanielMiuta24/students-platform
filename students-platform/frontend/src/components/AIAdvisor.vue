<template>
  <div class="ai-advisor" :class="{ open: isOpen }">
    <!-- Floating trigger button -->
    <button class="advisor-fab" @click="toggleAdvisor" :aria-label="isOpen ? 'Close AI Advisor' : 'Open AI Advisor'">
      <span v-if="!isOpen" class="fab-inner">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
        </svg>
        <span class="fab-label">AI Advisor</span>
        <span class="fab-badge" v-if="hasNewMessage"></span>
      </span>
      <span v-else>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </span>
    </button>

    <!-- Chat panel -->
    <div class="advisor-panel" v-show="isOpen">
      <div class="advisor-header">
        <div class="advisor-header-left">
          <div class="advisor-avatar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <div>
            <p class="advisor-name">ISCompass AI Advisor</p>
            <p class="advisor-status">
              <span class="status-dot"></span>
              Always available
            </p>
          </div>
        </div>
        <button class="advisor-close-btn" @click="toggleAdvisor">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <div class="advisor-messages" ref="messagesEl">
        <!-- Welcome message -->
        <div class="msg msg-ai" v-if="messages.length === 0">
          <div class="msg-bubble">
            <p>Hi! I'm your personal Study Abroad Advisor. I can help with:</p>
            <ul>
              <li>University applications and requirements</li>
              <li>Scholarship opportunities</li>
              <li>Visa processes</li>
              <li>Housing and cost of living</li>
              <li>Student life abroad</li>
            </ul>
            <p>What would you like to know?</p>
          </div>
        </div>

        <div
          v-for="(msg, i) in messages"
          :key="i"
          class="msg"
          :class="msg.role === 'user' ? 'msg-user' : 'msg-ai'"
        >
          <div class="msg-bubble" v-html="formatMessage(msg.content)"></div>
        </div>

        <div class="msg msg-ai" v-if="isLoading">
          <div class="msg-bubble msg-loading">
            <span class="dot"></span><span class="dot"></span><span class="dot"></span>
          </div>
        </div>
      </div>

      <!-- Quick prompts -->
      <div class="advisor-quick-prompts" v-if="messages.length === 0">
        <button
          v-for="prompt in quickPrompts"
          :key="prompt"
          class="quick-prompt-btn"
          @click="sendQuickPrompt(prompt)"
        >{{ prompt }}</button>
      </div>

      <div class="advisor-input-row">
        <input
          ref="inputEl"
          v-model="inputText"
          class="advisor-input"
          placeholder="Ask anything about studying abroad..."
          @keydown.enter.prevent="sendMessage"
          :disabled="isLoading"
        />
        <button class="advisor-send-btn" @click="sendMessage" :disabled="isLoading || !inputText.trim()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, watch } from 'vue';
import { api } from '../services/api';
import { ElMessage } from 'element-plus';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const isOpen = ref(false);
const messages = ref<ChatMessage[]>([]);
const inputText = ref('');
const isLoading = ref(false);
const hasNewMessage = ref(false);
const messagesEl = ref<HTMLElement | null>(null);
const inputEl = ref<HTMLInputElement | null>(null);

const quickPrompts = [
  'What scholarships are available for international students?',
  'How do I apply to German universities?',
  'What visa do I need to study in Canada?',
  'How much does it cost to live as a student in the UK?',
];

function toggleAdvisor() {
  isOpen.value = !isOpen.value;
  hasNewMessage.value = false;
  if (isOpen.value) {
    nextTick(() => inputEl.value?.focus());
  }
}

function formatMessage(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>');
}

async function sendMessage() {
  const text = inputText.value.trim();
  if (!text || isLoading.value) return;

  messages.value.push({ role: 'user', content: text });
  inputText.value = '';
  isLoading.value = true;
  scrollToBottom();

  try {
    const { data } = await api.post('ai/advisor', {
      messages: messages.value,
    });
    messages.value.push({ role: 'assistant', content: data.reply });
  } catch (err) {
    ElMessage.error('AI Advisor is unavailable right now. Please try again later.');
    messages.value.pop();
  } finally {
    isLoading.value = false;
    scrollToBottom();
  }
}

function sendQuickPrompt(prompt: string) {
  inputText.value = prompt;
  sendMessage();
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesEl.value) {
      messagesEl.value.scrollTop = messagesEl.value.scrollHeight;
    }
  });
}

watch(messages, () => {
  if (!isOpen.value && messages.value.length > 0) {
    hasNewMessage.value = true;
  }
});
</script>

<style scoped>
.ai-advisor {
  position: fixed;
  bottom: 28px;
  right: 28px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}

/* FAB */
.advisor-fab {
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: #fff;
  border: none;
  border-radius: 50px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(37, 99, 235, 0.4);
  transition: transform 0.18s, box-shadow 0.18s;
  font-family: 'Inter', system-ui, sans-serif;
}
.advisor-fab:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 28px rgba(37, 99, 235, 0.5);
}
.fab-inner { display: flex; align-items: center; gap: 8px; position: relative; }
.fab-label { white-space: nowrap; }
.fab-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 10px;
  height: 10px;
  background: #ef4444;
  border-radius: 50%;
  border: 2px solid #fff;
}

/* Panel */
.advisor-panel {
  width: 380px;
  max-height: 540px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18), 0 0 0 1px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideUp 0.22s ease;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(16px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

/* Header */
.advisor-header {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.advisor-header-left { display: flex; align-items: center; gap: 10px; }
.advisor-avatar {
  width: 36px; height: 36px;
  background: rgba(255,255,255,0.2);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  color: #fff;
}
.advisor-name { font-size: 13px; font-weight: 700; color: #fff; margin: 0; line-height: 1.3; }
.advisor-status { font-size: 11px; color: rgba(255,255,255,0.75); margin: 0; display: flex; align-items: center; gap: 4px; }
.status-dot { width: 7px; height: 7px; background: #4ade80; border-radius: 50%; }
.advisor-close-btn {
  background: rgba(255,255,255,0.15);
  border: none;
  border-radius: 8px;
  padding: 6px;
  color: #fff;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
}
.advisor-close-btn:hover { background: rgba(255,255,255,0.25); }

/* Messages */
.advisor-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 200px;
  max-height: 320px;
}
.advisor-messages::-webkit-scrollbar { width: 4px; }
.advisor-messages::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 4px; }

.msg { display: flex; }
.msg-user { justify-content: flex-end; }
.msg-ai { justify-content: flex-start; }

.msg-bubble {
  max-width: 85%;
  padding: 10px 13px;
  border-radius: 14px;
  font-size: 13.5px;
  line-height: 1.6;
  font-family: 'Inter', system-ui, sans-serif;
}
.msg-bubble ul { margin: 6px 0 6px 16px; padding: 0; }
.msg-bubble li { margin: 2px 0; }
.msg-bubble p { margin: 4px 0; }

.msg-user .msg-bubble {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: #fff;
  border-bottom-right-radius: 4px;
}
.msg-ai .msg-bubble {
  background: #f1f5f9;
  color: #1e293b;
  border-bottom-left-radius: 4px;
}

/* Loading dots */
.msg-loading {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 12px 16px;
}
.dot {
  width: 7px; height: 7px;
  background: #94a3b8;
  border-radius: 50%;
  animation: bounce 1.2s infinite;
}
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }
@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-6px); }
}

/* Quick prompts */
.advisor-quick-prompts {
  padding: 0 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.quick-prompt-btn {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12.5px;
  color: #475569;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s, border-color 0.15s;
  font-family: 'Inter', system-ui, sans-serif;
}
.quick-prompt-btn:hover { background: #eff6ff; border-color: #93c5fd; color: #2563eb; }

/* Input */
.advisor-input-row {
  padding: 12px 16px;
  border-top: 1px solid #f1f5f9;
  display: flex;
  gap: 8px;
}
.advisor-input {
  flex: 1;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  padding: 9px 14px;
  font-size: 13.5px;
  outline: none;
  transition: border-color 0.18s;
  font-family: 'Inter', system-ui, sans-serif;
  color: #1e293b;
}
.advisor-input:focus { border-color: #2563eb; }
.advisor-input::placeholder { color: #94a3b8; }
.advisor-send-btn {
  width: 38px; height: 38px;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  border: none;
  border-radius: 10px;
  color: #fff;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: opacity 0.15s, transform 0.15s;
  flex-shrink: 0;
}
.advisor-send-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
.advisor-send-btn:not(:disabled):hover { transform: scale(1.05); }

@media (max-width: 480px) {
  .ai-advisor { bottom: 16px; right: 16px; }
  .advisor-panel { width: calc(100vw - 32px); }
}
</style>
