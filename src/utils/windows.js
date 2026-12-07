export const ICON_GUTTER = 140;
export const WINDOW_MARGIN = 12;
export const MIN_WINDOW_WIDTH = 280;

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

// Calculada a cada render para que as janelas sempre caibam na área de trabalho,
// sem perder a posição original quando a tela volta a crescer.
export function fitToDesktop(state, desktop) {
  if (state.maximized) return { x: 0, y: 0, width: desktop.width, height: desktop.height };

  const margin = state.custom ? 0 : WINDOW_MARGIN;
  const left = state.custom ? 0 : ICON_GUTTER;
  const width = Math.min(
    state.width,
    Math.max(desktop.width - left - margin, MIN_WINDOW_WIDTH),
    desktop.width,
  );
  const height = Math.min(state.height, desktop.height - margin * 2);

  return {
    x: clamp(state.x, Math.min(left, desktop.width - width), Math.max(desktop.width - width - margin, 0)),
    y: clamp(state.y, margin, Math.max(desktop.height - height - margin, margin)),
    width,
    height,
  };
}

// No mobile o player vira uma barra fixa, então não concorre com as janelas.
export function getTopWindow(windows, compact) {
  const visible = Object.entries(windows).filter(
    ([id, state]) => state.open && !state.minimized && !(compact && id === 'music'),
  );
  if (visible.length === 0) return null;
  return visible.reduce((top, entry) => (entry[1].zIndex > top[1].zIndex ? entry : top))[0];
}

export function getNextZ(windows) {
  return Math.max(...Object.values(windows).map((state) => state.zIndex)) + 1;
}
