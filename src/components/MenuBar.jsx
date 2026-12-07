import { useI18n } from '../i18n/language.js';

const menuItems = [
  ['nav.profile', 'profile'],
  ['window.experience', 'experience'],
  ['window.projects', 'projects'],
  ['window.technologies', 'technologies'],
  ['window.contact', 'contact'],
];

export function MenuBar({ onOpen, musicPlaying }) {
  const { lang, setLang, t } = useI18n();

  return (
    <header className="menu-bar" aria-label={t('menu.label')}>
      {/* A fonte do logo não tem o caractere "ã", por isso o texto visível fica sem acento. */}
      <button className="menu-brand" type="button" onClick={() => onOpen('profile')}>
        Joao Marcelo
      </button>
      <nav className="menu-navigation" aria-label={t('menu.nav')}>
        {menuItems.map(([labelKey, windowId]) => (
          <button key={windowId} type="button" onClick={() => onOpen(windowId)}>
            {t(labelKey)}
          </button>
        ))}
      </nav>
      <button
        className="menu-language"
        type="button"
        lang={lang === 'pt' ? 'en' : 'pt-BR'}
        title={t('menu.languageLabel')}
        onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
      >
        {t('menu.language')}
        <span className="sr-only"> – {t('menu.languageLabel')}</span>
      </button>
      <button
        className={`menu-music ${musicPlaying ? 'is-playing' : ''}`}
        type="button"
        aria-label={musicPlaying ? t('menu.musicPlaying') : t('menu.music')}
        onClick={() => onOpen('music')}
      >
        <svg
          viewBox="0 0 16 16"
          width="16"
          height="16"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <path d="M5 2h9v2H5zM5 4h2v8H5zM12 4h2v7h-2zM2 11h5v3H2zM9 10h5v3H9z" />
        </svg>
      </button>
      <button
        className="menu-version"
        type="button"
        title={t('system.open')}
        onClick={() => onOpen('system')}
      >
        Portfolio OS 2.0<span className="sr-only"> – {t('system.open')}</span>
      </button>
    </header>
  );
}
