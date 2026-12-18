import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative paths allow the site to work on GitHub Pages project URLs.
  base: './',
  plugins: [react()]
});
