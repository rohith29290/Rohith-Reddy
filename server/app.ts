import express from 'express';
import { portfolioRouter } from './routes/portfolio.routes.ts';
import { contactRouter } from './routes/contact.routes.ts';
import { assistantRouter } from './routes/assistant.routes.ts';
import { errorHandler } from './middleware/errorHandler.ts';

export function createApiApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  // Minimal security headers for API responses
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use('/api', portfolioRouter);
  app.use('/api/contact', contactRouter);
  app.use('/api/assistant', assistantRouter);

  app.use('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use(errorHandler);

  return app;
}
