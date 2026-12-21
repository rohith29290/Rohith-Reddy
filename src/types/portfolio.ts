export interface SkillItem {
  name: string;
  status: 'Verified' | 'Learning' | 'Editable';
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface VerifiedStat {
  label: string;
  value: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  rolesRotation: string[];
  location: string;
  headline: string;
  introduction: string;
  currentFocus: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string | null;
  githubNote: string;
  resumePath: string;
  resumeAvailable: boolean;
  avatarUrl: string | null;
  avatarNote: string;
  assistantAvailable?: boolean;
  education: {
    degree: string;
    institution: string;
    year: string;
    cgpa: string;
    cgpaNote: string;
  };
  biography: string[];
  interests: string[];
  verifiedStats: VerifiedStat[];
  skills: SkillCategory[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  category: 'AI Applications' | 'Full-Stack' | 'Business Web' | 'Concepts';
  categoryLabel: string;
  stage:
    | 'Hackathon / Live Prototype'
    | 'Implemented Application'
    | 'Business Application'
    | 'Application Concept';
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  technologies: string[];
  implementedFeatures: string[];
  plannedOrConceptFeatures: string[];
  architectureNote: string;
  liveUrl: string | null;
  githubUrl: string | null;
  githubNote: string;
  featured: boolean;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'Education' | 'Workshop' | 'Hackathon' | 'Placeholder';
  verified: boolean;
  description: string;
}

export interface AchievementRecord {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Certification' | 'Workshop' | 'Hackathon' | 'Academic' | 'Volunteer';
  verified: boolean;
  verificationNote: string;
  credentialUrl: string | null;
  imageUrl: string | null;
}

export interface AchievementsPayload {
  linkedinUrl: string;
  linkedinRetrievalStatus: 'unavailable';
  linkedinRetrievalNote: string;
  timeline: TimelineEntry[];
  records: AchievementRecord[];
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  id: string;
  submittedAt: string;
  storedTemporarily: boolean;
  sessionCount: number;
  notice: string;
}

export interface AssistantChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
