import { useI18n } from '../i18n/language.js';
import { tracks } from '../data/music.js';
import { SHORTCUTS } from '../utils/shortcuts.js';

const stack = ['React 19', 'Vite', 'System.css', 'react-rnd', 'Vitest', 'Playwright'];

export function SystemWindow() {
  const { t, content } = useI18n();

  return (
    <div className="system-window">
      <div className="system-window__header">
        <p className="system-window__name">Portfolio OS 2.0</p>
        <p>{t('system.tagline')}</p>
      </div>

      <dl className="system-window__facts">
        <dt>{t('system.stack')}</dt>
        <dd>{stack.join(' · ')}</dd>
        <dt>{t('system.content')}</dt>
        <dd>
          {t('system.counts', {
            projects: content.projects.length,
            tracks: tracks.length,
            technologies: content.technologies.reduce((total, group) => total + group.items.length, 0),
          })}
        </dd>
      </dl>

      <div>
        <p className="system-window__label">{t('system.shortcuts')}</p>
        <ul className="system-window__shortcuts">
          {SHORTCUTS.map(({ key, windowId }) => (
            <li key={key}>
              <kbd>{key}</kbd> {t(windowId === 'profile' ? 'nav.profile' : `window.${windowId}`)}
            </li>
          ))}
          <li>
            <kbd>Esc</kbd> {t('system.closeShortcut')}
          </li>
        </ul>
      </div>

      <a
        className="btn retro-link"
        href="https://github.com/Marcelo-C-Silva/apresentando_eu"
        target="_blank"
        rel="noreferrer"
      >
        {t('system.source')}
      </a>
    </div>
  );
}
