export const projectCategories = [
  {
    id: 'real-world',
    label: 'Real-World Project',
    description:
      'Production-oriented platform contribution focused on functional validation and quality assurance.',
  },
  {
    id: 'major-personal',
    label: 'Major Personal Projects',
    description:
      'Full-stack mobile and AI-integrated applications architected and developed from the ground up.',
  },
  {
    id: 'ai-personal',
    label: 'AI Personal Projects',
    description:
      'Applied generative AI utilities and conversational workflows built with modern LLM APIs.',
  },
];

export const projectsData = [
  {
    id: 'yuvasathi',
    groupId: 'real-world',
    title: 'Yuvasathi Youth Employment Portal',
    badge: 'Real-World Project',
    status: 'Production Platform · QA & Validation',
    visualKey: 'yuvasathi',
    screenshot: '', // Optional: add path to a real screenshot (e.g. '/screenshots/yuvasathi.png')
    description:
      'A real-world employment platform designed to connect job seekers, employers and administrators through an integrated digital ecosystem.',
    contribution:
      'Functional testing, test-case preparation and execution, workflow validation, bug identification, reporting and verification across job seeker, employer, and administrative flows.',
    featuresLabel: 'Validated Platform Modules',
    features: [
      'Job seeker registration and profile management',
      'Skill-based job matching',
      'Job search and application workflows',
      'Employer registration and document verification',
      'Candidate matching and applicant management',
      'Resume builder',
      'Learning courses and certifications',
      'Application status notifications through SMS and email',
    ],
    techStack: [],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'careerverse-ai',
    groupId: 'major-personal',
    title: 'CareerVerse AI',
    badge: 'Major Personal Project',
    status: 'In Active Development',
    visualKey: 'careerverse',
    screenshot: '',
    description:
      'An AI-powered career guidance platform designed to help students discover suitable career paths through personalized guidance and AI-powered mentoring.',
    contribution:
      'Designed and built the mobile application architecture, initial user onboarding screens, FastAPI backend endpoints, SQLite data layer, and LLM-powered career mentoring workflows.',
    featuresLabel: 'Core & Planned Features',
    features: [
      'Student profiles and education stage onboarding',
      'Personalized career guidance',
      'AI career mentoring chatbot',
      'Career exploration, roadmaps and progress tracking',
    ],
    techStack: [
      'React Native',
      'Expo',
      'Python',
      'FastAPI',
      'SQLite',
      'LLM Integration',
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'vedan',
    groupId: 'major-personal',
    title: 'VEDAN',
    badge: 'Major Personal Project',
    status: 'In Active Development',
    visualKey: 'vedan',
    screenshot: '',
    description:
      'An AI-powered gamified fitness application that connects real-world physical training with virtual progression.',
    contribution:
      'Designed the gamified workout loop (missions, XP progression, and hunter ranks) and built the React Native + FastAPI foundation alongside AI/ML exercise tracking integrations.',
    implementedFeatures: [
      'Fitness missions',
      'XP progression',
      'Hunter ranks and gamification',
    ],
    inDevelopmentFeatures: [
      'AI-based exercise recognition',
      'Posture analysis',
      'Repetition counting',
    ],
    techStack: [
      'React Native',
      'Expo',
      'Python',
      'FastAPI',
      'AI/ML Integrations',
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'ai-meeting-intelligence-assistant',
    groupId: 'ai-personal',
    title: 'AI Meeting Intelligence Assistant',
    badge: 'AI Personal Project',
    status: 'Completed Personal Project',
    visualKey: 'meeting-ai',
    screenshot: '',
    description:
      'A personal AI-powered application that transforms meeting transcripts into structured and actionable insights.',
    contribution:
      'Built the complete Streamlit interface and Python pipeline integrating the Gemini API with strict Pydantic output schemas for reliable, structured extraction.',
    featuresLabel: 'Key Features',
    features: [
      'Automated meeting summaries',
      'Decisions and key discussion points',
      'Action items with assigned owners and deadlines',
      'Blockers and risks identification',
      'Follow-up questions',
    ],
    techStack: ['Python', 'Gemini API', 'Streamlit', 'Pydantic'],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'ai-assistant-chatbot',
    groupId: 'ai-personal',
    title: 'AI Assistant & Chatbot',
    badge: 'AI Personal Project',
    status: 'Personal AI Project',
    visualKey: 'chatbot',
    screenshot: '',
    description:
      'A conversational AI assistant designed to answer user queries, guide multi-step workflows, and deliver structured responses using modern large language models.',
    contribution:
      'Implemented prompt engineering patterns, conversational context handling, and backend API integration to support clear, guided user interactions.',
    featuresLabel: 'Key Capabilities',
    features: [
      'Context-aware conversational responses',
      'Structured prompt engineering workflows',
      'Guided query resolution and assistance',
      'Modular LLM API integration',
    ],
    techStack: ['Python', 'Generative AI', 'LLMs', 'Prompt Engineering', 'REST APIs'],
    githubUrl: '',
    demoUrl: '',
  },
];
