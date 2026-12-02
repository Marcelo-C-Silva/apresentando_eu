import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages publica em /apresentando_eu/; a Vercel (que define VERCEL=1 no build) publica na raiz.
const GITHUB_PAGES_BASE = '/apresentando_eu/';

export default defineConfig(({ command }) => ({
  base: command === 'build' && !process.env.VERCEL ? GITHUB_PAGES_BASE : '/',
  plugins: [react()],
}));
