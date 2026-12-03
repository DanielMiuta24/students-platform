<template>
  <div class="ai-search">
    <div class="search-box-wrap">
      <div class="search-box" :class="{ focused: isFocused, loading: isLoading }">
        <div class="search-icon-left">
          <svg v-if="!isLoading" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <div v-else class="search-spinner"></div>
        </div>
        <input
          ref="inputEl"
          v-model="query"
          class="search-input"
          :placeholder="placeholder"
          @focus="isFocused = true"
          @blur="isFocused = false"
          @keydown.enter.prevent="search"
          @keydown.escape="clear"
          autocomplete="off"
          spellcheck="false"
        />
        <button v-if="query" class="search-clear" @click="clear" tabindex="-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <button class="search-btn" @click="search" :disabled="isLoading || query.trim().length < 3">
          Ask AI
        </button>
      </div>

      <!-- Example prompts -->
      <div class="search-examples" v-if="!result && !isLoading">
        <span class="examples-label">Try:</span>
        <button
          v-for="ex in examples"
          :key="ex"
          class="example-chip"
          @click="runExample(ex)"
        >{{ ex }}</button>
      </div>
    </div>

    <!-- Result -->
    <div class="search-result" v-if="result" :class="{ visible: !!result }">
      <div class="result-answer-wrap">
        <div class="result-header">
          <div class="result-ai-badge">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            AI Answer
          </div>
          <button class="result-close" @click="clear">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <p class="result-answer" v-html="formatAnswer(result.answer)"></p>
      </div>

      <!-- Source posts -->
      <div class="result-sources" v-if="result.sources.length > 0">
        <p class="sources-label">From ISCompass students:</p>
        <div class="sources-grid">
          <router-link
            v-for="(src, i) in result.sources"
            :key="src.postId"
            :to="`/post/${src.slug}`"
            class="source-card"
          >
            <span class="source-num">[{{ i + 1 }}]</span>
            <div class="source-body">
              <p class="source-title">{{ src.title }}</p>
              <p class="source-author">by {{ src.authorName }}</p>
            </div>
            <svg class="source-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </router-link>
        </div>
      </div>

      <div class="result-no-sources" v-else>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        Answer based on general knowledge. Be the first to share your experience on ISCompass!
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { api } from '../services/api';
import { ElMessage } from 'element-plus';

interface RAGSource {
  postId: string;
  title: string;
  slug: string;
  authorName: string;
  excerpt: string;
}

interface RAGResult {
  answer: string;
  sources: RAGSource[];
}

const props = withDefaults(defineProps<{
  placeholder?: string;
}>(), {
  placeholder: 'Ask anything about studying abroad...',
});

const examples = [
  'How to get a student visa for Germany?',
  'Best scholarships for African students',
  'Cost of living as a student in Canada',
  'How to find student housing in the Netherlands',
];

const query = ref('');
const result = ref<RAGResult | null>(null);
const isLoading = ref(false);
const isFocused = ref(false);
const inputEl = ref<HTMLInputElement | null>(null);

function formatAnswer(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\[(\d+)\]/g, '<span class="citation">[$1]</span>')
    .replace(/\n/g, '<br/>');
}

async function search() {
  const q = query.value.trim();
  if (q.length < 3 || isLoading.value) return;

  isLoading.value = true;
  result.value = null;

  try {
    const { data } = await api.get('ai/search', { params: { q } });
    result.value = data;
  } catch (err) {
    ElMessage.error('AI search is unavailable right now. Please try again later.');
  } finally {
    isLoading.value = false;
  }
}

function runExample(ex: string) {
  query.value = ex;
  search();
}

function clear() {
  query.value = '';
  result.value = null;
  inputEl.value?.focus();
}
</script>

<style scoped>
.ai-search {
  width: 100%;
  font-family: 'Inter', system-ui, sans-serif;
}

/* Search box */
.search-box-wrap { display: flex; flex-direction: column; gap: 12px; }

.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fff;
  border: 1.5px solid #e2e8f0;
  border-radius: 16px;
  padding: 10px 10px 10px 16px;
  transition: border-color 0.18s, box-shadow 0.18s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.search-box.focused {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
}
.search-box.loading { border-color: #7c3aed; }

.search-icon-left { color: #94a3b8; display: flex; align-items: center; flex-shrink: 0; }
.search-spinner {
  width: 18px; height: 18px;
  border: 2px solid #e2e8f0;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 15px;
  color: #0f172a;
  background: transparent;
  font-family: 'Inter', system-ui, sans-serif;
  min-width: 0;
}
.search-input::placeholder { color: #94a3b8; }

.search-clear {
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  display: flex; align-items: center;
  padding: 4px;
  border-radius: 6px;
  flex-shrink: 0;
}
.search-clear:hover { color: #475569; background: #f1f5f9; }

.search-btn {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 8px 18px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: opacity 0.15s, transform 0.15s;
  font-family: 'Inter', system-ui, sans-serif;
  white-space: nowrap;
}
.search-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
.search-btn:not(:disabled):hover { opacity: 0.9; transform: translateY(-1px); }

/* Examples */
.search-examples { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.examples-label { font-size: 12px; color: #94a3b8; font-weight: 500; }
.example-chip {
  font-size: 12px;
  color: #475569;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 50px;
  padding: 4px 12px;
  cursor: pointer;
  transition: all 0.15s;
  font-family: 'Inter', system-ui, sans-serif;
}
.example-chip:hover { background: #eff6ff; border-color: #93c5fd; color: #2563eb; }

/* Result */
.search-result {
  margin-top: 16px;
  animation: fadeInUp 0.3s ease both;
}
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.result-answer-wrap {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}

.result-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.result-ai-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(124,58,237,0.08) 100%);
  color: #2563eb;
  font-size: 11.5px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 50px;
  border: 1px solid rgba(37,99,235,0.2);
}
.result-close {
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  display: flex; align-items: center;
}
.result-close:hover { background: #f1f5f9; color: #475569; }

.result-answer {
  font-size: 14.5px;
  color: #334155;
  line-height: 1.72;
  margin: 0;
}
:deep(.citation) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px; height: 18px;
  background: #2563eb;
  color: #fff;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 700;
  vertical-align: middle;
  margin: 0 1px;
}

/* Sources */
.sources-label {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 10px;
}

.sources-grid { display: flex; flex-direction: column; gap: 8px; }

.source-card {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fff;
  border: 1px solid #f1f5f9;
  border-radius: 12px;
  padding: 12px 14px;
  text-decoration: none;
  transition: all 0.18s;
  box-shadow: 0 1px 4px rgba(0,0,0,0.03);
}
.source-card:hover {
  border-color: rgba(37,99,235,0.2);
  box-shadow: 0 4px 12px rgba(37,99,235,0.08);
  transform: translateX(2px);
}

.source-num {
  font-size: 11px;
  font-weight: 800;
  color: #2563eb;
  background: rgba(37,99,235,0.08);
  border-radius: 6px;
  padding: 3px 7px;
  flex-shrink: 0;
}
.source-body { flex: 1; min-width: 0; }
.source-title {
  font-size: 13.5px;
  font-weight: 600;
  color: #0f172a;
  margin: 0 0 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.source-author { font-size: 12px; color: #94a3b8; margin: 0; }
.source-arrow { color: #cbd5e1; flex-shrink: 0; }
.source-card:hover .source-arrow { color: #2563eb; }

.result-no-sources {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: #94a3b8;
  padding: 10px 0;
}
</style>
