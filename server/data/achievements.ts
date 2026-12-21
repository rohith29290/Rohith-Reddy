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

export const achievementsData: AchievementsPayload = {
  linkedinUrl: 'https://www.linkedin.com/in/rohith-reddy-7797b5340/',
  linkedinRetrievalStatus: 'unavailable',
  linkedinRetrievalNote:
    'Automated access to LinkedIn profile details was not publicly indexed during build. No certifications, employers, or dates have been fabricated. Use the editable slots below or add verified records directly.',
  timeline: [
    {
      id: 'edu-btech',
      period: 'Current · Year 3',
      title: 'B.Tech in Artificial Intelligence and Data Science',
      organization: 'Sri Indu College of Engineering & Technology',
      type: 'Education',
      verified: true,
      description:
        'Pursuing undergraduate engineering coursework focused on AI, data science, programming fundamentals (Python, Java, JavaScript), and applied software development. Reported CGPA: 8.0/10 (confirm before publishing).',
    },
    {
      id: 'hack-tracemind',
      period: 'Date Pending',
      title: 'TraceMind — AI Hackathon Project',
      organization: 'Hackathon / Google AI Studio',
      type: 'Hackathon',
      verified: true,
      description:
        'Developed an AI-powered project using Google AI Studio and the Gemini API focusing on intelligent user experience and backend data storage/retrieval. Add exact hackathon name and date.',
    },
    {
      id: 'workshop-outskill',
      period: 'Date Pending Verification',
      title: 'OutSkill AI Workshop (Exact Title Pending Verification)',
      organization: 'OutSkill',
      type: 'Workshop',
      verified: false,
      description:
        'Referenced workshop participation. Confirm exact workshop title, completion date, and credential ID before publishing.',
    },
    {
      id: 'exp-placeholder',
      period: 'Editable Placeholder',
      title: 'Add Internship, Volunteer, or Club Leadership Role',
      organization: 'Organization Name Pending',
      type: 'Placeholder',
      verified: false,
      description:
        'No employment history or internship completions have been fabricated. Replace this entry in server/data/achievements.ts once verified.',
    },
  ],
  records: [
    {
      id: 'rec-outskill',
      title: 'OutSkill AI Workshop — Confirm Exact Title',
      issuer: 'OutSkill',
      date: 'Date pending confirmation',
      category: 'Workshop',
      verified: false,
      verificationNote:
        'Placeholder pending confirmation of exact certificate title, issue date, and credential URL.',
      credentialUrl: null,
      imageUrl: null,
    },
    {
      id: 'rec-tracemind',
      title: 'TraceMind Hackathon Build',
      issuer: 'Event name pending confirmation',
      date: 'Date pending confirmation',
      category: 'Hackathon',
      verified: true,
      verificationNote:
        'Project prototype exists at tracemind-1.ai.studio. Add event organizer and placement details if applicable.',
      credentialUrl: 'https://tracemind-1.ai.studio',
      imageUrl: null,
    },
    {
      id: 'rec-cert-slot-1',
      title: 'Certification Slot — Add Title',
      issuer: 'Issuing Organization Pending',
      date: 'Issue date pending',
      category: 'Certification',
      verified: false,
      verificationNote:
        'Editable slot for a verified certification imported manually from LinkedIn.',
      credentialUrl: null,
      imageUrl: null,
    },
    {
      id: 'rec-volunteer-slot',
      title: 'Volunteer or Technical Activity Slot',
      issuer: 'College / Community Pending',
      date: 'Date pending',
      category: 'Volunteer',
      verified: false,
      verificationNote:
        'Editable slot for technical club roles, seminar presentations, or volunteer work.',
      credentialUrl: null,
      imageUrl: null,
    },
  ],
};
