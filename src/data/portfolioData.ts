export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  mode?: string;
  highlights: string[];
}

export interface FreelanceItem {
  id: string;
  role: string;
  client: string;
  period: string;
  description: string;
  url: string;
  urlLabel: string;
  image: string;
  imageAlt: string;
  scope: string[];
}

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI & ML' | 'Core & Tools';

export interface ProjectLink {
  label: string;
  href: string;
  type: 'live' | 'github';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  category: Exclude<ProjectCategory, 'All'>;
  links: ProjectLink[];
}

export interface SkillGroup {
  id: string;
  title: string;
  iconKey: 'languages' | 'frameworks' | 'databases' | 'devops' | 'core';
  items: string[];
}

export interface LeadershipItem {
  id: string;
  title: string;
  organization: string;
  period?: string;
  category: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Freelance', href: '#freelance' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_developer_workspace_1796656008766.jpg',
  alt: 'Dark-toned software engineering desk setup illuminated with cool cobalt rim lighting',
};

export const PROFILE = {
  name: 'Lakshit Goyal',
  location: 'Panipat, Haryana, India',
  tagline: 'Full-Stack Developer | Building web products for real users',
  intro:
    'Software engineering student (B.Tech Information Technology, 3rd Year, CGPA 8.88) at Maharaja Agrasen Institute of Technology, Rohini. Experienced in Next.js, React, Node.js, and SQL/NoSQL databases. Currently seeking Software Development Engineering internships.',
  resumeHref: '/resume.pdf',
  email: 'lakshitgoyal111@gmail.com',
  phone: '+91-7988957703',
  phoneHref: 'tel:+917988957703',
  linkedin: 'https://linkedin.com/in/lakshitgoyal1726',
  github: 'https://github.com/lakshitgoyal',
};

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a software engineering student and full-stack web developer based in Panipat, Haryana, who enjoys building end-to-end products from the ground up. From structuring relational and NoSQL database schemas and designing resilient backend APIs to crafting responsive, accessible frontends and managing cloud deployments, I focus on shipping practical software that serves real users reliably.',
  "Beyond web engineering, I am deeply interested in cloud computing, applied AI/ML, generative AI integrations, and open-source collaboration—including contributing through GirlScript Summer of Code '26. I am currently looking for Software Development Engineering and cloud internships where I can contribute to production systems and continue growing alongside strong engineering teams.",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'quicktoolsnitch',
    role: 'Software Development Intern',
    organization: 'QuickToolSnitch Technologies',
    period: 'Dec 2025 – Feb 2026',
    mode: 'Hybrid',
    highlights: [
      'Shipped 8+ full-stack features using Next.js, TypeScript, and Node.js, cutting page load time by 30%.',
      'Designed PostgreSQL schemas for 5 services, reducing duplicate and null-field errors by 40%.',
      'Rolled out AI coding tools (Codex, Claude) across a team of 6, cutting feature delivery time from 2 weeks to 9 days.',
      'Deployed 3 production apps on Vercel with CI/CD, maintaining 99.5% uptime.',
    ],
  },
  {
    id: 'ibm-skillsbuild',
    role: 'Virtual AI/ML Intern',
    organization: 'IBM SkillsBuild',
    period: 'Jan 2026 – Feb 2026',
    mode: 'Remote',
    highlights: [
      'Built and evaluated ML models in Python on real-world datasets through guided projects.',
    ],
  },
  {
    id: 'acetians',
    role: 'Digital Transformation Associate Intern',
    organization: 'Acetians Technologies Pvt. Ltd.',
    period: 'Jun 2026 – Aug 2026',
    highlights: [
      'Connected with 300+ clients through calls, emails, and messages, and presented four products (Custom Web Development, AI Humanoid Robotics Bootcamp, ERP platform for educational institutes, Microsoft 365 and Data Analysis Training) through online demos and follow-ups.',
    ],
  },
];

