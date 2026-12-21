import { Router } from 'express';
import { profileData } from '../data/profile.ts';
import { projectsData } from '../data/projects.ts';
import { achievementsData } from '../data/achievements.ts';
import { isGeminiConfigured } from '../services/gemini.service.ts';

export const portfolioRouter = Router();

portfolioRouter.get('/profile', (_req, res) => {
  res.json({
    ...profileData,
    assistantAvailable: isGeminiConfigured(),
  });
});

portfolioRouter.get('/projects', (_req, res) => {
  res.json({
    projects: projectsData,
    total: projectsData.length,
  });
});

portfolioRouter.get('/achievements', (_req, res) => {
  res.json(achievementsData);
});
