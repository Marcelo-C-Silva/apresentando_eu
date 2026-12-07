import { useI18n } from '../i18n/language.js';
import { assetPath } from '../utils/assets.js';

export function ProjectsWindow({ onSelectProject }) {
  const { t, content } = useI18n();
  const { projects } = content;
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-tile" key={project.id}>
          <img src={assetPath(project.image)} alt="" className="project-tile__image" loading="lazy" />
          <div className="project-tile__body">
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <button
              className="btn"
              type="button"
              aria-label={t('projects.moreAbout', { title: project.title })}
              onClick={() => onSelectProject(project)}
            >
              {t('projects.more')}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
