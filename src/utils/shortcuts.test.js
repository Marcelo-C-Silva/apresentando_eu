import { describe, expect, it } from 'vitest';
import { getShortcutWindow } from './shortcuts.js';

const key = (value, extra = {}) => ({ key: value, target: { tagName: 'BODY' }, ...extra });

describe('getShortcutWindow', () => {
  it('abre a janela do número', () => {
    expect(getShortcutWindow(key('3'))).toBe('projects');
    expect(getShortcutWindow(key('6'))).toBe('music');
  });

  it('ignora teclas sem atalho', () => {
    expect(getShortcutWindow(key('9'))).toBeNull();
    expect(getShortcutWindow(key('a'))).toBeNull();
  });

  it('não atrapalha quem está digitando', () => {
    expect(getShortcutWindow(key('1', { target: { tagName: 'INPUT' } }))).toBeNull();
    expect(getShortcutWindow(key('1', { target: { tagName: 'TEXTAREA' } }))).toBeNull();
  });

  it('não reage com Ctrl, Alt ou Cmd pressionados', () => {
    expect(getShortcutWindow(key('1', { ctrlKey: true }))).toBeNull();
    expect(getShortcutWindow(key('1', { altKey: true }))).toBeNull();
    expect(getShortcutWindow(key('1', { metaKey: true }))).toBeNull();
  });
});
