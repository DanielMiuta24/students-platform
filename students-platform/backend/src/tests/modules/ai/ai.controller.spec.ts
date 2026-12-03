import type { Response } from 'express';
import type { AuthenticatedRequest } from '../../../shared/middleware/auth.middleware';
import { User } from '../../../modules/user/models/user.model';

jest.mock('../../../modules/user/models/user.model');
jest.mock('../../../modules/ai/ai.service');

import { getAgentMatches, chatWithAdvisor, searchKnowledgeBase } from '../../../modules/ai/ai.controller';
import * as aiService from '../../../modules/ai/ai.service';

const mockReq = (overrides: Partial<AuthenticatedRequest> = {}): AuthenticatedRequest =>
  ({
    user: { id: 'user123', email: 'test@test.com', type: 'Student' },
    body: {},
    query: {},
    ...overrides,
  } as unknown as AuthenticatedRequest);

const mockRes = (): { res: Response; json: jest.Mock; status: jest.Mock } => {
  const json = jest.fn();
  const status = jest.fn().mockReturnValue({ json });
  const res = { json, status } as unknown as Response;
  return { res, json, status };
};

describe('AI Controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getAgentMatches', () => {
    it('returns 404 when user is not found', async () => {
      (User.findById as jest.Mock).mockReturnValue({ lean: jest.fn().mockResolvedValue(null) });
      const req = mockReq();
      const { res, status } = mockRes();

      await getAgentMatches(req, res);

      expect(status).toHaveBeenCalledWith(404);
    });

    it('returns 400 when user has no profile fields set', async () => {
      (User.findById as jest.Mock).mockReturnValue({
        lean: jest.fn().mockResolvedValue({ country: '', fieldOfStudy: '', destinationCountry: '' }),
      });
      const req = mockReq();
      const { res, status } = mockRes();

      await getAgentMatches(req, res);

      expect(status).toHaveBeenCalledWith(400);
    });

    it('returns matches when user has profile data', async () => {
      (User.findById as jest.Mock).mockReturnValue({
        lean: jest.fn().mockResolvedValue({
          country: 'Nigeria',
          fieldOfStudy: 'Computer Science',
          destinationCountry: 'Germany',
        }),
      });

      const mockMatches = [
        { agent: { id: 'a1', name: 'Fatima' }, score: 90, reason: 'Same country.' },
      ];
      (aiService.matchAgents as jest.Mock).mockResolvedValue(mockMatches);

      const req = mockReq();
      const { res, json } = mockRes();

      await getAgentMatches(req, res);

      expect(json).toHaveBeenCalledWith({ matches: mockMatches });
    });

    it('returns 500 on service error', async () => {
      (User.findById as jest.Mock).mockReturnValue({
        lean: jest.fn().mockResolvedValue({ country: 'X', fieldOfStudy: 'Y', destinationCountry: 'Z' }),
      });
      (aiService.matchAgents as jest.Mock).mockRejectedValue(new Error('Claude API error'));

      const req = mockReq();
      const { res, status } = mockRes();

      await getAgentMatches(req, res);

      expect(status).toHaveBeenCalledWith(500);
    });
  });

  describe('chatWithAdvisor', () => {
    it('returns 400 when messages array is missing', async () => {
      const req = mockReq({ body: {} });
      const { res, status } = mockRes();

      await chatWithAdvisor(req, res);

      expect(status).toHaveBeenCalledWith(400);
    });

    it('returns 400 when messages array is empty', async () => {
      const req = mockReq({ body: { messages: [] } });
      const { res, status } = mockRes();

      await chatWithAdvisor(req, res);

      expect(status).toHaveBeenCalledWith(400);
    });

    it('returns AI reply on success', async () => {
      (User.findById as jest.Mock).mockReturnValue({
        lean: jest.fn().mockResolvedValue({ country: 'Nigeria', fieldOfStudy: 'CS', destinationCountry: 'Germany' }),
      });
      (aiService.studyAbroadAdvisor as jest.Mock).mockResolvedValue('Great advice here.');

      const req = mockReq({
        body: { messages: [{ role: 'user', content: 'Help me.' }] },
      });
      const { res, json } = mockRes();

      await chatWithAdvisor(req, res);

      expect(json).toHaveBeenCalledWith({ reply: 'Great advice here.' });
    });

    it('returns 500 on service error', async () => {
      (User.findById as jest.Mock).mockReturnValue({
        lean: jest.fn().mockResolvedValue({ country: '', fieldOfStudy: '', destinationCountry: '' }),
      });
      (aiService.studyAbroadAdvisor as jest.Mock).mockRejectedValue(new Error('timeout'));

      const req = mockReq({ body: { messages: [{ role: 'user', content: 'Hi.' }] } });
      const { res, status } = mockRes();

      await chatWithAdvisor(req, res);

      expect(status).toHaveBeenCalledWith(500);
    });
  });

  describe('searchKnowledgeBase', () => {
    it('returns 400 when query is missing', async () => {
      const req = mockReq({ query: {} });
      const { res, status } = mockRes();

      await searchKnowledgeBase(req, res);

      expect(status).toHaveBeenCalledWith(400);
    });

    it('returns 400 when query is too short', async () => {
      const req = mockReq({ query: { q: 'hi' } });
      const { res, status } = mockRes();

      await searchKnowledgeBase(req, res);

      expect(status).toHaveBeenCalledWith(400);
    });

    it('returns RAG result on valid query', async () => {
      const mockResult = {
        answer: 'Here is the answer.',
        sources: [{ postId: 'p1', title: 'Post', slug: 'post', authorName: 'Alice', excerpt: '...' }],
      };
      (aiService.ragSearch as jest.Mock).mockResolvedValue(mockResult);

      const req = mockReq({ query: { q: 'student visa Germany' } });
      const { res, json } = mockRes();

      await searchKnowledgeBase(req, res);

      expect(json).toHaveBeenCalledWith(mockResult);
      expect(aiService.ragSearch).toHaveBeenCalledWith('student visa Germany');
    });

    it('returns 500 on service error', async () => {
      (aiService.ragSearch as jest.Mock).mockRejectedValue(new Error('DB error'));

      const req = mockReq({ query: { q: 'scholarship tips' } });
      const { res, status } = mockRes();

      await searchKnowledgeBase(req, res);

      expect(status).toHaveBeenCalledWith(500);
    });
  });
});
