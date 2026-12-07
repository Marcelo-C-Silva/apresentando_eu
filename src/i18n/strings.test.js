import { describe, expect, it } from 'vitest';
import { getContent } from './content.js';
import { strings, translate } from './strings.js';

describe('textos', () => {
  it('português e inglês têm as mesmas chaves', () => {
    expect(Object.keys(strings.en).sort()).toEqual(Object.keys(strings.pt).sort());
  });

  it('preenche os valores no texto', () => {
    expect(translate('en', 'window.close', { title: 'Player' })).toBe('Close Player');
  });

  it('todo projeto tem título, resumo e descrição em inglês', () => {
    const pt = getContent('pt').projects;
    const en = getContent('en').projects;
    en.forEach((project, index) => {
      expect(project.summary).not.toBe(pt[index].summary);
      expect(project.description).not.toBe(pt[index].description);
      expect(project.title).toBeTruthy();
    });
  });

  it('a experiência em inglês tem a mesma estrutura', () => {
    const pt = getContent('pt');
    const en = getContent('en');
    expect(en.experience).toHaveLength(pt.experience.length);
    expect(en.courses).toHaveLength(pt.courses.length);
    en.technologies.forEach((group) => expect(group.title).toBeTruthy());
  });
});
