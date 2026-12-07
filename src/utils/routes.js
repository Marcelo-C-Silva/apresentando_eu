// Endereços das janelas, para dar para compartilhar um link que já abre a janela certa.
// Ex.: https://apresentando-eu.vercel.app/#/projetos/bodega-bytes
export const WINDOW_ROUTES = {
  profile: 'sobre',
  experience: 'experiencia',
  projects: 'projetos',
  technologies: 'tecnologias',
  contact: 'contato',
  music: 'player',
  system: 'sistema',
};

const WINDOW_BY_ROUTE = Object.fromEntries(Object.entries(WINDOW_ROUTES).map(([id, route]) => [route, id]));

export function parseRoute(hash, projects) {
  const [route, slug] = hash.replace(/^#\/?/, '').split('/');
  const windowId = WINDOW_BY_ROUTE[route] ?? null;
  const project =
    windowId === 'projects' && slug ? (projects.find((item) => item.id === slug) ?? null) : null;
  return { windowId, project };
}

export function buildRoute(windowId, project) {
  if (windowId === 'projectDetail' && project) return `#/projetos/${project.id}`;
  return WINDOW_ROUTES[windowId] ? `#/${WINDOW_ROUTES[windowId]}` : '';
}
