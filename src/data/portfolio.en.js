// Versão em inglês do conteúdo de portfolio.js. Só o que muda: o resto (links, ícones, imagens) vem do português.
export const profileEn = {
  role: 'Full Stack Developer',
  location: 'Fortaleza, Brazil',
  course: 'Systems Analysis and Development (expected 2027)',
  resume: 'docs/Resume_Joao_Marcelo.pdf',
  featuredSkills: ['C#, .NET and Blazor', 'Ruby on Rails', 'Angular', 'PostgreSQL and Docker'],
  softSkills: ['Clean, organized code', 'Proactivity', 'Focus on user experience'],
};

export const experienceEn = [
  {
    role: 'Full Stack Developer – C# / Blazor',
    company: 'Unichristus',
    period: '2026 – present',
    location: 'Fortaleza, Brazil',
    items: [
      'Develop and evolve web systems using C# within the .NET ecosystem.',
      'Build rich, responsive and dynamic interfaces with Blazor.',
      'Work across the full development lifecycle, from data modeling to the final user experience.',
      'Integrate solutions and optimize internal workflows for the educational environment.',
    ],
  },
  {
    role: 'Full Stack Development Intern',
    company: 'SEFIN – Fortaleza Finance Secretariat',
    period: '2024 – 2026',
    location: 'Fortaleza, Brazil',
    items: [
      'Developed and maintained Ruby on Rails (MVC) applications integrated with an Angular front end.',
      'Built interfaces following Material Design and the MVVM architecture.',
      'Integrated REST APIs, managed version control with Git/GitLab and used Docker.',
      'Worked with Oracle and PostgreSQL databases, fixing bugs and improving performance.',
    ],
  },
];

export const educationEn = [
  {
    title: 'Systems Analysis and Development',
    detail: 'Faculdade Descomplica | expected graduation: 2027',
  },
];

export const coursesEn = [
  { title: 'Full Stack Developer', detail: 'IEL | 2024' },
  { title: 'Web Developer', detail: 'Udemy | 2024' },
  { title: 'UI Design with Figma', detail: 'Udemy | 2024' },
  { title: 'Programmer', detail: 'Senac | 2024' },
  { title: 'Full Stack Developer', detail: 'Digital College | 2022' },
  { title: 'PHP Developer & Magento', detail: 'Digital College | 2022' },
];

export const technologyGroupsEn = ['Languages', 'Frameworks', 'Databases', 'APIs and automation', 'Tools'];

const linkLabelsEn = {
  'Ver site': 'View site',
  'Ver código': 'View code',
  'Abrir no Figma': 'Open in Figma',
};

export const projectsEn = {
  pixelarchive: {
    context: 'Full stack project | 2026',
    summary: 'Digital video game museum with a catalog of games and consoles and an early-2000s web look.',
    description:
      'A searchable game catalog with year and platform filters and detail pages, powered by the IGDB API. It also groups consoles by generation and has a timeline with 34 milestones, from 1972 to 2025. Built in C# and .NET 10 with Blazor, in layers, with automated tests and a mobile-first layout. It has a music player that keeps playing between pages, an image viewer and a visitor counter, with one count per device, stored in PostgreSQL through Entity Framework Core. Deployed on Vercel with Docker.',
  },
  'crm-bebes': {
    title: 'Moms & Babies CRM',
    context: 'Full stack project | 2026',
    summary:
      'CRM for a newborn photography studio that tells you the right time to reach out to each client.',
    description:
      'Starting from the due date, the system works out the reminders for every stage on its own: quote follow-up, 28 and 32 weeks, birth, photo session, delivery and the baby’s milestones. Each reminder opens WhatsApp with a ready-made message. It includes a sales funnel and metrics. Data lives in Supabase with sign-in and per-user row-level security (RLS). A GitHub Actions job sends a daily summary to Telegram along with an encrypted backup (AES-256-GCM). Deployed on Cloudflare, with over 120 unit tests.',
  },
  'automacao-matricula': {
    title: 'Pre-Enrollment Automation',
    context: 'Featured project | 2026',
    summary: 'End-to-end automated workflow for screening and mapping academic pre-enrollments.',
    description:
      'An end-to-end workflow to screen and map pre-enrollments. In Make, dynamic logic segments students by their current academic term. In Pipefy, the integration uses the API and GraphQL queries to create and update records.',
  },
  'bodega-bytes': {
    context: 'Group project | academic assessment',
    summary: 'Group project focused on the front end, built for an academic assessment.',
    description:
      'Designed as a comfortable place for developers to share projects and ideas. It currently has the home page, with room to grow.',
  },
  'prototype-bodega': {
    title: 'Bodega de Bytes Prototype',
    context: 'Interface design',
    summary: 'Figma prototype for a social network called Bodega de Bytes.',
    description:
      'A prototype to explore interface design, usability, visual creativity and the structure of a social experience for developers.',
  },
  'my-links': {
    summary: 'Compact HTML, CSS and JavaScript project to organize important links.',
    description: 'Stores important links in a simple, direct and easy-to-use interface.',
  },
  'to-do-list': {
    summary: 'Simple, functional to-do list app built with HTML, CSS and JavaScript.',
    description:
      'Lets you add, complete and delete tasks in a practical way, with a focus on organization and interactivity.',
  },
  'x-men-list': {
    context: 'Dev em Dobro challenge',
    summary: 'X-Men inspired list, built for the Dev em Dobro challenge.',
    description:
      'A teaching project to introduce beginners to development with a simple, intuitive interface.',
  },
  'java-logica': {
    title: 'Programming Logic in Java',
    context: 'Studies',
    summary: 'Repository of programming logic exercises and practice in Java.',
    description:
      'A record of exercises, challenges and implementations from my studies, focused on logical reasoning, good practices and fluency in Java.',
  },
};

export function translateLinkLabel(label) {
  return linkLabelsEn[label] ?? label;
}
