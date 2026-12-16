import { useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { MenuBar } from './components/MenuBar.jsx';
import { DesktopIcon } from './components/DesktopIcon.jsx';
import { RetroWindow } from './components/RetroWindow.jsx';
import { ProfileWindow } from './components/ProfileWindow.jsx';
import { ExperienceWindow } from './components/ExperienceWindow.jsx';
import { TechnologiesWindow } from './components/TechnologiesWindow.jsx';
import { ProjectsWindow } from './components/ProjectsWindow.jsx';
import { ProjectDetailWindow } from './components/ProjectDetailWindow.jsx';
import { ContactWindow } from './components/ContactWindow.jsx';
import { SystemWindow } from './components/SystemWindow.jsx';
import { CdDefs, MusicBar, MusicWindow } from './components/MusicWindow.jsx';
import { tracks } from './data/music.js';
import { profile, projects } from './data/portfolio.js';
import { useMusicPlayer } from './hooks/useMusicPlayer.js';
import {
  createLanguageValue,
  getInitialLanguage,
  LanguageContext,
  persistLanguage,
} from './i18n/language.js';
import { assetPath } from './utils/assets.js';
import { buildRoute, parseRoute } from './utils/routes.js';
import { getShortcutWindow } from './utils/shortcuts.js';
import { fitToDesktop, getNextZ, getTopWindow } from './utils/windows.js';

const COMPACT_QUERY = '(max-width: 760px)';

const windowDefinitions = {
  // Fica primeiro para abrir atrás das demais janelas quando a tela for estreita.
  music: {
    defaultGeometry: { x: 900, y: 70, width: 320, height: 212 },
    defaultOpen: true,
  },
  profile: {
    defaultGeometry: { x: 150, y: 70, width: 720, height: 500 },
    defaultOpen: true,
  },
  experience: {
    defaultGeometry: { x: 300, y: 40, width: 640, height: 580 },
    defaultOpen: false,
  },
  technologies: {
    defaultGeometry: { x: 180, y: 90, width: 560, height: 600 },
    defaultOpen: false,
  },
  projects: {
    defaultGeometry: { x: 620, y: 60, width: 680, height: 600 },
    defaultOpen: false,
  },
  contact: {
    defaultGeometry: { x: 820, y: 110, width: 420, height: 420 },
    defaultOpen: false,
  },
  system: {
    defaultGeometry: { x: 760, y: 60, width: 440, height: 470 },
    defaultOpen: false,
  },
  projectDetail: {
    defaultGeometry: { x: 400, y: 50, width: 540, height: 620 },
    defaultOpen: false,
  },
};

const desktopIcons = [
  { id: 'profile', icon: 'desktop/about-retro.png', labelKey: 'icon.profile' },
  { id: 'experience', icon: 'desktop/skills-retro.png', labelKey: 'window.experience' },
  { id: 'projects', icon: 'desktop/projects-retro.png', labelKey: 'window.projects' },
  { id: 'technologies', icon: 'desktop/technologies-retro.png', labelKey: 'window.technologies' },
  { id: 'resume', icon: 'desktop/resume-retro.png', labelKey: 'icon.resume', downloadKey: 'resume' },
  { id: 'contact', icon: 'desktop/contact-retro.png', labelKey: 'window.contact' },
  { id: 'music', icon: 'desktop/music-retro.png', labelKey: 'window.music' },
];

function createInitialWindows(route) {
  const windows = Object.fromEntries(
    Object.entries(windowDefinitions).map(([id, definition], index) => [
      id,
      {
        ...definition.defaultGeometry,
        open: definition.defaultOpen,
        minimized: false,
        maximized: false,
        custom: false,
        focusToken: 0,
        zIndex: 10 + index,
      },
    ]),
  );

  // Link direto (ex.: #/projetos/bodega-bytes): a janela pedida já abre na frente.
  const opened = route.project ? ['projects', 'projectDetail'] : route.windowId ? [route.windowId] : [];
  opened.forEach((id, index) => {
    windows[id] = { ...windows[id], open: true, zIndex: 100 + index };
  });
  return windows;
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const handleChange = () => setMatches(mediaQuery.matches);

    handleChange();
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
}

function useElementSize(ref) {
  const [size, setSize] = useState(null);

  useLayoutEffect(() => {
    const element = ref.current;
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight });

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);

  return size;
}

