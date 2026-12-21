import { Router } from 'express';
import crypto from 'node:crypto';
import { createRateLimiter } from '../middleware/rateLimiter.ts';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

// Temporary in-memory storage only (cleared on server restart).
const contactSubmissions: ContactSubmission[] = [];
const MAX_STORED_SUBMISSIONS = 200;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const contactRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 6,
  message: 'Too many submissions in a short period. Please wait a minute and try again.',
});

export const contactRouter = Router();

contactRouter.post('/', contactRateLimiter, (req, res) => {
  const name = sanitizeText(req.body?.name, 120);
  const email = sanitizeText(req.body?.email, 160);
  const subject = sanitizeText(req.body?.subject, 160);
  const message = sanitizeText(req.body?.message, 3000);

  const fieldErrors: Record<string, string> = {};

  if (!name || name.length < 2) {
    fieldErrors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (!subject || subject.length < 3) {
    fieldErrors.subject = 'Please provide a brief subject (at least 3 characters).';
  }
  if (!message || message.length < 10) {
    fieldErrors.message = 'Please write a message of at least 10 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      error: 'Please review the highlighted fields before submitting.',
      fieldErrors,
    });
    return;
  }

  const entry: ContactSubmission = {
    id: crypto.randomUUID(),
    name,
    email,
    subject,
    message,
    submittedAt: new Date().toISOString(),
  };

  contactSubmissions.push(entry);
  if (contactSubmissions.length > MAX_STORED_SUBMISSIONS) {
    contactSubmissions.shift();
  }

  res.status(201).json({
    id: entry.id,
    submittedAt: entry.submittedAt,
    storedTemporarily: true,
    sessionCount: contactSubmissions.length,
    notice:
      'Your message has been recorded temporarily in server memory. No email has been sent, and this record will clear when the server restarts.',
  });
});

// Returns only an anonymous aggregate count (never leaks visitor emails or messages).
contactRouter.get('/status', (_req, res) => {
  res.json({
    storedCount: contactSubmissions.length,
    storageMode: 'in-memory',
  });
});