export const FREELANCE_PROJECTS: FreelanceItem[] = [
  {
    id: 'champion-cricket-league',
    role: 'Freelance Web Developer',
    client: 'Champion Cricket League',
    period: 'Aug 2026 – Present',
    description:
      "Built a full-stack platform for talent scouting, state-wise trials, player registration, team rosters, and selection, replacing the client's legacy site. Live and used daily by registered players. Ongoing development contract with monthly maintenance.",
    url: 'https://www.championcricketleague.com',
    urlLabel: 'championcricketleague.com',
    image: '/src/assets/images/freelance_cricket_platform_1796656013736.jpg',
    imageAlt: 'Floodlit cricket stadium pitch at dusk representing the Champion Cricket League platform',
    scope: ['Full-Stack Platform', 'Player Registration & Rosters', 'Ongoing Monthly Maintenance'],
  },
  {
    id: 'room-papa',
    role: 'Freelance Web Developer',
    client: 'High Adventures Pvt. Ltd. – Room Papa',
    period: 'Dec 2026 – Present',
    description:
      'Built and launched a live accommodation booking platform for hotels, apartments, and vacation rentals. Ongoing development contract with monthly maintenance.',
    url: 'https://www.roompapa.com',
    urlLabel: 'roompapa.com',
    image: '/src/assets/images/freelance_roompapa_stays_1796656010913.jpg',
    imageAlt: 'Contemporary glass boutique hotel and pool at twilight representing the Room Papa booking platform',
    scope: ['Booking Platform', 'Hotels & Vacation Rentals', 'Ongoing Monthly Maintenance'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecosort',
    title: 'EcoSort',
    subtitle: 'Smart Waste Material Classifier',
    description:
      'Identifies waste materials from a photo and provides region-aware recycling and disposal guidance.',
    tags: ['[TECH STACK PLACEHOLDER]'],
    category: 'AI & ML',
    links: [
      {
        label: 'Live Demo',
        href: 'https://eco-sort-livid.vercel.app',
        type: 'live',
      },
    ],
  },
  {
    id: 'study-buddy',
    title: 'AI Powered Study Buddy',
    subtitle: 'Real-Time Gemini Q&A Assistant',
    description:
      'Full-stack AI study assistant with a FastAPI backend and React frontend, integrating the Gemini API for real-time Q&A, with user authentication and cloud deployment.',
    tags: ['React', 'Tailwind CSS', 'FastAPI', 'Vercel'],
    category: 'Full-Stack',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/lakshitgoyal/Your-Study-Buddy',
        type: 'github',
      },
    ],
  },
  {
    id: 'fakecheck',
    title: 'FakeCheck',
    subtitle: 'Fake News Detection Platform',
    description:
      'End-to-end ML/NLP pipeline for fake news classification, with a React frontend and Node.js backend for real-time predictions.',
    tags: ['React.js', 'Node.js', 'ML', 'NLP'],
    category: 'Full-Stack',
    links: [],
  },
  {
    id: 'programmer-buddy',
    title: 'Programmer Buddy',
    subtitle: 'Chrome Extension',
    description:
      'An AI-powered Chrome extension that helps users solve programming problems with personalized, step-by-step hints rather than direct answers.',
    tags: ['JavaScript', 'Chrome Extension API'],
    category: 'Core & Tools',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/lakshitgoyal/Programmer-Buddy---Chrome-Extension',
        type: 'github',
      },
    ],
  },
  {
    id: 'cogniplex',
    title: 'Cogniplex AI Bot',
    subtitle: 'Conversational Python Bot',
    description:
      'Python-based AI bot built to automate interactive queries and conversational workflows.',
    tags: ['Python'],
    category: 'AI & ML',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/lakshitgoyal/Cogniplex-AI-Bot',
        type: 'github',
      },
    ],
  },
  {
    id: 'python-analytics',
    title: 'Python Analytics Projects',
    subtitle: 'Five Data Analytics Case Studies',
    description:
      'Collection of five Python data analytics projects focused on dataset exploration, cleaning, and analytical insights.',
    tags: ['Python'],
    category: 'AI & ML',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/lakshitgoyal/python-analytics-projects',
        type: 'github',
      },
    ],
  },
  {
    id: 'cpp-js-foundations',
    title: 'Tic-Tac-Toe (C++) & Quiz App (JS)',
    subtitle: 'Core Programming Projects',
    description:
      'Two foundational interactive projects: a console-based Tic-Tac-Toe game written in C++ and a browser-based Quiz App built with JavaScript.',
    tags: ['C++', 'JavaScript'],
    category: 'Core & Tools',
    links: [
      {
        label: 'Tic-Tac-Toe',
        href: 'https://github.com/lakshitgoyal/tic-tac-toe-cpp',
        type: 'github',
      },
      {
        label: 'Quiz App',
        href: 'https://github.com/lakshitgoyal/quiz-app',
        type: 'github',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    iconKey: 'languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'HTML', 'CSS', 'SQL', 'C++'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    iconKey: 'frameworks',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'FastAPI', 'Django', 'Flask'],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconKey: 'databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    id: 'devops',
    title: 'Tools & DevOps',
    iconKey: 'devops',
    items: ['Git', 'GitHub', 'CI/CD', 'Vercel', 'Render', 'REST APIs'],
  },
  {
    id: 'core',
    title: 'Computer Science & AI',
    iconKey: 'core',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Computer Networks',
      'OS',
      'ML/NLP fundamentals',
      'LLM integration (LangChain, RAG)',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Tech, Information Technology',
  standing: '3rd Year, 5th Semester',
  institution: 'Maharaja Agrasen Institute of Technology',
  location: 'Rohini, New Delhi',
  period: '2024 – 2028',
  cgpa: '8.88',
};

export const LEADERSHIP_AND_ACTIVITIES: LeadershipItem[] = [
  {
    id: 'rnd-cell',
    title: 'Student Coordinator',
    organization: 'Research and Development Cell, MAIT',
    period: '2026 – Ongoing',
    category: 'Campus Leadership',
  },
  {
    id: 'csi-innowave',
    title: 'Technical Executive',
    organization: 'CSI-INNOWAVE: The Technocultural Society of MAIT',
    period: '2024 – 2026',
    category: 'Technical Society',
  },
  {
    id: 'forage-simulations',
    title: 'Forage Job Simulations',
    organization:
      'Deloitte & Tata (Data Analyst), Mastercard & Tata (Cybersecurity Analyst), AWS (Solutions Architect)',
    category: 'Industry Simulations',
  },
  {
    id: 'hackathons',
    title: 'Hackathon Participant',
    organization: 'Yellow Hackathon 2025 (BizThon x IIT Delhi) and GenAI Exchange Hackathon (Google Cloud)',
    category: 'Competitions',
  },
];
