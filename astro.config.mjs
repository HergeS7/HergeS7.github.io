// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Réglages du site. Détail et raisons : docs/04-architecture.md
export default defineConfig({
  site: 'https://herges7.github.io',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
