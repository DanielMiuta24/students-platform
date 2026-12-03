import { Router } from 'express';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { videoController } from './video.controller';
import { runYouTubeSync } from './youtube.sync';

const router = Router();

router.get('/', authMiddleware, videoController.list);
router.post('/', authMiddleware, videoController.submit);
router.get('/pending', authMiddleware, videoController.pending);
router.patch('/:id/approve', authMiddleware, videoController.approve);
router.delete('/:id', authMiddleware, videoController.remove);

// Manual trigger: POST /api/videos/sync (admin use)
router.post('/sync', authMiddleware, async (_req, res, next) => {
  try {
    const result = await runYouTubeSync();
    return res.json({ message: 'Sync complete', ...result });
  } catch (err) { return next(err); }
});

export default router;
