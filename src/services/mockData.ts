import { PortfolioConfig, Project, Experience, GalleryItem, Testimonial, GithubStats } from '../types';

export const DEFAULT_CONFIG: PortfolioConfig = {
  heroLabel: 'Portfolio — 2026',
  heroName1: 'Enzo',
  heroName2: 'Daniela.',
  heroTagline:
    'Frontend Developer & UI/UX Engineer at Great Sierra Development Corporation. Crafting modern React & TypeScript interfaces with shadcn/ui, Material UI, and AI-assisted workflows like Antigravity & Codex.',
  aboutTitle: 'Frontend-focused UI/UX developer crafting tactile, modern web interfaces.',
  aboutText1:
    'Frontend Developer at Great Sierra Development Corporation focused on building responsive, user-friendly React & TypeScript interfaces using modern component libraries like shadcn/ui, Material UI, and Tailwind CSS.',
  aboutText2:
    'I accelerate design-to-code delivery with AI engineering tools like Antigravity, Codex, Claude, and GitHub Copilot. While my day-to-day focus at work is Frontend UI/UX, I still step into backend APIs and databases whenever a project calls for it.',
  badgeText: 'Frontend Dev',
  school: 'STI College Fairview',
  course: 'BS Information Technology',
  graduated: 'July 17, 2026',
  location: 'Caloocan City / QC, PH',
  contactText:
    'Feel free to reach out for frontend collaborations, UI/UX builds, or modern web application inquiries!',
  email: 'parane.enzo@gmail.com',
  profileImg: '/image/gradpic.jpg',
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'proj-sotbt',
    title: 'FinTech Pro — Budget & Salary Tracker',
    description:
      'Minimalist FinTech salary cut-off and daily budget tracker PWA redesigned with the Tarsi Cloud design system, real-time analytics, offline sync, and expense metrics.',
    imageUrl: '/image/sotbt.png',
    liveUrl: 'https://sotbt.vercel.app/',
    githubUrl: 'https://github.com/EnzoDaniela01/Budget-Tracking',
    tags: 'React, TypeScript, Tailwind, PWA, FinTech',
    category: 'react',
    badge: 'Latest',
    sortOrder: 1,
    featured: true,
    highlights: [
      'Redesigned UI following the Tarsi Cloud design system for crisp financial clarity.',
      'Installable Progressive Web App (PWA) with offline-first state persistence.',
      'Real-time salary cut-off tracking, expense breakdowns, and daily budget metrics.',
    ],
  },
  {
    id: 'proj-agents',
    title: '@enzosoti/agents — AI Agent Skills & Personas',
    description:
      'CLI & documentation hub for AI engineering personas and 45+ modular agent skills, featuring preset bundles, package-manager install tabs, and a filterable catalog.',
    imageUrl: '/image/agents.png',
    liveUrl: 'https://agents-pearl-three.vercel.app/',
    githubUrl: 'https://github.com/EnzoDaniela01/agents',
    tags: 'React, TypeScript, Tailwind, AI, CLI',
    category: 'react',
    badge: 'New',
    sortOrder: 2,
    featured: false,
    highlights: [
      'Interactive catalog of 45 AI engineering skills and 5 specialized agent personas.',
      'Multi-package-manager install snippets (npm, npx, yarn, pnpm) and 3-step setup guide.',
      'Dark-themed documentation UI deployed on Vercel with automated GitHub CI/CD.',
    ],
  },
  {
    id: 'proj-2',
    title: 'Grade Calculator',
    description:
      'STI College grading system calculator with local storage persistence, dark mode support, and PDF export functionality.',
    imageUrl: '/image/STI GRADE CALCULATOR.png',
    liveUrl: 'https://grade-calculator-xi.vercel.app/',
    githubUrl: 'https://github.com/EnzoSoti/somethingnew',
    tags: 'JavaScript, CSS3, HTML5, PDF Export',
    category: 'vanilla',
    badge: 'Updated',
    sortOrder: 3,
    featured: false,
    highlights: [
      'Accurate STI College weighted GWA & term grade computation.',
      'Built-in dark mode toggle and one-click PDF grade sheet export.',
      'Zero-backend localStorage persistence for instant student access.',
    ],
  },
  {
    id: 'proj-weather',
    title: 'Weather Dashboard App',
    description:
      'Responsive React & Vite weather dashboard delivering real-time city search, atmospheric metrics (feels like, humidity, wind, pressure), and a 5-day forecast.',
    imageUrl: '/image/weather-app.png',
    liveUrl: 'https://weather-project-react-iota.vercel.app/',
    githubUrl: 'https://github.com/EnzoSoti/weather-project-react',
    tags: 'React, Vite, REST API, CSS3',
    category: 'react',
    badge: 'React',
    sortOrder: 4,
    featured: false,
    highlights: [
      'Fast Vite + React SPA consuming live weather REST APIs.',
      'Dynamic city lookup with temperature, feels-like, humidity, wind, and pressure metrics.',
      'Clean card-based dashboard with 5-day forecast breakdown deployed on Vercel.',
    ],
  },
  {
    id: 'proj-movie',
    title: 'CineStream — Movie Search & Watch',
    description:
      'Dark gold-accented cinema discovery web app featuring instant title search, ratings, and a redesigned modern browsing interface.',
    imageUrl: '/image/cinestream.png',
    liveUrl: 'https://movie-search-six-eta.vercel.app/',
    githubUrl: 'https://github.com/EnzoSoti/Movie-search',
    tags: 'React, JavaScript, REST API, CSS3',
    category: 'react',
    badge: 'React',
    sortOrder: 5,
    featured: false,
    highlights: [
      'Cinema-themed dark & gold UI with instant movie search and discovery.',
      'Real-time movie catalog lookups with poster previews and metadata.',
      'Clean asynchronous API state handling across desktop and mobile viewports.',
    ],
  },
];

