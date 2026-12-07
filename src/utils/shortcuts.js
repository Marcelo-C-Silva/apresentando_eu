// Atalhos de teclado: números abrem as janelas, como num sistema antigo.
export const SHORTCUTS = [
  { key: '1', windowId: 'profile' },
  { key: '2', windowId: 'experience' },
  { key: '3', windowId: 'projects' },
  { key: '4', windowId: 'technologies' },
  { key: '5', windowId: 'contact' },
  { key: '6', windowId: 'music' },
];

const TYPING_TAGS = ['INPUT', 'TEXTAREA', 'SELECT'];

// Não dispara enquanto a pessoa digita ou usa outra tecla junto (Ctrl, Alt...).
export function getShortcutWindow(event) {
  if (event.ctrlKey || event.metaKey || event.altKey) return null;
  if (TYPING_TAGS.includes(event.target?.tagName) || event.target?.isContentEditable) return null;
  return SHORTCUTS.find((shortcut) => shortcut.key === event.key)?.windowId ?? null;
}
