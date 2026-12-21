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

export const profileData: ProfileData = {
  name: 'Rohith Reddy',
  monogram: 'RR',
  role: 'AI & Full-Stack Developer',
  rolesRotation: [
    'AI Developer',
    'Full-Stack Developer',
    'React Developer',
    'Technology Enthusiast',
  ],
  location: 'Hyderabad, India',
  headline: 'Building Intelligent Experiences Through Code.',
  introduction:
    "Hi, I'm Rohith Reddy — an AI & Data Science engineering student passionate about building intelligent applications, modern web experiences and practical AI-powered solutions.",
  currentFocus:
    'Currently exploring applied AI, modern web technologies, and intelligent application architecture.',
  email: 'amireddyrohith@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/rohith-reddy-7797b5340/',
  githubUrl: null,
  githubNote: 'Add verified GitHub profile URL in server/data/profile.ts before publishing.',
  resumePath: '/Rohith_Reddy_Resume.pdf',
  resumeAvailable: false,
  avatarUrl: '/src/assets/images/rohith_studio_portrait_1797835428650.jpg',
  avatarNote:
    'Studio portrait generated from your uploaded photo with the outdoor background removed.',
  education: {
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    institution: 'Sri Indu College of Engineering & Technology',
    year: 'Third-year engineering student',
    cgpa: '8.0 / 10',
    cgpaNote: 'Reported — confirm exact cumulative figure before publishing.',
  },
  biography: [
    'I am a third-year B.Tech student specializing in Artificial Intelligence and Data Science at Sri Indu College of Engineering & Technology in Hyderabad. My work sits at the intersection of modern web engineering and applied generative AI.',
    'Rather than stopping at theoretical coursework, I focus on building practical full-stack applications—combining React frontends, structured Node.js and Express APIs, and Google Gemini capabilities to turn ideas into responsive, usable tools.',
    'I care about clean interfaces, reliable architecture, and transparent engineering. Every project and record on this portfolio distinguishes between implemented functionality and ongoing concepts as my body of work grows.',
  ],
  interests: [
    'Artificial Intelligence',
    'Full-Stack Web Development',
    'Machine Learning',
    'Generative AI',
    'Building Real-World Applications',
  ],
  verifiedStats: [
    {
      label: 'Documented Projects',
      value: '04',
      detail: 'Initial portfolio entries across AI and web',
    },
    {
      label: 'Academic Standing',
      value: 'Year 3',
      detail: 'B.Tech AI & Data Science',
    },
    {
      label: 'Reported CGPA',
      value: '8.0/10',
      detail: 'Pending final transcript confirmation',
    },
    {
      label: 'Base Location',
      value: 'Hyderabad',
      detail: 'Telangana, India',
    },
  ],
  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      description: 'Core languages used across coursework, problem-solving, and web applications.',
      items: [
        { name: 'Python', status: 'Verified', note: 'AI & Data Science coursework' },
        { name: 'Java', status: 'Verified', note: 'Core programming & OOP' },
        { name: 'JavaScript', status: 'Verified', note: 'Full-stack web development (ES6+)' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      description: 'Component-driven interfaces focused on clarity, responsiveness, and motion.',
      items: [
        { name: 'React.js', status: 'Verified', note: 'Single-page applications & hooks' },
        { name: 'HTML5', status: 'Verified', note: 'Semantic accessible markup' },
        { name: 'CSS3', status: 'Verified', note: 'Responsive layouts & styling' },
        { name: 'Tailwind CSS', status: 'Verified', note: 'Utility-first design systems' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      description: 'Structured REST APIs, request validation, and in-memory application state.',
      items: [
        { name: 'Node.js', status: 'Verified', note: 'Server-side JavaScript runtime' },
        { name: 'Express.js', status: 'Verified', note: 'REST APIs & middleware pipelines' },
        { name: 'REST APIs', status: 'Verified', note: 'Resource design & JSON contracts' },
      ],
    },
    {
      id: 'ai',
      title: 'AI & Development',
      description: 'Integrating generative AI workflows cleanly through server-side tooling.',
      items: [
        { name: 'Google Gemini API', status: 'Verified', note: 'Server-side AI integration' },
        { name: 'Generative AI', status: 'Verified', note: 'Prompt design & assistant flows' },
        { name: 'Google AI Studio', status: 'Verified', note: 'Rapid prototyping & iteration' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      description: 'Daily workflow tools for version control, collaboration, and editing.',
      items: [
        { name: 'Git', status: 'Verified', note: 'Version control fundamentals' },
        { name: 'GitHub', status: 'Verified', note: 'Source hosting & collaboration' },
        { name: 'VS Code', status: 'Verified', note: 'Primary development environment' },
      ],
    },
  ],
};