export const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: 'exp-gsdc',
    role: 'Frontend Developer (Full-time)',
    company: 'Great Sierra Development Corporation',
    period: 'Jul 2026 — Present',
    logoUrl: '/image/gsdc.jpg',
    bullets: JSON.stringify([
      'Design, develop, and maintain responsive web applications using React, TypeScript, JavaScript, HTML, CSS, and SQL.',
      'Build user-friendly interfaces, develop scalable front-end features, and collaborate with stakeholders to deliver solutions meeting business requirements.',
      'Create automation tools using Python, Google Apps Script, and Google Sheets to streamline workflows, improve data accuracy, and enhance operational efficiency.',
      'Write and optimize SQL queries, troubleshoot system and application issues, document technical processes, and continuously identify opportunities to improve existing systems.',
    ]),
    sortOrder: 1,
  },
  {
    id: 'exp-1',
    role: 'Web Developer Intern | IT Support',
    company: 'Integrated Bar of the Philippines (IBP)',
    period: 'March 2026 — May 2026',
    logoUrl: '/image/ibp logo.png',
    bullets: JSON.stringify([
      'Contributed to the development of a Human Resource Information System (HRIS)',
      'Contributed to the development of an Attendance Monitoring System (AMS)',
      'Assisted in building a Ticketing Management System for internal operations',
      'Streamlined employee and administrative workflows',
      'Provided technical support and system maintenance',
    ]),
    sortOrder: 2,
    images: [
      {
        url: '/image/ibp pic.jpg',
        caption: 'Deployment: ASEAN Summit',
        description: 'Where the real-time attendance tracking system supported delegates.',
      },
      {
        url: '/image/Screenshot 2026-05-13 081804.png',
        caption: 'Attendance Dashboard UI',
        description: 'The live statistics panel built for managing check-ins and registration.',
      },
    ],
  },
  {
    id: 'exp-2',
    role: 'Backend Developer & Team Lead',
    company: 'Online Gym Facility Management System (Capstone)',
    period: 'Aug 2025 — Dec 2025',
    logoUrl: '',
    bullets: JSON.stringify([
      'Developed and structured 20+ backend route modules implementing RESTful APIs for membership management, ecommerce, and payment processing.',
      'Implemented secure equipment tracking, reservations, and customer inquiries using Node.js & Express.js.',
    ]),
    sortOrder: 3,
    images: [
      {
        url: '/image/capstone pic.jpg',
        caption: 'Capstone Defense',
        description: 'With Capstone adviser Rubinado Lubian III, celebrating the project release.',
      },
      {
        url: '/image/landing.png',
        caption: 'Fitworx Landing Portal',
        description: 'The administrative and member login portal interface for Fitworx Gym.',
      },
    ],
  },
  {
    id: 'exp-3',
    role: 'Bachelor of Science in Information Technology (BSIT)',
    company: 'STI College Fairview',
    period: 'July 2026',
    logoUrl: '/image/STI.png',
    bullets: JSON.stringify([
      'Graduated on July 17, 2026, with an emphasis on web development, database management systems, and systems integration.',
      'Completed a 4-year BSIT curriculum focusing on practical application development and software design methodologies.',
    ]),
    sortOrder: 4,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Board Presentation',
    description: 'Presenting the completed HRIS to the IBP Board of Lawyers — the culmination of our internship project.',
    imageUrl: '/image/picture with boards.jpg',
    sortOrder: 1,
  },
  {
    id: 'gal-2',
    title: 'OJT Certificate',
    description: 'Received the official certificate of completion for the On-the-Job Training program at IBP.',
    imageUrl: '/image/picture with certificate.jpg',
    sortOrder: 2,
  },
  {
    id: 'gal-3',
    title: 'With HR Heads',
    description: 'Together with the IBP Human Resources department heads who guided our team throughout the internship.',
    imageUrl: '/image/picture with hr heads.jpg',
    sortOrder: 3,
  },
  {
    id: 'gal-4',
    title: 'With Supervisor',
    description: 'With my OJT supervisor who mentored our team on IT support and web development throughout the program.',
    imageUrl: '/image/picture with supervisor.jpg',
    sortOrder: 4,
  },
  {
    id: 'gal-gsdc-ignite-group-1',
    title: 'GSDC IGNITE: CELEBRATE! — Team Photo',
    description: 'Celebrating Thanksgiving with the Great Sierra Development Corporation team.',
    imageUrl: '/image/gsdc-ignite-celebrate-group-1.jpg',
    sortOrder: 5,
  },
  {
    id: 'gal-gsdc-ignite-portrait',
    title: 'GSDC IGNITE: CELEBRATE! — Evening Portrait',
    description: 'An evening portrait from the GSDC Thanksgiving celebration.',
    imageUrl: '/image/gsdc-ignite-celebrate-portrait.jpg',
    sortOrder: 6,
  },
  {
    id: 'gal-gsdc-ignite-video',
    title: 'GSDC IGNITE: CELEBRATE! — Event Highlights',
    description: 'Highlights from the GSDC Thanksgiving party on November 28, 2026.',
    imageUrl: '/image/gsdc-ignite-celebrate-group-1.jpg',
    videoUrl: '/image/gsdc-ignite-celebrate-2026.mp4',
    sortOrder: 7,
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Rubinado Lubian III',
    role: 'Capstone Adviser / STI Fairview',
    quote: '"Enzo stood out as an exemplary student and team leader during his Capstone project. He demonstrated great responsibility in guiding his team, exceptional problem-solving skills, and a strong commitment to academic excellence. The success of their Capstone system is a testament to his dedication and work ethic."',
    initials: 'RL',
    link: 'https://www.facebook.com/flux.lubian',
    sortOrder: 1,
  },
  {
    id: 'test-2',
    name: 'Norberto Beltran',
    role: 'OJT Supervisor / IBP IT Support',
    quote: '"As a Web Developer Intern, Enzo quickly adapted to our systems at the IBP. He played a critical role in deploying the Attendance Monitoring System at the ASEAN Summit and streamlined key internal workflows."',
    initials: 'NB',
    sortOrder: 2,
  },
];

export const DEFAULT_GITHUB_STATS: GithubStats = {
  repos: '14',
  stars: '5',
  activity: 'Pushed to FinTech Pro & Enzo.Dev-Portfolio: "Update React & TypeScript systems"',
};
