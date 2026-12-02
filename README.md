# Portfolio OS – João Marcelo

Portfólio pessoal em forma de **área de trabalho retrô**, inspirada nos primeiros Macintosh: cada seção abre como uma janela, e um player de música acompanha a visita.

Feito com **React**, **Vite** e **System.css**.

**Acesse:** [beautiful-fudge-a3b934.netlify.app](https://beautiful-fudge-a3b934.netlify.app)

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
- **Janelas de conteúdo:** Sobre, Experiência, Projetos (com detalhe de cada projeto), Tecnologias e Contato.
- **Player de música:** tocar, pausar, faixa anterior e próxima, modo aleatório e um CD que gira enquanto a música toca. A música continua ao navegar entre as janelas.
- **Mobile:** uma janela por vez e mini barra do player, que se expande para mostrar mais controles.
- **Currículo em PDF:** download direto pelo ícone da área de trabalho.
- **Acessibilidade:** navegação por teclado, foco nas janelas abertas e Esc para fechar a janela ativa.
- **Compartilhamento e busca:** favicon, imagem de prévia (Open Graph) e conteúdo legível por buscadores.

## Tecnologias

- [React](https://react.dev/) e [Vite](https://vite.dev/)
- [System.css](https://sakofchit.github.io/system.css/), para o visual retrô
- [react-rnd](https://github.com/bokuweb/react-rnd), para arrastar e redimensionar janelas

## Como executar

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev
```

Depois, abra `http://localhost:5173`.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor local de desenvolvimento |
| `npm run build` | Build para o GitHub Pages, em `dist/`, no caminho `/apresentando_eu/` |
| `npm run build:netlify` | Build para hospedagem na raiz do domínio, em `dist-netlify/` |
| `npm run preview` | Abre o último build localmente |

Na Vercel, o build usa a raiz do domínio automaticamente, porque a variável `VERCEL` é detectada no `vite.config.js`.

## Estrutura

```txt
src/
  components/   janelas, barra de menu, ícones e player
  data/         conteúdo do portfólio (portfolio.js) e playlist (music.js)
  hooks/        lógica do player de música
  styles/       estilos do site
  utils/        caminhos dos arquivos públicos

public/assets/
  desktop/      ícones da área de trabalho
  img/          imagens dos projetos e ícones de tecnologias
  docs/         currículo em PDF
  music/        músicas do player e créditos

docs/screenshots/   imagens deste README
```

Para editar o conteúdo, altere `src/data/portfolio.js`. Para trocar as músicas, coloque os arquivos em `public/assets/music` e edite `src/data/music.js`.

## Publicação

- **GitHub Pages:** o workflow em `.github/workflows/deploy.yml` publica a cada push na `main`.
- **Vercel:** importe o repositório em [vercel.com/new](https://vercel.com/new). As configurações detectadas (Vite, `npm run build`, pasta `dist`) já funcionam.
- **Netlify:** gere a pasta com `npm run build:netlify` e envie `dist-netlify` pelo painel do Netlify.

## Músicas

As faixas do player são de domínio público (CC0) ou foram criadas para este projeto. A origem e a licença de cada uma estão em [`public/assets/music/CREDITOS.md`](public/assets/music/CREDITOS.md).

## Autor

Desenvolvido por **João Marcelo Carneiro da Silva**.

[GitHub](https://github.com/Marcelo-C-Silva) · [LinkedIn](https://www.linkedin.com/in/jo%C3%A3o-marcelo-009873234/)
