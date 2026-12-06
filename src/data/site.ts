// Site configuration and personal identity. Facts and narrative live in src/content/; this file holds settings only.
import type { Status } from '../utilities/publish';

export const site = {
  name: 'Olga Manuilova',
  monogram: 'OM',
  locale: 'en',
  // Until the owner approves the identity for publication, the public build shows a neutral holding page without it.
  identityStatus: 'VERIFIED' as Status,
  location: 'Dubai · Global',
  positioning: 'VP-Level Quality Engineering & AI Transformation', // owner decision, 6 Dec 2026
  supporting: 'Banking & FinTech · AI-Native Engineering · Agentic Transformation · AI Assurance',
  authorLine: 'Author of Agentic QA, Agentic SDLC and Assured Autonomy',
  description:
    'Olga Manuilova: VP-level Quality Engineering and AI Transformation leader for banking and financial technology. Former VP of QA Engineering at Freedom Broker (Freedom Holding Corp., Nasdaq). Author of Agentic QA, Agentic SDLC and Assured Autonomy.',
  contact: {
    // Owner-approved public contact routes only. No e-mail or phone is published.
    linkedin: 'https://www.linkedin.com/in/olga-manuylova/',
    github: 'https://github.com/OlgaManuilova-coder',
    contactStatus: 'VERIFIED' as Status,
  },
  features: {
    cvDownload: false, // an executive CV file is published only after the owner approves a public version
    portrait: false, // set true and add public/images/portrait.jpg once a photograph is approved
  },
};

// Navigation groups keep the header short. A link appears only when its section has visible content.
export type NavItem = { label: string; href: string; section: string };
export const navGroups: { label: string; href?: string; section?: string; items?: NavItem[] }[] = [
  { label: 'Profile', items: [
    { label: 'Executive Profile', href: '/about/', section: 'profile' },
    { label: 'Career & Impact', href: '/career/', section: 'career' },
    { label: 'My Journey', href: '/my-journey/', section: 'journey' },
  ] },
  { label: 'AI-Native Banking', href: '/ai-native-banking/', section: 'banking' },
  { label: 'Frameworks', href: '/frameworks/', section: 'frameworks' },
  { label: 'Knowledge', items: [
    { label: 'Insights', href: '/insights/', section: 'insights' },
    { label: 'Resources', href: '/resources/', section: 'resources' },
    { label: 'Academy', href: '/academy/', section: 'academy' },
    { label: 'Books', href: '/books/', section: 'books' },
  ] },
  { label: 'Work With Me', href: '/work-with-me/', section: 'work' },
];
export const navFlat: NavItem[] = navGroups.flatMap((g) => g.items ?? [{ label: g.label, href: g.href!, section: g.section! }]);
