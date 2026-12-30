import { expect, test } from '@playwright/test';
import { projects } from '../../src/data/portfolio.js';

const menu = (page, label) => page.locator('.menu-navigation').getByRole('button', { name: label });

test.describe('desktop', () => {
  test.skip(({ isMobile }) => isMobile, 'Só no desktop');

  test('abre com Sobre e Player e mostra todos os ícones', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'João Marcelo' })).toBeVisible();
    await expect(page.locator('[data-window-id=music]')).toBeVisible();
    await expect(page.locator('.desktop-icon')).toHaveCount(7);
  });

  test('abre o detalhe de um projeto e fecha com Esc', async ({ page }) => {
    await page.goto('/');
    await menu(page, 'Projetos').click();
    await page.getByRole('button', { name: 'Ver mais sobre Bodega de Bytes' }).click();
    const detail = page.locator('[data-window-id=projectDetail]');
    await expect(detail.getByRole('heading', { name: 'Bodega de Bytes' })).toBeVisible();
    await expect(detail.getByRole('link', { name: 'Ver site' })).toHaveAttribute('href', /bodegadebytes/);
    await page.keyboard.press('Escape');
    await expect(detail).toHaveCount(0);
  });

  test('o player toca, troca de faixa e para ao fechar', async ({ page }) => {
    await page.goto('/');
    const player = page.locator('[data-window-id=music]');
    await player.getByRole('button', { name: 'Tocar' }).click();
    await expect(player.getByRole('button', { name: 'Pausar' })).toBeVisible();
    await player.getByRole('button', { name: 'Próxima faixa' }).click();
    await expect(player.locator('.music-player__title')).toHaveText('Machines With Feelings');
    await player.getByRole('button', { name: /^Fechar/ }).click();
    expect(await page.locator('audio').evaluate((audio) => audio.paused)).toBe(true);
  });

  test('janelas cabem na tela pequena de notebook', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 650 });
    await page.goto('/');
    await menu(page, 'Tecnologias').click();
    const box = await page.locator('[data-window-id=technologies] .retro-window').boundingBox();
    expect(box.y + box.height).toBeLessThanOrEqual(650);
  });
});

