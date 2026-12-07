import { createContext, useContext } from 'react';
import { getContent } from './content.js';
import { translate } from './strings.js';

export const LANGUAGES = ['pt', 'en'];
const STORAGE_KEY = 'portfolio-language';

// Ordem: ?lang= no endereço (bom para mandar a versão em inglês), depois a última escolha, depois português.
export function getInitialLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (LANGUAGES.includes(fromUrl)) return fromUrl;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch {
    // Sem acesso ao armazenamento (modo privado): segue em português.
  }
  return 'pt';
}

export function persistLanguage(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Sem acesso ao armazenamento: a escolha vale só nesta visita.
  }
  const url = new URL(window.location.href);
  if (lang === 'pt') url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  window.history.replaceState(null, '', url);
}

export function createLanguageValue(lang, setLang) {
  return {
    lang,
    setLang,
    t: (key, values) => translate(lang, key, values),
    content: getContent(lang),
  };
}

export const LanguageContext = createContext(createLanguageValue('pt', () => {}));

export function useI18n() {
  return useContext(LanguageContext);
}
