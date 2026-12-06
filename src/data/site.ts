// Site-wide settings and profile facts, managed in one place.
// Every fact carries its status and source; public builds show only APPROVED or PUBLISHED ones.
import type { Status } from '../utilities/publish';

type Copy = { text: string; status: Status; source: string };

export const site = {
  name: 'Olga Manuilova',
  shortName: 'OM',
  description:
    'Olga Manuilova: Quality Engineering and AI transformation leader for banking, FinTech and regulated technology. Author of Agentic QA, Agentic SDLC and Assured Autonomy.',
  locale: 'en',
  contact: {
    // Owner-approved public contact methods only. No e-mail or phone is published in Phase 1.
    linkedin: 'https://www.linkedin.com/in/olga-manuylova/',
    github: 'https://github.com/OlgaManuilova-coder',
  },
  features: {
    cvDownload: false, // a CV file is published only after the owner approves a public version
    portrait: false, // set true and add public/images/portrait.jpg once a photograph is approved
  },
};

export const hero = {
  positioning: [
    { text: 'Executive Quality Engineering & AI Transformation Leader', status: 'REVIEW', source: 'Product spec §7.1 (provisional)' },
    { text: 'Head / Director / VP of Quality Engineering', status: 'APPROVED', source: 'LinkedIn headline set by the owner' },
  ] as Copy[],
  headline: [
    { text: 'Engineering Quality, Governance and Trust for the AI-Native Enterprise', status: 'REVIEW', source: 'Product spec §7.1 (provisional)' },
    { text: 'Quality Engineering for banking, FinTech and AI\u2011native platforms', status: 'APPROVED', source: 'LinkedIn About, first line' },
  ] as Copy[],
  statement: [
    { text: 'I design Quality Engineering operating models, governed agentic workflows and evidence-driven assurance frameworks for complex and regulated technology environments.', status: 'REVIEW', source: 'Product spec §7.1 (provisional)' },
    { text: 'I build and transform Quality Engineering organizations for Banking, FinTech, and AI-native platforms, accelerating delivery while managing business risk and production confidence.', status: 'APPROVED', source: 'LinkedIn About' },
  ] as Copy[],
};

export const metrics: { value: string; label: string; status: Status; source: string }[] = [
  { value: '20', label: 'years in Software Quality & Engineering', status: 'APPROVED', source: 'LinkedIn About; CV v4' },
  { value: '14', label: 'years of leadership', status: 'APPROVED', source: 'LinkedIn About; CV v4' },
  { value: '75', label: 'engineers led across 62 concurrent projects', status: 'APPROVED', source: 'LinkedIn About; CV v4' },
  { value: '3', label: 'original engineering frameworks', status: 'APPROVED', source: 'Owner frameworks; LinkedIn Projects' },
];

export const expertise: { title: string; text: string; status: Status }[] = [
  { title: 'Quality Engineering transformation', text: 'Automation-first operating models, CI/CD quality gates, KPIs and executive release reporting.', status: 'APPROVED' },
  { title: 'Agentic Quality Engineering', text: 'Specialised AI agents for test design, execution and independent verification, under human release decisions.', status: 'APPROVED' },
  { title: 'AI-native SDLC', text: 'Governed agentic delivery: stage gates checked by code, bounded agent authority and human decision boundaries.', status: 'APPROVED' },
  { title: 'AI assurance & governance', text: 'Evidence an auditor can re-check, before an AI system is trusted with data, authority or money.', status: 'APPROVED' },
  { title: 'Banking & regulated technology', text: 'Core and digital banking, payments, brokerage, trading, KYC, fraud and risk.', status: 'APPROVED' },
  { title: 'Engineering leadership', text: 'Building QA functions from the ground up, scaling teams and growing leads from within.', status: 'APPROVED' },
];

export const problems: { title: string; text: string; status: Status }[] = [
  { title: 'AI-accelerated delivery bottlenecks', text: 'As code generation accelerates, validation must keep pace. I build automation-first QE operating models with continuous validation and deterministic release gates.', status: 'APPROVED' },
  { title: 'Autonomous & agentic system governance', text: 'I design multi-agent quality ecosystems with bounded authority, explicit state, independent verification, and evidence-backed product validation.', status: 'APPROVED' },
  { title: 'Regulatory scrutiny & audit defence', text: 'I build audit-ready quality gates and evidence trails connecting Engineering with Risk, Compliance, and Regulators.', status: 'APPROVED' },
];