test.describe('mobile', () => {
  test.skip(({ isMobile }) => !isMobile, 'Só no celular');

  test('mostra uma janela por vez e a mini barra do player', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.music-bar')).toBeVisible();
    await menu(page, 'Projetos').click();
    await expect(page.locator('.compact-window:not(.is-covered)')).toHaveCount(1);
    await expect(page.locator('[data-window-id=projects]')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('a música continua tocando ao navegar', async ({ page }) => {
    await page.goto('/');
    await page.locator('.music-bar').getByRole('button', { name: 'Tocar' }).tap();
    await menu(page, 'Experiência').tap();
    await menu(page, 'Projetos').tap();
    await expect(page.locator('.music-bar').getByRole('button', { name: 'Pausar' })).toBeVisible();
  });
});

test.describe('links diretos', () => {
  test('um link de projeto abre o detalhe já na frente', async ({ page }) => {
    await page.goto('/#/projetos/bodega-bytes');
    await expect(page.locator('[data-window-id=projectDetail]')).toBeVisible();
    await expect(page.locator('[data-window-id=projectDetail] .title')).toHaveText('Bodega de Bytes');
  });

  test('o endereço acompanha a janela aberta', async ({ page }) => {
    await page.goto('/');
    await menu(page, 'Tecnologias').click();
    await expect(page).toHaveURL(/#\/tecnologias$/);
    await page.keyboard.press('Escape');
    await expect(page).not.toHaveURL(/#\/tecnologias/);
  });

  test('colar outro endereço com a página aberta abre a janela', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => (window.location.hash = '#/contato'));
    await expect(page.locator('[data-window-id=contact]')).toBeVisible();
  });
});

test('o formulário de contato monta o e-mail com nome e mensagem', async ({ page }) => {
  await page.goto('/#/contato');
  const contact = page.locator('[data-window-id=contact]');
  await contact.getByLabel('Seu nome').fill('Ana');
  await contact.getByLabel('Mensagem').fill('Olá, vi seu portfólio!');
  // O texto digitado precisa ficar legível, com e sem foco: contraste de pelo menos 4,5 (WCAG AA).
  for (const field of [contact.getByLabel('Seu nome'), contact.getByLabel('Mensagem')]) {
    for (const focused of [false, true]) {
      if (focused) await field.click();
      else await page.locator('body').click({ position: { x: 5, y: 760 } });
      const contrast = await field.evaluate((element) => {
        const style = getComputedStyle(element);
        const luminance = (color) => {
          const [r, g, b] = color
            .match(/\d+/g)
            .slice(0, 3)
            .map((value) => {
              const channel = Number(value) / 255;
              return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
            });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const [light, dark] = [
          luminance(style.webkitTextFillColor || style.color),
          luminance(style.backgroundColor),
        ].sort((a, b) => b - a);
        return (light + 0.05) / (dark + 0.05);
      });
      expect(contrast, `${focused ? 'com' : 'sem'} foco`).toBeGreaterThanOrEqual(4.5);
    }
  }
  await contact.getByRole('button', { name: 'Escrever e-mail' }).click();
  const link = contact.getByRole('link', { name: 'tente por este link' });
  const href = decodeURIComponent(await link.getAttribute('href'));
  expect(href).toContain('mailto:carneiromarcelodev@gmail.com');
  expect(href).toContain('Contato pelo portfólio – Ana');
  expect(href).toContain('Olá, vi seu portfólio!');
});

test.describe('idioma', () => {
  test('troca para inglês e lembra a escolha', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Switch to English/ }).click();
    await expect(page.locator('.menu-navigation')).toContainText('Experience');
    await expect(page).toHaveURL(/lang=en/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.reload();
    await expect(page.locator('.menu-navigation')).toContainText('Projects');
    await page.getByRole('button', { name: /Mudar para português/ }).click();
    await expect(page.locator('.menu-navigation')).toContainText('Projetos');
  });

  test('cada idioma baixa o seu currículo', async ({ page }) => {
    for (const [url, file] of [
      ['/?lang=pt', 'Curriculo_Joao_Marcelo.pdf'],
      ['/?lang=en', 'Resume_Joao_Marcelo.pdf'],
    ]) {
      await page.goto(url);
      const links = page.locator('a[download]');
      await expect(links).toHaveCount(2);
      for (const link of await links.all()) {
        await expect(link).toHaveAttribute('href', new RegExp(`${file}$`));
      }
      const response = await page.request.get(await links.first().getAttribute('href'));
      expect(response.headers()['content-type']).toContain('application/pdf');
    }
  });

  test('o link com ?lang=en abre um projeto em inglês', async ({ page }) => {
    await page.goto('/?lang=en#/projetos/prototype-bodega');
    const detail = page.locator('[data-window-id=projectDetail]');
    await expect(detail.locator('.title')).toHaveText('Bodega de Bytes Prototype');
    await expect(detail.getByRole('link', { name: 'Open in Figma' })).toBeVisible();
  });
});

test.describe('extras', () => {
  test.skip(({ isMobile }) => isMobile, 'Atalhos de teclado são do desktop');

  test('números abrem janelas e não atrapalham a digitação', async ({ page }) => {
    await page.goto('/');
    // Numa máquina lenta, a primeira tecla pode chegar antes de o site ativar os atalhos: tenta de novo.
    await expect(async () => {
      await page.keyboard.press('3');
      await expect(page.locator('[data-window-id=projects]')).toBeVisible({ timeout: 500 });
    }).toPass({ timeout: 10_000 });
    await page.keyboard.press('5');
    const contact = page.locator('[data-window-id=contact]');
    await contact.getByLabel('Seu nome').fill('Teste 2');
    await expect(page.locator('[data-window-id=experience]')).toHaveCount(0);
  });

  test('Portfolio OS abre a janela sobre o portfólio', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Sobre este portfólio/ }).click();
    const system = page.locator('[data-window-id=system]');
    await expect(system).toContainText(`${projects.length} projetos`);
    await expect(system.getByRole('link', { name: 'Ver o código no GitHub' })).toBeVisible();
  });
});
