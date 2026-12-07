import * as pt from '../data/portfolio.js';
import {
  coursesEn,
  educationEn,
  experienceEn,
  profileEn,
  projectsEn,
  technologyGroupsEn,
  translateLinkLabel,
} from '../data/portfolio.en.js';

const contentEn = {
  profile: { ...pt.profile, ...profileEn },
  experience: experienceEn,
  education: educationEn,
  courses: coursesEn,
  technologies: pt.technologies.map((group, index) => ({ ...group, title: technologyGroupsEn[index] })),
  projects: pt.projects.map((project) => ({
    ...project,
    ...projectsEn[project.id],
    links: project.links.map((link) => ({ ...link, label: translateLinkLabel(link.label) })),
  })),
};

const contentPt = {
  profile: pt.profile,
  experience: pt.experience,
  education: pt.education,
  courses: pt.courses,
  technologies: pt.technologies,
  projects: pt.projects,
};

export function getContent(lang) {
  return lang === 'en' ? contentEn : contentPt;
}
