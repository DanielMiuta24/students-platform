import Anthropic from '@anthropic-ai/sdk';
import { env } from '../../config/env';
import { User } from '../user/models/user.model';
import { PostModel } from '../post/models/post.model';
import { isLexicalContent } from '../post/types/post-content.types';

const anthropic = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });

export interface AgentProfile {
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

export interface MatchResult {
  agent: AgentProfile;
  score: number;
  reason: string;
}

export interface AdvisorMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface RAGSource {
  postId: string;
  title: string;
  slug: string;
  authorName: string;
  excerpt: string;
}

export interface RAGResult {
  answer: string;
  sources: RAGSource[];
}

function extractTextFromLexical(node: any): string {
  if (!node) return '';
  if (node.type === 'text') return node.text || '';
  if (Array.isArray(node.children)) {
    return node.children.map(extractTextFromLexical).join(' ');
  }
  return '';
}

function postToPlainText(content: any): string {
  if (!content) return '';
  if (typeof content === 'string') return content;
  if (isLexicalContent(content)) {
    return extractTextFromLexical(content.root).replace(/\s+/g, ' ').trim();
  }
  return '';
}

function scoreRelevance(text: string, query: string): number {
  const queryWords = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const lowerText = text.toLowerCase();
  let score = 0;
  for (const word of queryWords) {
    const matches = (lowerText.match(new RegExp(word, 'g')) || []).length;
    score += matches;
  }
  return score;
}

export async function ragSearch(query: string, limit = 5): Promise<RAGResult> {
  const posts = await PostModel.find(
    { status: 'published', visibility: 'public' },
    { _id: 1, title: 1, slug: 1, content: 1, author: 1 }
  )
    .populate('author', 'name')
    .lean();

  type ScoredPost = {
    postId: string;
    title: string;
    slug: string;
    authorName: string;
    text: string;
    score: number;
  };

  const scored: ScoredPost[] = posts
    .map(p => {
      const text = postToPlainText(p.content);
      const combined = `${p.title} ${text}`;
      return {
        postId: String(p._id),
        title: p.title,
        slug: p.slug,
        authorName: (p.author as any)?.name || 'ISCompass user',
        text: text.slice(0, 800),
        score: scoreRelevance(combined, query),
      };
    })
    .filter(p => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  if (scored.length === 0) {
    const response = await anthropic.messages.create({
      model: 'claude-haiku-5-5',
      max_tokens: 512,
      system: 'You are an ISCompass AI Study Abroad Advisor. Answer student questions concisely and helpfully.',
      messages: [{ role: 'user', content: query }],
    });
    return {
      answer: (response.content[0] as { type: string; text: string }).text,
      sources: [],
    };
  }

  const context = scored
    .map((p, i) => `[${i + 1}] Post: "${p.title}" by ${p.authorName}\n${p.text}`)
    .join('\n\n---\n\n');

  const prompt = `You are an ISCompass AI that answers questions about studying abroad using real experiences shared by students on the platform.

Question: ${query}

Use the following posts from ISCompass students as your knowledge base. Cite sources by their number [1], [2], etc. when you use them. If the posts don't fully answer the question, supplement with general knowledge but make that clear.

${context}

Write a helpful, concise answer (3-6 sentences). End with a note about which posts to read for more detail.`;

  const response = await anthropic.messages.create({
    model: 'claude-haiku-5-5',
    max_tokens: 768,
    messages: [{ role: 'user', content: prompt }],
  });

  return {
    answer: (response.content[0] as { type: string; text: string }).text,
    sources: scored.map(p => ({
      postId: p.postId,
      title: p.title,
      slug: p.slug,
      authorName: p.authorName,
      excerpt: p.text.slice(0, 140) + '...',
    })),
  };
}

export async function matchAgents(
  studentCountry: string,
  fieldOfStudy: string,
  destinationCountry: string,
  limit = 3
): Promise<MatchResult[]> {
  const agents = await User.find(
    { type: 'Student', isVerified: true },
    {
      _id: 1,
      name: 1,
      username: 1,
      avatar: 1,
      country: 1,
      fieldOfStudy: 1,
      destinationCountry: 1,
      bio: 1,
      isVerified: 1,
      followers: 1,
    }
  ).lean();

  if (agents.length === 0) {
    return [];
  }

  const agentList = agents.map((a, i) => ({
    index: i,
    name: a.name,
    country: a.country || 'unknown',
    fieldOfStudy: a.fieldOfStudy || 'unknown',
    destinationCountry: a.destinationCountry || 'unknown',
    bio: (a.bio || '').slice(0, 120),
    followers: (a.followers as unknown[]).length,
  }));

  const prompt = `You are an AI matching engine for ISCompass, a study-abroad platform.

A student needs guidance:
- Home country: ${studentCountry}
- Field of study: ${fieldOfStudy}
- Destination country: ${destinationCountry}

Pick the top ${limit} best-matched verified agents from the list below and explain briefly why each is a great match (1-2 sentences max per agent). Consider country match, field of study match, and destination match in that priority order. Output ONLY valid JSON in this exact shape:

[
  { "index": <number>, "score": <0-100>, "reason": "<short reason>" },
  ...
]

Agents:
${JSON.stringify(agentList, null, 2)}`;

  const response = await anthropic.messages.create({
    model: 'claude-haiku-5-5',
    max_tokens: 512,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = (response.content[0] as { type: string; text: string }).text.trim();
  const jsonMatch = text.match(/\[[\s\S]*\]/);
  if (!jsonMatch) return [];

  const picks: { index: number; score: number; reason: string }[] = JSON.parse(jsonMatch[0]);

  return picks.slice(0, limit).map(pick => {
    const a = agents[pick.index];
    return {
      agent: {
        id: String(a._id),
        name: a.name,
        username: a.username,
        avatar: a.avatar || '',
        country: a.country || '',
        fieldOfStudy: a.fieldOfStudy || '',
        destinationCountry: a.destinationCountry || '',
        bio: a.bio || '',
        isVerified: a.isVerified,
        followerCount: (a.followers as unknown[]).length,
      },
      score: pick.score,
      reason: pick.reason,
    };
  });
}

export async function studyAbroadAdvisor(
  messages: AdvisorMessage[],
  userProfile: { country: string; fieldOfStudy: string; destinationCountry: string }
): Promise<string> {
  const systemPrompt = `You are an ISCompass AI Study Abroad Advisor. You help international students navigate studying abroad with accurate, helpful, and encouraging advice. You have deep knowledge about university applications, visa processes, scholarships, housing, and student life across the world.

The student you are speaking with:
- Home country: ${userProfile.country || 'not specified'}
- Field of study: ${userProfile.fieldOfStudy || 'not specified'}
- Target destination: ${userProfile.destinationCountry || 'not specified'}

Be concise, warm, and practical. If you don't know something specific, acknowledge it and suggest where they can find reliable information. Always encourage them.`;

  const response = await anthropic.messages.create({
    model: 'claude-haiku-5-5',
    max_tokens: 1024,
    system: systemPrompt,
    messages: messages.map(m => ({ role: m.role, content: m.content })),
  });

  return (response.content[0] as { type: string; text: string }).text;
}
