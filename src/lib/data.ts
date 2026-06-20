import fortuneFindersImage from '$lib/assets/images/fortuneFinders.png';
import semantixImage from '$lib/assets/images/semantix.png';
import STEMploreImage from "$lib/assets/images/STEMplore.png";

export type Update = {
  date: string;
  title: string;
  body: string;
};

export type Project = {
  date: string;
  title: string;
  summary: string;
  href: string;
  label: string;
  image: string;
  alt: string;
};

export type FocusItem = {
  label: string;
  value: string;
};

export const focusItems: FocusItem[] = [
  { label: 'Building', value: 'AI tools, cloud systems, and backend infrastructure' },
  { label: 'Learning', value: 'C/C++, Linux, and performance engineering' },
  { label: 'Looking for', value: 'Teams solving practical, technically challenging problems' }
];

export const updates: Update[] = [
  {
    date: 'June 2026',
    title: 'Coming back to where I left off at NIWC PAC',
    body: 'Currently enhancing infrastructure and building off of last year'
  },
  {
    date: 'June 2026',
    title: 'Semantix placed 3rd overall',
    body: 'Built an explainable communication analysis platform with Next.js, FastAPI, and spaCy.'
  },
  {
    date: 'June 2026',
    title: 'Studying systems and performance',
    body: 'Exploring C/C++, Linux internals, networking, and how architecture affects tail latency.'
  },
  {
    date: 'June 2025',
    title: 'Started my SEAP internship with NIWC Pacific',
    body: 'Contributing to technical projects and learning how engineering decisions hold up in real environments.'
  },

];

export const projects: Project[] = [
  {
    date: 'June 2026',
    title: 'Semantix',
    summary: 'Built an award-winning full-stack NLP platform using spaCy, Hugging Face, and FastAPI to analyze writing for clarity, tone, structure, and intent, earning 3rd Place Overall at LingHacks VII 2026.',
    href: 'https://devpost.com/software/semantix-pb5k7v',
    label: '3rd Place Overall',
    image: semantixImage,
    alt: 'Semantix communication analysis platform'
  },
  {
    date: '2025',
    title: 'Fortune Finders',
    summary: 'Led a 17-person team to build a Spring Boot game platform that gamified CS curriculum for 140 students, managing Agile development, Git workflows, JWT authentication, and presenting the project to 500+ sponsors at the PUSD CTE Expo.',
    href: 'https://github.com/CSA-Coders-2025/fortune_finders',
    label: 'Agile · Spring Boot · JWT',
    image: fortuneFindersImage,
    alt: 'Fortune Finders educational game platform'
  },

  {
    date: '2024',
    title: 'STEMplore',
    summary: 'An education platform that reached 1,000+ students, tripled engagement, and improved video search by 40%.',
    href: 'https://www.stemplore.com/',
    label: 'Education · Search · Access',
    image: STEMploreImage,
    alt: 'Students collaborating in a learning environment'
  }
];

export const essays = [
  'What tail latency reveals about system design',
  'Building infrastructure that removes setup friction',
  'Making AI analysis explainable instead of mysterious'
];

export const aboutStats = [
  { label: 'Focus', value: 'Systems, AI infrastructure, and backend engineering' },
  { label: 'Learning', value: 'C/C++, Linux, distributed systems, and low-latency design' },
  { label: 'Working style', value: 'Curious, evidence-driven, and collaborative' }
];
