import { useState } from 'react';
import { useI18n } from '../i18n/language.js';
import { assetPath } from '../utils/assets.js';
import { buildRoute } from '../utils/routes.js';

function CopyLinkButton({ project }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copy() {
    const url = `${window.location.origin}${window.location.pathname}${buildRoute('projectDetail', project)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t('projects.copyPrompt'), url);
    }
  }

  return (
    <button className="btn" type="button" onClick={copy} aria-live="polite">
      {copied ? t('projects.copied') : t('projects.copy')}
    </button>
  );
}

export function ProjectDetailWindow({ project }) {
  const { t } = useI18n();

  if (!project) {
    return <p>{t('projects.select')}</p>;
  }

  return (
    <div className="project-detail">
      <img
        className="project-detail__image"
        src={assetPath(project.image)}
        alt={t('projects.image', { title: project.title })}
      />
      {project.context && <p className="project-detail__context">{project.context}</p>}
      <p>{project.description}</p>

      <ul className="project-detail__technologies" aria-label={t('projects.technologies')}>
        {project.technologies.map((item) => (
          <li key={item.name}>
            <img src={assetPath(item.icon)} alt="" aria-hidden="true" />
            {item.name}
          </li>
        ))}
      </ul>

      <div className="project-detail__links">
        {project.links.map((link) => (
          <a className="btn retro-link" href={link.href} target="_blank" rel="noreferrer" key={link.href}>
            {link.label}
          </a>
        ))}
        <CopyLinkButton project={project} />
      </div>
    </div>
  );
}
