import { Router } from 'express';
import {
  askPortfolioAssistant,
  isGeminiConfigured,
  type AssistantMessage,
} from '../services/gemini.service.ts';
import { createRateLimiter } from '../middleware/rateLimiter.ts';

const assistantRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 12,
  message: 'Please wait a moment before asking another question.',
});

export const assistantRouter = Router();

assistantRouter.get('/status', (_req, res) => {
  res.json({
    available: isGeminiConfigured(),
    model: 'gemini-helium',
  });
});

assistantRouter.post('/', assistantRateLimiter, async (req, res, next) => {
  try {
    if (!isGeminiConfigured()) {
      res.status(503).json({
        error:
          'Ask Rohith’s AI Assistant is currently disabled because GEMINI_API_KEY is not configured in the server environment.',
        configured: false,
      });
      return;
    }

    const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    if (!rawQuestion) {
      res.status(400).json({ error: 'Please enter a question to ask the assistant.' });
      return;
    }
    if (rawQuestion.length > 600) {
      res.status(400).json({ error: 'Please keep your question under 600 characters.' });
      return;
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const history: AssistantMessage[] = rawHistory
      .filter(
        (item: unknown): item is { role: 'user' | 'assistant'; content: string } =>
          Boolean(
            item &&
              typeof item === 'object' &&
              ((item as { role?: unknown }).role === 'user' ||
                (item as { role?: unknown }).role === 'assistant') &&
              typeof (item as { content?: unknown }).content === 'string'
          )
      )
      .slice(-6)
      .map((item: { role: 'user' | 'assistant'; content: string }) => ({
        role: item.role,
        content: item.content.trim().slice(0, 800),
      }));

    const result = await askPortfolioAssistant(rawQuestion, history);
    res.json({
      reply: result.reply,
      configured: true,
    });
  } catch (err) {
    next(err);
  }
});
