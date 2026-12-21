export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  category: 'AI Applications' | 'Full-Stack' | 'Business Web' | 'Concepts';
  categoryLabel: string;
  stage: 'Hackathon / Live Prototype' | 'Implemented Application' | 'Business Application' | 'Application Concept';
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

export const projectsData: ProjectItem[] = [
  {
    id: 'tracemind',
    slug: 'tracemind',
    index: '01',
    title: 'TraceMind',
    category: 'AI Applications',
    categoryLabel: 'AI-Powered Application · Hackathon Project',
    stage: 'Hackathon / Live Prototype',
    shortDescription:
      'An AI-powered project developed using Google AI Studio, focusing on an intelligent user experience paired with backend data storage and retrieval.',
    fullDescription:
      'TraceMind was built as an AI-focused hackathon project exploring how generative AI interfaces can pair cleanly with structured backend storage and retrieval workflows. Developed with Google AI Studio and the Gemini API, the project emphasizes clear interaction design and responsive full-stack communication.',
    imageUrl: '/src/assets/images/project_tracemind_1797834789227.jpg',
    technologies: ['React.js', 'Google AI Studio', 'Gemini API', 'Backend Development'],
    implementedFeatures: [
      'AI-powered interactive experience built with Google AI Studio and Gemini API',
      'Backend data storage and retrieval workflow supporting application state',
      'Published prototype accessible online via AI Studio link',
    ],
    plannedOrConceptFeatures: [
      'Detailed technical architecture write-up pending addition',
      'Public source repository link pending verification',
    ],
    architectureNote:
      'React frontend paired with Gemini API integration and backend retrieval layer prototyped in Google AI Studio.',
    liveUrl: 'https://tracemind-1.ai.studio',
    githubUrl: null,
    githubNote: 'Repository URL not yet linked — update in server/data/projects.ts.',
    featured: true,
  },
  {
    id: 'ai-resume-analyzer',
    slug: 'ai-resume-analyzer',
    index: '02',
    title: 'AI Resume Analyzer',
    category: 'Full-Stack',
    categoryLabel: 'AI / Full-Stack Development',
    stage: 'Implemented Application',
    shortDescription:
      'An intelligent resume analysis application that compares uploaded resumes against job descriptions and presents ATS-oriented feedback through an interactive dashboard.',
    fullDescription:
      'Built to bridge job descriptions and candidate resumes, AI Resume Analyzer accepts an uploaded resume and target role description, processes the comparison via Gemini 2.5 Flash API through a Node.js backend, and surfaces structured ATS-oriented analysis inside an interactive React dashboard. No persistent database is used.',
    imageUrl: '/src/assets/images/project_resume_analyzer_1797834791789.jpg',
    technologies: ['React.js', 'Node.js', 'Gemini 2.5 Flash API'],
    implementedFeatures: [
      'Resume file upload workflow',
      'Job description input panel',
      'Automated resume and job description comparison analysis',
      'ATS-oriented interactive dashboard presentation',
    ],
    plannedOrConceptFeatures: [
      'Public production deployment URL pending addition',
      'Exportable analysis summary report (optional future enhancement)',
    ],
    architectureNote:
      'Stateless Node.js backend with temporary in-memory handling; zero external persistent database required.',
    liveUrl: null,
    githubUrl: null,
    githubNote: 'Repository URL not yet linked — update in server/data/projects.ts.',
    featured: true,
  },
  {
    id: 'nikhil-brother-jewellery',
    slug: 'nikhil-brother-jewellery',
    index: '03',
    title: 'Nikhil and Brother Jewellery',
    category: 'Business Web',
    categoryLabel: 'Business Web Application',
    stage: 'Business Application',
    shortDescription:
      'A jewellery-focused web application built to support appointment management, daily gold price information, and a domain-tailored interface.',
    fullDescription:
      'Designed specifically for a jewellery business context, this application combines appointment management workflows with daily gold price display inside a clean, jewellery-oriented interface. Select capabilities integrate the Gemini API where implemented.',
    imageUrl: '/src/assets/images/project_jewellery_app_1797834792097.jpg',
    technologies: ['React.js', 'Node.js', 'Gemini API'],
    implementedFeatures: [
      'Appointment management workflow',
      'Daily gold price display layout',
      'Jewellery-oriented customer interface',
      'Gemini-powered capabilities where implemented',
    ],
    plannedOrConceptFeatures: [
      'Live deployment link and confirmed production metrics not claimed',
      'Automated external bullion rate feed integration (if not already connected)',
    ],
    architectureNote:
      'React frontend and Node.js backend designed for business presentation and customer appointment workflows.',
    liveUrl: null,
    githubUrl: null,
    githubNote: 'Repository URL not yet linked — update in server/data/projects.ts.',
    featured: false,
  },
  {
    id: 'reddy-loans',
    slug: 'reddy-loans',
    index: '04',
    title: 'Reddy Loans',
    category: 'Concepts',
    categoryLabel: 'Financial Services Web Application',
    stage: 'Application Concept',
    shortDescription:
      'A loan management application concept designed to support customer status tracking, loan details, and CIBIL-oriented eligibility workflows.',
    fullDescription:
      'Reddy Loans explores structured workflows for financial services interfaces—organizing customer information, loan application statuses, and CIBIL-oriented eligibility checks with temporary in-memory data storage. Presented transparently as an application concept built with Google AI Studio.',
    imageUrl: '/src/assets/images/project_reddy_loans_1797834792106.jpg',
    technologies: ['React.js', 'Node.js', 'Google AI Studio'],
    implementedFeatures: [
      'Customer status management views',
      'Loan-related information structure',
      'CIBIL-oriented eligibility workflow prototype',
      'Temporary in-memory data handling',
    ],
    plannedOrConceptFeatures: [
      'Concept application — not a live lending platform or credit bureau integration',
      'Persistent backend storage and formal compliance review required for production',
    ],
    architectureNote:
      'Prototype architecture using temporary memory for customer and eligibility workflow exploration.',
    liveUrl: null,
    githubUrl: null,
    githubNote: 'Repository URL not yet linked — update in server/data/projects.ts.',
    featured: false,
  },
];
