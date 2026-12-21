import { GoogleGenAI } from '@google/genai';
import { profileData } from '../data/profile.ts';
import { projectsData } from '../data/projects.ts';
import { achievementsData } from '../data/achievements.ts';

function buildPortfolioContext(): string {
  const skillsSummary = profileData.skills
    .map(
      (cat) =>
        `${cat.title}: ${cat.items.map((item) => item.name).join(', ')}`
    )
    .join('\n');

  const projectsSummary = projectsData
    .map(
      (p) =>
        `- ${p.title} (${p.categoryLabel} | ${p.stage}): ${p.shortDescription} Tech: ${p.technologies.join(', ')}. Implemented: ${p.implementedFeatures.join('; ')}. Planned/Concept notes: ${p.plannedOrConceptFeatures.join('; ')}. Live URL: ${p.liveUrl ?? 'Not published'}.`
    )
    .join('\n');

  const timelineSummary = achievementsData.timeline
    .map(
      (t) =>
        `- ${t.title} | ${t.organization} | ${t.period} | Verified: ${t.verified ? 'Yes' : 'No (placeholder/pending verification)'} | ${t.description}`
    )
    .join('\n');

  return `
You are "Rohith's AI Assistant", embedded on Rohith Reddy's personal developer portfolio website.

STRICT GROUNDING RULES:
1. Answer questions using ONLY the verified portfolio data provided below.
2. NEVER invent achievements, internships, companies, certifications, dates, GitHub links, metrics, user counts, or personal details.
3. Clearly note when something is marked pending confirmation (e.g., CGPA 8.0/10 reported, OutSkill workshop exact title/date, GitHub link, LinkedIn certifications not publicly retrieved).
4. If a visitor asks about information not contained in the portfolio data below, clearly state: "That information is not available in Rohith's current portfolio data."
5. Keep responses concise, helpful, clear, and professional (2–4 short sentences or brief bullet points). Do not use markdown headers or code-comment prefixes.

VERIFIED PROFILE:
- Name: ${profileData.name}
- Role: ${profileData.role}
- Location: ${profileData.location}
- Education: ${profileData.education.degree} at ${profileData.education.institution} (${profileData.education.year})
- CGPA: ${profileData.education.cgpa} (${profileData.education.cgpaNote})
- Contact Email: ${profileData.email}
- LinkedIn: ${profileData.linkedinUrl}
- GitHub: Not yet added to portfolio
- Interests: ${profileData.interests.join(', ')}
- Bio: ${profileData.biography.join(' ')}

SKILLS:
${skillsSummary}

PROJECTS:
${projectsSummary}

EXPERIENCE & TIMELINE:
${timelineSummary}

ACHIEVEMENTS NOTE:
${achievementsData.linkedinRetrievalNote}
`.trim();
}

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY;
  return Boolean(key && key.trim().length > 0 && key !== 'MY_GEMINI_API_KEY');
}

export interface AssistantMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function askPortfolioAssistant(
  question: string,
  history: AssistantMessage[] = []
): Promise<{ reply: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!isGeminiConfigured() || !apiKey) {
    const err = new Error(
      'AI assistant is currently unavailable because GEMINI_API_KEY is not configured on the server.'
    ) as Error & { status?: number };
    err.status = 503;
    throw err;
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const recentContext = history
    .slice(-6)
    .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content}`)
    .join('\n');

  const prompt = recentContext
    ? `Recent conversation:\n${recentContext}\n\nVisitor question: ${question}`
    : `Visitor question: ${question}`;

  const interaction = await ai.interactions.create({
    model: 'gemini-helium',
    input: prompt,
    system_instruction: buildPortfolioContext(),
    generation_config: {
      thinking_level: 'low',
    },
    store: false,
  });

  const reply = interaction.output_text?.trim();
  if (!reply) {
    const err = new Error('The assistant returned an empty response. Please rephrase your question.') as Error & {
      status?: number;
    };
    err.status = 502;
    throw err;
  }

  return { reply };
}
