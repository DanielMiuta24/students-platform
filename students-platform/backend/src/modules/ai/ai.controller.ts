import type { Response } from 'express';
import type { AuthenticatedRequest } from '../../shared/middleware/auth.middleware';
import { matchAgents, studyAbroadAdvisor, ragSearch } from './ai.service';
import { User } from '../user/models/user.model';

export async function getAgentMatches(req: AuthenticatedRequest, res: Response) {
  try {
    const userId = req.user!.id;
    const user = await User.findById(userId).lean();

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { country, fieldOfStudy, destinationCountry } = user;

    if (!country && !fieldOfStudy && !destinationCountry) {
      return res.status(400).json({
        message: 'Please complete your profile (country, field of study, destination) to get matches.',
      });
    }

    const matches = await matchAgents(
      country || '',
      fieldOfStudy || '',
      destinationCountry || ''
    );

    return res.json({ matches });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'AI matching failed';
    return res.status(500).json({ message });
  }
}

export async function chatWithAdvisor(req: AuthenticatedRequest, res: Response) {
  try {
    const userId = req.user!.id;
    const { messages } = req.body as { messages: { role: 'user' | 'assistant'; content: string }[] };

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ message: 'messages array is required' });
    }

    const user = await User.findById(userId, 'country fieldOfStudy destinationCountry').lean();

    const reply = await studyAbroadAdvisor(messages, {
      country: user?.country || '',
      fieldOfStudy: user?.fieldOfStudy || '',
      destinationCountry: user?.destinationCountry || '',
    });

    return res.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Advisor chat failed';
    return res.status(500).json({ message });
  }
}

export async function searchKnowledgeBase(req: AuthenticatedRequest, res: Response) {
  try {
    const { q } = req.query as { q?: string };

    if (!q || q.trim().length < 3) {
      return res.status(400).json({ message: 'Query must be at least 3 characters.' });
    }

    const result = await ragSearch(q.trim());
    return res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Search failed';
    return res.status(500).json({ message });
  }
}
