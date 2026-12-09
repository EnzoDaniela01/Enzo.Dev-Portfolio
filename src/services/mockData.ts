import { PortfolioConfig, Project, Experience, GalleryItem, Testimonial, GithubStats } from '../types';
import portfolioDefaults from '../data/portfolio-defaults.json';

export const DEFAULT_CONFIG: PortfolioConfig = portfolioDefaults.config;
export const DEFAULT_PROJECTS: Project[] = portfolioDefaults.projects;
export const DEFAULT_EXPERIENCES: Experience[] = portfolioDefaults.experiences;
export const DEFAULT_GALLERY: GalleryItem[] = portfolioDefaults.gallery;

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
