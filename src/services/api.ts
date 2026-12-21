import type {
  AchievementsPayload,
  AssistantChatMessage,
  ContactPayload,
  ContactResponse,
  ProfileData,
  ProjectItem,
} from '../types/portfolio';

async function parseJson<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`) as Error & {
      status?: number;
      fieldErrors?: Record<string, string>;
    };
    error.status = res.status;
    if (data && typeof data === 'object' && 'fieldErrors' in data) {
      error.fieldErrors = (data as { fieldErrors?: Record<string, string> }).fieldErrors;
    }
    throw error;
  }
  return data;
}

export async function fetchProfile(): Promise<ProfileData> {
  const res = await fetch('/api/profile');
  return parseJson<ProfileData>(res);
}

export async function fetchProjects(): Promise<{ projects: ProjectItem[]; total: number }> {
  const res = await fetch('/api/projects');
  return parseJson<{ projects: ProjectItem[]; total: number }>(res);
}

export async function fetchAchievements(): Promise<AchievementsPayload> {
  const res = await fetch('/api/achievements');
  return parseJson<AchievementsPayload>(res);
}

export async function submitContact(payload: ContactPayload): Promise<ContactResponse> {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJson<ContactResponse>(res);
}

export async function fetchAssistantStatus(): Promise<{ available: boolean; model: string }> {
  const res = await fetch('/api/assistant/status');
  return parseJson<{ available: boolean; model: string }>(res);
}

export async function askAssistant(
  question: string,
  history: AssistantChatMessage[]
): Promise<{ reply: string; configured: boolean }> {
  const res = await fetch('/api/assistant', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, history }),
  });
  return parseJson<{ reply: string; configured: boolean }>(res);
}