export default function App() {
  const compact = useMediaQuery(COMPACT_QUERY);
  const desktopRef = useRef(null);
  const desktopSize = useElementSize(desktopRef);
  const [initialRoute] = useState(() => parseRoute(window.location.hash, projects));
  const [windows, setWindows] = useState(() => createInitialWindows(initialRoute));
  const [musicExpanded, setMusicExpanded] = useState(initialRoute.windowId === 'music');
  const music = useMusicPlayer(tracks);
  const [selectedProjectId, setSelectedProjectId] = useState(initialRoute.project?.id ?? null);
  const [lang, setLang] = useState(getInitialLanguage);
  const i18n = useMemo(() => createLanguageValue(lang, setLang), [lang]);
  const { t, content } = i18n;
  const selectedProject = content.projects.find((project) => project.id === selectedProjectId) ?? null;
  const returnFocusTo = useRef({});
  const pendingFocus = useRef(null);

  const topWindow = getTopWindow(windows, compact);

  function updateWindow(id, changes) {
    setWindows((current) => ({
      ...current,
      [id]: { ...current[id], ...changes },
    }));
  }

  function bringToFront(id) {
    setWindows((current) =>
      getTopWindow(current, compact) === id
        ? current
        : { ...current, [id]: { ...current[id], zIndex: getNextZ(current) } },
    );
  }

  function openWindow(id) {
    if (id === 'music' && compact) setMusicExpanded(true);
    returnFocusTo.current[id] = document.activeElement;
    setWindows((current) => ({
      ...current,
      [id]: {
        ...current[id],
        open: true,
        minimized: false,
        zIndex: getNextZ(current),
        focusToken: current[id].focusToken + 1,
      },
    }));
  }

  function closeWindow(id) {
    if (id === 'music') {
      music.stop();
      setMusicExpanded(false);
    }
    pendingFocus.current = returnFocusTo.current[id];
    updateWindow(id, { open: false, minimized: false, maximized: false });
  }

  function minimizeWindow(id) {
    pendingFocus.current = returnFocusTo.current[id];
    updateWindow(id, { minimized: true });
  }

  function selectProject(project) {
    setSelectedProjectId(project.id);
    openWindow('projectDetail');
  }

  // Devolve o foco ao elemento que abriu a janela, depois que ela sai da tela.
  useEffect(() => {
    const element = pendingFocus.current;
    pendingFocus.current = null;
    if (element?.isConnected) element.focus({ preventScroll: true });
  }, [windows]);

  const closeTopWindow = useEffectEvent(() => closeWindow(topWindow));

  // O endereço acompanha a janela da frente; a janela Sobre, que é a inicial, fica sem endereço.
  useEffect(() => {
    const route = topWindow === 'profile' ? '' : buildRoute(topWindow, selectedProject);
    if (window.location.hash !== route) {
      window.history.replaceState(null, '', route || window.location.pathname + window.location.search);
    }
  }, [topWindow, selectedProject]);

  const openRoute = useEffectEvent(() => {
    const { windowId, project } = parseRoute(window.location.hash, projects);
    if (project) selectProject(project);
    else if (windowId) openWindow(windowId);
  });

  useEffect(() => {
    persistLanguage(lang);
  }, [lang]);

  function windowTitle(id) {
    if (id === 'projectDetail' && selectedProject) return selectedProject.title;
    if (id === 'profile') return t('window.profile', { name: profile.displayName });
    return t(`window.${id}`);
  }

  // Quando a pessoa cola ou edita o endereço com a página aberta.
  useEffect(() => {
    window.addEventListener('hashchange', openRoute);
    return () => window.removeEventListener('hashchange', openRoute);
  }, []);

  const handleKeyDown = useEffectEvent((event) => {
    if (event.key === 'Escape') {
      if (topWindow) closeTopWindow();
      return;
    }
    const shortcutWindow = getShortcutWindow(event);
    if (shortcutWindow) openWindow(shortcutWindow);
  });

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function renderWindow(id) {
    if (id === 'profile') return <ProfileWindow onClose={() => closeWindow('profile')} />;
    if (id === 'experience') return <ExperienceWindow />;
    if (id === 'technologies') return <TechnologiesWindow />;
    if (id === 'projects') return <ProjectsWindow onSelectProject={selectProject} />;
    if (id === 'contact') return <ContactWindow />;
    if (id === 'music') return <MusicWindow player={music} />;
    if (id === 'system') return <SystemWindow />;
    if (id === 'projectDetail') return <ProjectDetailWindow project={selectedProject} />;
    return null;
  }

  const minimizedWindows = Object.entries(windows).filter(([, state]) => state.open && state.minimized);

  return (
    <LanguageContext.Provider value={i18n}>
      <div className="portfolio-os">
        <MenuBar onOpen={openWindow} musicPlaying={music.playing} />
        <audio {...music.audioElement} />
        <CdDefs />
        <main className="desktop" ref={desktopRef} aria-label={t('desktop.label')}>
          <div
            className="desktop-icons"
            aria-label={t('desktop.icons')}
            inert={compact && topWindow !== null}
          >
            {desktopIcons.map((item) => (
              <DesktopIcon
                key={item.id}
                icon={item.icon}
                label={t(item.labelKey)}
                downloadHref={item.downloadKey && assetPath(content.profile[item.downloadKey])}
                onOpen={() => openWindow(item.id)}
              />
            ))}
          </div>

          {desktopSize && (
            <div className="windows-layer">
              {Object.keys(windowDefinitions).map((id) => {
                const state = windows[id];

                if (!state.open || state.minimized || (compact && id === 'music')) return null;

                return (
                  <RetroWindow
                    key={id}
                    id={id}
                    title={windowTitle(id)}
                    geometry={fitToDesktop(state, desktopSize)}
                    zIndex={state.zIndex}
                    active={topWindow === id}
                    compact={compact}
                    maximized={state.maximized}
                    focusToken={state.focusToken}
                    onFocus={() => bringToFront(id)}
                    onClose={() => closeWindow(id)}
                    onMinimize={() => minimizeWindow(id)}
                    onToggleMaximize={() => updateWindow(id, { maximized: !state.maximized })}
                    onDragStop={(x, y) => updateWindow(id, { x, y, custom: true })}
                    onResizeStop={(width, height, x, y) =>
                      updateWindow(id, { width, height, x, y, custom: true })
                    }
                  >
                    {renderWindow(id)}
                  </RetroWindow>
                );
              })}
            </div>
          )}
        </main>

        {compact && windows.music.open && (
          <MusicBar
            player={music}
            expanded={musicExpanded}
            onToggleExpanded={() => setMusicExpanded((current) => !current)}
            onClose={() => closeWindow('music')}
          />
        )}

        {!compact && minimizedWindows.length > 0 && (
          <footer className="dock" aria-label={t('desktop.dock')}>
            {minimizedWindows.map(([id]) => (
              <button className="dock__item" type="button" key={id} onClick={() => openWindow(id)}>
                {windowTitle(id)}
              </button>
            ))}
          </footer>
        )}
      </div>
    </LanguageContext.Provider>
  );
}
