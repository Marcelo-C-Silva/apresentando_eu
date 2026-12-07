import { describe, expect, it } from 'vitest';
import { fitToDesktop, getNextZ, getTopWindow, ICON_GUTTER, WINDOW_MARGIN } from './windows.js';

const desktop = { width: 1366, height: 734 };

describe('fitToDesktop', () => {
  it('mantém a janela como está quando ela cabe', () => {
    const state = { x: 200, y: 60, width: 500, height: 400 };
    expect(fitToDesktop(state, desktop)).toEqual({ x: 200, y: 60, width: 500, height: 400 });
  });

  it('puxa para dentro uma janela que passaria da borda de baixo', () => {
    const state = { x: 200, y: 600, width: 500, height: 400 };
    const fitted = fitToDesktop(state, desktop);
    expect(fitted.y + fitted.height).toBeLessThanOrEqual(desktop.height - WINDOW_MARGIN);
  });

  it('diminui a janela que é maior que a tela, sem cobrir os ícones', () => {
    const state = { x: 0, y: 0, width: 2000, height: 2000 };
    const fitted = fitToDesktop(state, { width: 900, height: 600 });
    expect(fitted.x).toBeGreaterThanOrEqual(ICON_GUTTER);
    expect(fitted.x + fitted.width).toBeLessThanOrEqual(900);
    expect(fitted.height).toBeLessThanOrEqual(600);
  });

  it('ocupa a área inteira quando maximizada', () => {
    const state = { x: 300, y: 80, width: 400, height: 300, maximized: true };
    expect(fitToDesktop(state, desktop)).toEqual({ x: 0, y: 0, ...desktop });
  });
});

describe('getTopWindow', () => {
  const windows = {
    music: { open: true, minimized: false, zIndex: 30 },
    profile: { open: true, minimized: false, zIndex: 20 },
    projects: { open: true, minimized: true, zIndex: 40 },
    contact: { open: false, minimized: false, zIndex: 50 },
  };

  it('ignora janelas fechadas e minimizadas', () => {
    expect(getTopWindow(windows, false)).toBe('music');
  });

  it('no mobile ignora o player, que vira barra', () => {
    expect(getTopWindow(windows, true)).toBe('profile');
  });

  it('retorna null sem janelas visíveis', () => {
    expect(getTopWindow({ profile: { open: false, minimized: false, zIndex: 1 } }, false)).toBeNull();
  });

  it('calcula a próxima camada acima de todas', () => {
    expect(getNextZ(windows)).toBe(51);
  });
});
