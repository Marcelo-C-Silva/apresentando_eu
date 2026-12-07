# Portfolio OS – João Marcelo

Portfólio pessoal em forma de **área de trabalho retrô**, inspirada nos primeiros Macintosh: cada seção abre como uma janela, e um player de música acompanha a visita.

Feito com **React**, **Vite** e **System.css**.

**Acesse:** [apresentando-eu.vercel.app](https://apresentando-eu.vercel.app)

![Área de trabalho com a janela Sobre e o player de música](docs/screenshots/desktop-sobre.png)

## Telas

### Desktop

As janelas podem ser arrastadas, redimensionadas, minimizadas e maximizadas, e sempre se ajustam ao tamanho da tela.

![Janela de projetos com o detalhe do projeto Bodega de Bytes](docs/screenshots/desktop-projetos.png)

![Janela de tecnologias agrupadas por categoria](docs/screenshots/desktop-tecnologias.png)

### Mobile

No celular, aparece uma janela por vez, em tela cheia, e o player vira uma mini barra fixa embaixo.

<p align="center">
  <img src="docs/screenshots/mobile-sobre.png" alt="Tela Sobre no celular com a mini barra do player" width="280">
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-player.png" alt="Projetos no celular com a mini barra do player aberta" width="280">
</p>

## Funcionalidades

- **Área de trabalho retrô:** barra de menu, ícones e janelas no estilo Mac clássico.
- **Janelas de conteúdo:** Sobre, Experiência, Projetos (com detalhe de cada projeto), Tecnologias, Contato e "Sobre este portfólio" (clique em Portfolio OS 2.0).
- **Português e inglês:** botão EN/PT na barra de menu. O link `?lang=en` já abre em inglês, e a escolha fica salva.
- **Links diretos:** cada janela tem endereço próprio, como `#/projetos/bodega-bytes`, e o detalhe do projeto tem o botão "Copiar link".
- **Contato:** formulário que abre o aplicativo de e-mail com a mensagem pronta, sem depender de servidor.
- **Player de música:** tocar, pausar, faixa anterior e próxima, modo aleatório e um CD que gira enquanto a música toca. A música continua ao navegar entre as janelas.
- **Mobile:** uma janela por vez e mini barra do player, que se expande para mostrar mais controles.
- **Currículo em PDF:** download direto pelo ícone da área de trabalho.
- **Teclado e acessibilidade:** teclas 1 a 6 abrem as janelas, Esc fecha a janela da frente, e o foco acompanha a janela aberta.
- **Compartilhamento e busca:** favicon, imagem de prévia (Open Graph) e conteúdo legível por buscadores.

## Tecnologias

- [React](https://react.dev/) e [Vite](https://vite.dev/)
- [System.css](https://sakofchit.github.io/system.css/), para o visual retrô
- [react-rnd](https://github.com/bokuweb/react-rnd), para arrastar e redimensionar janelas
- [Vitest](https://vitest.dev/) e [Playwright](https://playwright.dev/), para os testes
- ESLint e Prettier, para manter o código padronizado
- [Vercel Web Analytics](https://vercel.com/docs/analytics), para contar visitas sem cookies

## Como executar

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev
```

Depois, abra `http://localhost:5173`.

## Scripts

| Comando            | O que faz                                                                             |
| ------------------ | ------------------------------------------------------------------------------------- |
| `npm run dev`      | Servidor local de desenvolvimento                                                     |
| `npm run build`    | Roda o lint e os testes e, se passarem, gera o build em `dist/`                       |
| `npm run preview`  | Abre o último build localmente                                                        |
| `npm test`         | Testes de lógica (Vitest)                                                             |
| `npm run test:e2e` | Testes no navegador, em desktop e celular (Playwright, usa o Google Chrome instalado) |
| `npm run lint`     | Verifica o código com ESLint                                                          |
| `npm run format`   | Formata o código com Prettier                                                         |

Como o `build` roda o lint e os testes antes, a Vercel não publica uma versão com erro.

## Estrutura

```txt
src/
  components/   janelas, barra de menu, ícones e player
  data/         conteúdo do portfólio (portfolio.js) e playlist (music.js)
  hooks/        lógica do player de música
  i18n/         textos da interface em português e inglês
  styles/       estilos do site
  utils/        janelas, links diretos, atalhos e caminhos dos arquivos

tests/e2e/      testes no navegador (Playwright)

public/assets/
  desktop/      ícones da área de trabalho
  img/          imagens dos projetos e ícones de tecnologias
  docs/         currículo em PDF
  music/        músicas do player e créditos

docs/screenshots/   imagens deste README
```

Para editar o conteúdo, altere `src/data/portfolio.js` e a versão em inglês em `src/data/portfolio.en.js`. Para trocar as músicas, coloque os arquivos em `public/assets/music` e edite `src/data/music.js`.

## Publicação

O site é publicado na [Vercel](https://vercel.com/), ligada a este repositório: cada push na `main` gera uma nova versão automaticamente (build `npm run build`, pasta `dist`).

## Músicas

As faixas do player são de domínio público (CC0) ou foram criadas para este projeto. A origem e a licença de cada uma estão em [`public/assets/music/CREDITOS.md`](public/assets/music/CREDITOS.md).

## Autor

Desenvolvido por **João Marcelo Carneiro da Silva**.

[GitHub](https://github.com/Marcelo-C-Silva) · [LinkedIn](https://www.linkedin.com/in/jo%C3%A3o-marcelo-009873234/)
