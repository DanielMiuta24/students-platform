import { PostModel } from '../../../modules/post/models/post.model';
import { User } from '../../../modules/user/models/user.model';

jest.mock('../../../modules/user/models/user.model');
jest.mock('../../../modules/post/models/post.model');

const mockCreate = jest.fn();
jest.mock('@anthropic-ai/sdk', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => ({ messages: { create: mockCreate } })),
}));

import { ragSearch, matchAgents, studyAbroadAdvisor } from '../../../modules/ai/ai.service';

describe('AI Service — text extraction & relevance scoring', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('ragSearch — plain text post', () => {
    it('returns AI answer with matched source when post content is plain text', async () => {
      const mockPosts = [
        {
          _id: 'post1',
          title: 'How to get a student visa for Germany',
          slug: 'how-to-get-student-visa-germany',
          content: 'To apply for a student visa in Germany you need a university admission letter, proof of finances, health insurance, and a passport.',
          author: { name: 'Alice' },
        },
      ];

      (PostModel.find as jest.Mock).mockReturnValue({
        populate: jest.fn().mockReturnValue({
          lean: jest.fn().mockResolvedValue(mockPosts),
        }),
      });

      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'You need an admission letter and proof of finances [1].' }],
      });

      const result = await ragSearch('student visa Germany');

      expect(result.answer).toContain('admission letter');
      expect(result.sources).toHaveLength(1);
      expect(result.sources[0].title).toBe('How to get a student visa for Germany');
      expect(result.sources[0].authorName).toBe('Alice');
    });

    it('returns AI answer with no sources when no posts match the query', async () => {
      (PostModel.find as jest.Mock).mockReturnValue({
        populate: jest.fn().mockReturnValue({
          lean: jest.fn().mockResolvedValue([]),
        }),
      });

      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'Here is general advice about visas.' }],
      });

      const result = await ragSearch('xyzabc123notfound');

      expect(result.answer).toBeTruthy();
      expect(result.sources).toHaveLength(0);
    });

    it('scores posts by keyword relevance and returns highest match first', async () => {
      const mockPosts = [
        {
          _id: 'post1',
          title: 'Germany scholarship tips',
          slug: 'germany-scholarship-tips',
          content: 'Germany offers many scholarships including DAAD scholarships for international students. DAAD is the main scholarship body.',
          author: { name: 'Bob' },
        },
        {
          _id: 'post2',
          title: 'Housing in Canada',
          slug: 'housing-in-canada',
          content: 'Finding housing in Canada as a student can be challenging.',
          author: { name: 'Carol' },
        },
      ];

      (PostModel.find as jest.Mock).mockReturnValue({
        populate: jest.fn().mockReturnValue({
          lean: jest.fn().mockResolvedValue(mockPosts),
        }),
      });

      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'DAAD scholarship answer [1].' }],
      });

      const result = await ragSearch('DAAD scholarship Germany');

      expect(result.sources[0].title).toBe('Germany scholarship tips');
    });

    it('truncates source excerpts to 140 characters', async () => {
      const longText = 'A'.repeat(500);
      const mockPosts = [
        {
          _id: 'post1',
          title: 'Long post about scholarship',
          slug: 'long-post',
          content: `scholarship ${longText}`,
          author: { name: 'Eve' },
        },
      ];

      (PostModel.find as jest.Mock).mockReturnValue({
        populate: jest.fn().mockReturnValue({
          lean: jest.fn().mockResolvedValue(mockPosts),
        }),
      });

      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'Answer.' }],
      });

      const result = await ragSearch('scholarship tips');

      expect(result.sources[0].excerpt.length).toBeLessThanOrEqual(144);
    });
  });

  describe('ragSearch — Lexical rich text post', () => {
    it('extracts plain text from Lexical JSON content', async () => {
      const lexicalContent = {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                { type: 'text', text: 'Apply for a scholarship using the DAAD portal.' },
              ],
            },
          ],
        },
      };

      const mockPosts = [
        {
          _id: 'post1',
          title: 'DAAD Application Guide',
          slug: 'daad-application-guide',
          content: lexicalContent,
          author: { name: 'Dana' },
        },
      ];

      (PostModel.find as jest.Mock).mockReturnValue({
        populate: jest.fn().mockReturnValue({
          lean: jest.fn().mockResolvedValue(mockPosts),
        }),
      });

      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'Use the DAAD portal [1].' }],
      });

      const result = await ragSearch('DAAD application');

      expect(result.sources).toHaveLength(1);
      expect(result.sources[0].title).toBe('DAAD Application Guide');
    });

    it('extracts text from nested Lexical nodes', async () => {
      const lexicalContent = {
        root: {
          type: 'root',
          children: [
            {
              type: 'heading',
              children: [{ type: 'text', text: 'Visa Requirements' }],
            },
            {
              type: 'list',
              children: [
                { type: 'listitem', children: [{ type: 'text', text: 'valid passport' }] },
                { type: 'listitem', children: [{ type: 'text', text: 'admission letter' }] },
              ],
            },
          ],
        },
      };

      const mockPosts = [
        {
          _id: 'post2',
          title: 'Visa Checklist',
          slug: 'visa-checklist',
          content: lexicalContent,
          author: { name: 'Frank' },
        },
      ];

      (PostModel.find as jest.Mock).mockReturnValue({
        populate: jest.fn().mockReturnValue({
          lean: jest.fn().mockResolvedValue(mockPosts),
        }),
      });

      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'Bring your passport [1].' }],
      });

      const result = await ragSearch('visa passport requirements');

      expect(result.sources).toHaveLength(1);
      expect(result.sources[0].title).toBe('Visa Checklist');
    });
  });

  describe('matchAgents', () => {
    it('returns empty array when no verified agents exist', async () => {
      (User.find as jest.Mock).mockReturnValue({
        lean: jest.fn().mockResolvedValue([]),
      });

      const result = await matchAgents('Nigeria', 'Computer Science', 'Germany');

      expect(result).toEqual([]);
      expect(mockCreate).not.toHaveBeenCalled();
    });

    it('calls Claude and returns matched agents with scores and reasons', async () => {
      const mockAgents = [
        {
          _id: 'agent1',
          name: 'Fatima Malik',
          username: 'fatima',
          avatar: '',
          country: 'Nigeria',
          fieldOfStudy: 'Computer Science',
          destinationCountry: 'Germany',
          bio: 'Studied CS in Berlin',
          isVerified: true,
          followers: ['u1', 'u2'],
        },
        {
          _id: 'agent2',
          name: 'Chen Wei',
          username: 'chenwei',
          avatar: '',
          country: 'China',
          fieldOfStudy: 'Engineering',
          destinationCountry: 'Canada',
          bio: 'Engineer in Toronto',
          isVerified: true,
          followers: [],
        },
      ];

      (User.find as jest.Mock).mockReturnValue({
        lean: jest.fn().mockResolvedValue(mockAgents),
      });

      mockCreate.mockResolvedValue({
        content: [
          {
            type: 'text',
            text: '[{"index": 0, "score": 95, "reason": "Same country and field of study."}]',
          },
        ],
      });

      const result = await matchAgents('Nigeria', 'Computer Science', 'Germany', 1);

      expect(result).toHaveLength(1);
      expect(result[0].agent.name).toBe('Fatima Malik');
      expect(result[0].score).toBe(95);
      expect(result[0].reason).toBe('Same country and field of study.');
      expect(result[0].agent.followerCount).toBe(2);
    });

    it('returns empty array when Claude response has no valid JSON', async () => {
      (User.find as jest.Mock).mockReturnValue({
        lean: jest.fn().mockResolvedValue([
          { _id: 'a1', name: 'Test', username: 'test', avatar: '', country: 'X', fieldOfStudy: 'Y', destinationCountry: 'Z', bio: '', isVerified: true, followers: [] },
        ]),
      });

      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'I cannot determine matches.' }],
      });

      const result = await matchAgents('X', 'Y', 'Z');

      expect(result).toEqual([]);
    });

    it('respects the limit parameter', async () => {
      const mockAgents = Array.from({ length: 5 }, (_, i) => ({
        _id: `agent${i}`,
        name: `Agent ${i}`,
        username: `agent${i}`,
        avatar: '',
        country: 'Nigeria',
        fieldOfStudy: 'CS',
        destinationCountry: 'Germany',
        bio: '',
        isVerified: true,
        followers: [],
      }));

      (User.find as jest.Mock).mockReturnValue({
        lean: jest.fn().mockResolvedValue(mockAgents),
      });

      mockCreate.mockResolvedValue({
        content: [
          {
            type: 'text',
            text: '[{"index":0,"score":90,"reason":"r"},{"index":1,"score":80,"reason":"r"},{"index":2,"score":70,"reason":"r"}]',
          },
        ],
      });

      const result = await matchAgents('Nigeria', 'CS', 'Germany', 2);

      expect(result).toHaveLength(2);
    });
  });

  describe('studyAbroadAdvisor', () => {
    it('returns the assistant reply text', async () => {
      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'Here is advice about studying in Germany.' }],
      });

      const reply = await studyAbroadAdvisor(
        [{ role: 'user', content: 'Tell me about studying in Germany.' }],
        { country: 'Nigeria', fieldOfStudy: 'Engineering', destinationCountry: 'Germany' }
      );

      expect(reply).toBe('Here is advice about studying in Germany.');
    });

    it('passes all messages in the conversation history to Claude', async () => {
      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'Response.' }],
      });

      const messages = [
        { role: 'user' as const, content: 'What is the cost of living?' },
        { role: 'assistant' as const, content: 'It depends on the city.' },
        { role: 'user' as const, content: 'What about Munich?' },
      ];

      await studyAbroadAdvisor(messages, { country: '', fieldOfStudy: '', destinationCountry: '' });

      const callArgs = mockCreate.mock.calls[0][0];
      expect(callArgs.messages).toHaveLength(3);
      expect(callArgs.messages[2].content).toBe('What about Munich?');
    });

    it('includes user profile context in system prompt', async () => {
      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'Response.' }],
      });

      await studyAbroadAdvisor(
        [{ role: 'user', content: 'Help.' }],
        { country: 'Brazil', fieldOfStudy: 'Medicine', destinationCountry: 'Portugal' }
      );

      const callArgs = mockCreate.mock.calls[0][0];
      expect(callArgs.system).toContain('Brazil');
      expect(callArgs.system).toContain('Medicine');
      expect(callArgs.system).toContain('Portugal');
    });

    it('handles missing profile fields gracefully', async () => {
      mockCreate.mockResolvedValue({
        content: [{ type: 'text', text: 'Response.' }],
      });

      await expect(
        studyAbroadAdvisor(
          [{ role: 'user', content: 'Help.' }],
          { country: '', fieldOfStudy: '', destinationCountry: '' }
        )
      ).resolves.toBe('Response.');
    });
  });
});
