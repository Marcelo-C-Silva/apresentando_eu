import { describe, expect, it } from 'vitest';
import { buildRoute, parseRoute } from './routes.js';

const projects = [{ id: 'bodega-bytes' }, { id: 'my-links' }];

describe('parseRoute', () => {
  it('reconhece a janela pelo endereço', () => {
    expect(parseRoute('#/tecnologias', projects)).toEqual({ windowId: 'technologies', project: null });
  });

  it('reconhece um projeto específico', () => {
    expect(parseRoute('#/projetos/my-links', projects)).toEqual({
      windowId: 'projects',
      project: { id: 'my-links' },
    });
  });

  it('ignora projeto que não existe e endereço desconhecido', () => {
    expect(parseRoute('#/projetos/nao-existe', projects).project).toBeNull();
    expect(parseRoute('#/qualquer-coisa', projects).windowId).toBeNull();
    expect(parseRoute('', projects).windowId).toBeNull();
  });
});

describe('buildRoute', () => {
  it('monta o endereço da janela e do projeto', () => {
    expect(buildRoute('experience')).toBe('#/experiencia');
    expect(buildRoute('projectDetail', { id: 'bodega-bytes' })).toBe('#/projetos/bodega-bytes');
  });

  it('volta vazio quando não há janela com endereço', () => {
    expect(buildRoute(null)).toBe('');
    expect(buildRoute('projectDetail', null)).toBe('');
  });

  it('ida e volta dão o mesmo resultado', () => {
    const route = buildRoute('projectDetail', projects[0]);
    expect(parseRoute(route, projects).project).toBe(projects[0]);
  });
});
