import { Router } from 'express';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { getAgentMatches, chatWithAdvisor, searchKnowledgeBase } from './ai.controller';

const router = Router();

router.get('/match-agents', authMiddleware, getAgentMatches);
router.post('/advisor', authMiddleware, chatWithAdvisor);
router.get('/search', authMiddleware, searchKnowledgeBase);

export default router;