export const principle = {
  text: 'Agent execution success is not product validation. Autonomous delivery requires independent evidence, clear authority boundaries, and accountable release decisions.',
  status: 'APPROVED' as Status,
  source: 'LinkedIn About',
};

export const achievements: { text: string; status: Status; source: string }[] = [
  { text: 'Scaled QA from 35 to 75 engineers across 62 concurrent projects; a grading framework promoted 15 engineers.', status: 'APPROVED', source: 'CV v4, Freedom' },
  { text: 'Cut testing time and budget by 50% with an automation-first strategy and automated CI/CD quality gates.', status: 'APPROVED', source: 'CV v4, Freedom' },
  { text: 'Cut automation development and maintenance effort by 80% by re-architecting test automation across APIs and microservices.', status: 'APPROVED', source: 'CV v4, Freedom' },
  { text: 'Built an agentic QA ecosystem of 25 specialised AI agents and 69 reusable skills; zero production defects and regression up to 5× faster.', status: 'APPROVED', source: 'CV v4, Virto Commerce' },
  { text: 'Reduced production defects 4× within one month by introducing security testing.', status: 'APPROVED', source: 'CV v4, Arkadium' },
  { text: 'Built the QA function from the ground up at OCRV; multi-vendor QA governance halved post-release defects.', status: 'APPROVED', source: 'CV v4, OCRV; LinkedIn About' },
];

export type Role = { org: string; role: string; place: string; period: string; note: string; status: Status };
export const career: Role[] = [
  { org: 'Agentic Quality Frameworks', role: 'Founder', place: 'Dubai, UAE', period: '2026 – present', note: 'Independent practice building Agentic QA, Agentic SDLC and Assured Autonomy.', status: 'APPROVED' },
  { org: 'Virto Commerce', role: 'Head of Agentic QA Transformation', place: 'Remote', period: 'Apr 2026 – Oct 2026', note: 'Six-month agentic QA transformation: 25 agents, 69 skills, zero production defects.', status: 'APPROVED' },
  { org: 'Freedom Broker Global Markets (Freedom Holding Corp., Nasdaq)', role: 'VP of QA Engineering', place: 'Dubai, UAE', period: 'Jun 2022 – Mar 2026', note: 'Final quality authority for go / no-go on major releases across regulated banking, brokerage and trading platforms.', status: 'APPROVED' },
  { org: 'Arkadium', role: 'Director of QA Engineering', place: 'New York, USA', period: 'Apr 2021 – May 2022', note: 'International QA organisation for high-traffic web games and AdTech.', status: 'APPROVED' },
  { org: 'OCRV', role: 'Head of QA Engineering', place: 'Moscow', period: 'Dec 2018 – Apr 2021', note: 'Built the QA function from the ground up for Russian Railways enterprise systems.', status: 'APPROVED' },
  { org: 'IFC Honest Word', role: 'QA/QC Manager & Release Manager', place: 'Moscow', period: 'Nov 2016 – Dec 2018', note: 'Restored release delivery for a retail financial services platform.', status: 'APPROVED' },
  { org: 'Earlier career', role: 'Senior QA Engineer, QA Lead', place: 'London and Moscow', period: 'Aug 2005 – Nov 2016', note: 'Deutsche Bank (London, Global FX), Grape City, RURU, Lime Trading.', status: 'APPROVED' },
];

export const education = {
  degree: "Master's degree in Applied Mathematics & Systems Programming",
  school: 'Altai State Technical University',
  year: '2005',
  certifications: ['ISTQB Certified Tester, Test Management (2016)', 'ISTQB Certified Tester, Test Automation Engineer (2012)'],
  status: 'APPROVED' as Status,
  source: 'CV v4',
};

// Personal story: owner input required. Kept DRAFT until the owner supplies and approves it.
export const story: Copy = {
  text: 'Where I was born and grew up, how I came to quality engineering, and why AI agents caught my attention: the owner will supply this.',
  status: 'DRAFT',
  source: 'Owner input required',
};

export const nav = [
  { label: 'Home', href: '/', section: 'home' },
  { label: 'About', href: '/about/', section: 'about' },
  { label: 'Frameworks', href: '/frameworks/', section: 'frameworks' },
  { label: 'Resources', href: '/resources/', section: 'resources' },
  { label: 'Academy', href: '/academy/', section: 'academy' },
  { label: 'Insights', href: '/insights/', section: 'insights' },
  { label: 'Work With Me', href: '/work-with-me/', section: 'work' },
] as const;
