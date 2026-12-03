import axios from 'axios';
import { Video, VideoCategory } from './video.model';
import { env } from '../../config/env';

const YOUTUBE_API = 'https://www.googleapis.com/youtube/v3';

// Curated channels relevant to international students
const CHANNELS: { id: string; category: VideoCategory; country?: string }[] = [
  // DAAD official
  { id: 'UCBOxHPNDKMWmzFaZOqzOdqQ', category: 'scholarships' },
  // Study in Germany official
  { id: 'UCMlC3zQvqb8VTQEkKQVrPXg', category: 'visa' },
  // Add more channels here over time
];

// Search queries to auto-fetch relevant videos
const SEARCH_QUERIES: { q: string; category: VideoCategory; country?: string }[] = [
  { q: 'international student Germany visa guide 2024 2025', category: 'visa', country: 'Germany' },
  { q: 'study in Germany scholarship DAAD application', category: 'scholarships', country: 'Germany' },
  { q: 'student accommodation Germany international', category: 'housing', country: 'Germany' },
  { q: 'Germany blocked account student visa how to open', category: 'visa', country: 'Germany' },
  { q: 'campus life Germany university international student', category: 'campus-life', country: 'Germany' },
  { q: 'international student interview Germany experience', category: 'interviews' },
  { q: 'study abroad Europe scholarship how to apply', category: 'scholarships' },
  { q: 'student life Germany tips international', category: 'student-life', country: 'Germany' },
  { q: 'housing tips international students Europe', category: 'housing' },
  { q: 'student visa Europe how to apply guide', category: 'visa' },
];

// System user ID used as submittedBy for auto-fetched videos
// Set YOUTUBE_SYSTEM_USER_ID in .env to a real admin user _id from your DB
const getSystemUserId = () => {
  const id = env.YOUTUBE_SYSTEM_USER_ID;
  if (!id) throw new Error('YOUTUBE_SYSTEM_USER_ID not set in .env');
  return id;
};

const extractVideoId = (url: string): string | null => {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
};

interface YouTubeSearchItem {
  id: { videoId: string };
  snippet: {
    title: string;
    description: string;
    channelTitle: string;
  };
}

async function searchYouTube(
  query: string,
  maxResults = 5
): Promise<YouTubeSearchItem[]> {
  const apiKey = env.YOUTUBE_API_KEY;
  if (!apiKey) throw new Error('YOUTUBE_API_KEY not set in .env');

  const res = await axios.get(`${YOUTUBE_API}/search`, {
    params: {
      part: 'snippet',
      q: query,
      type: 'video',
      maxResults,
      relevanceLanguage: 'en',
      key: apiKey,
    },
  });
  return res.data.items || [];
}

async function fetchChannelVideos(
  channelId: string,
  maxResults = 5
): Promise<YouTubeSearchItem[]> {
  const apiKey = env.YOUTUBE_API_KEY;
  if (!apiKey) throw new Error('YOUTUBE_API_KEY not set in .env');

  const res = await axios.get(`${YOUTUBE_API}/search`, {
    params: {
      part: 'snippet',
      channelId,
      order: 'date',
      type: 'video',
      maxResults,
      key: apiKey,
    },
  });
  return res.data.items || [];
}

async function upsertVideo(
  videoId: string,
  title: string,
  description: string,
  category: VideoCategory,
  country: string,
  systemUserId: string
) {
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const existing = await Video.findOne({ videoId });
  if (existing) return; // already in DB, skip

  await Video.create({
    title: title.slice(0, 200),
    youtubeUrl,
    videoId,
    category,
    country: country || '',
    description: description.slice(0, 500),
    submittedBy: systemUserId,
    approved: true,
  });
}

export async function runYouTubeSync(): Promise<{ added: number; errors: number }> {
  const apiKey = env.YOUTUBE_API_KEY;
  if (!apiKey) {
    console.warn('[YouTube Sync] YOUTUBE_API_KEY not set — skipping sync');
    return { added: 0, errors: 0 };
  }

  let added = 0;
  let errors = 0;
  const systemUserId = getSystemUserId();

  console.log('[YouTube Sync] Starting...');

  // Fetch from search queries
  for (const query of SEARCH_QUERIES) {
    try {
      const items = await searchYouTube(query.q, 5);
      for (const item of items) {
        const vid = item.id?.videoId;
        if (!vid) continue;
        const before = await Video.countDocuments({ videoId: vid });
        await upsertVideo(
          vid,
          item.snippet.title,
          item.snippet.description,
          query.category,
          query.country || '',
          systemUserId
        );
        const after = await Video.countDocuments({ videoId: vid });
        if (after > before) added++;
      }
      // Small delay to stay within API rate limits
      await new Promise(r => setTimeout(r, 200));
    } catch (err: any) {
      console.error(`[YouTube Sync] Query failed: "${query.q}"`, err.message);
      errors++;
    }
  }

  // Fetch from curated channels
  for (const channel of CHANNELS) {
    try {
      const items = await fetchChannelVideos(channel.id, 5);
      for (const item of items) {
        const vid = item.id?.videoId;
        if (!vid) continue;
        const before = await Video.countDocuments({ videoId: vid });
        await upsertVideo(
          vid,
          item.snippet.title,
          item.snippet.description,
          channel.category,
          channel.country || '',
          systemUserId
        );
        const after = await Video.countDocuments({ videoId: vid });
        if (after > before) added++;
      }
      await new Promise(r => setTimeout(r, 200));
    } catch (err: any) {
      console.error(`[YouTube Sync] Channel failed: ${channel.id}`, err.message);
      errors++;
    }
  }

  console.log(`[YouTube Sync] Done. Added: ${added}, Errors: ${errors}`);
  return { added, errors };
}

// Run daily at startup + every 24 hours
export function scheduleYouTubeSync() {
  const apiKey = env.YOUTUBE_API_KEY;
  if (!apiKey) {
    console.warn('[YouTube Sync] YOUTUBE_API_KEY not set — auto-sync disabled');
    return;
  }

  // Run once 10 seconds after server start (let DB connect first)
  setTimeout(() => {
    runYouTubeSync().catch(err => console.error('[YouTube Sync] Error:', err));
  }, 10_000);

  // Then every 24 hours
  setInterval(() => {
    runYouTubeSync().catch(err => console.error('[YouTube Sync] Error:', err));
  }, 24 * 60 * 60 * 1000);
}
