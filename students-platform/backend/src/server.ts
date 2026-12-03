import express from "express";
import cors from "cors";
import { createServer } from "http";
import { db } from "./config/db";
import { env } from "./config/env";
import { userRoutes } from './modules/user/routes';
import { universityRoutes } from './modules/university';
import { scholarshipRoutes } from './modules/scholarship';
import { categoryRoutes } from './modules/category';
import { postRoutes } from './modules/post/routes';
import { likeRoutes } from './modules/like/routes';
import { commentRoutes } from './modules/comment/routes';
import { followRoutes } from './modules/follow/routes';
import { messageRoutes } from './modules/message/routes';
import { communityRoutes } from './modules/community';
import { notificationRoutes } from './modules/notification/routes';
import { realtimeGateway } from './modules/realtime';
import supportRoutes from './modules/support/support.routes';
import { eventRoutes } from './modules/events';
import { jobRoutes } from './modules/jobs';
import { skillRoutes } from './modules/skills';
import { housingRoutes } from './modules/housing';
import trackerRoutes from './modules/tracker/tracker.routes';
import videoRoutes from './modules/video/video.routes';
import { scheduleYouTubeSync } from './modules/video/youtube.sync';
import { visaRoutes } from './modules/visa';
import { aiRoutes } from './modules/ai';
import cookieParser from 'cookie-parser';

const app = express();
const httpServer = createServer(app);

app.use(cookieParser());

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/universities', universityRoutes);
app.use('/api/scholarships', scholarshipRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/likes', likeRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/follow', followRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/communities', communityRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/housing', housingRoutes);
app.use('/api/visa', visaRoutes);
app.use('/api/tracker', trackerRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/ai', aiRoutes);

app.get("/api", (_req, res) => {
  res.json({ ok: true, service: "api", ts: new Date().toISOString() });
});

const port = env.PORT || 3000;

async function start() {
  await db.connect();

  realtimeGateway.initialize(httpServer);

  httpServer.listen(port, () => {
    console.log(`API listening on :${port}`);
    console.log(`Public API URL: ${env.API_URL}`);
    console.log(`WebSocket server ready`);
  });

  scheduleYouTubeSync();
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
