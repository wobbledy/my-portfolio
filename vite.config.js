import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves a project repo under its repo name, so this repo
// (`my-portfolio`) lives at wobbledy.com/my-portfolio/
// (and at wobbledy.github.io/my-portfolio/).
export default defineConfig({
  base: '/my-portfolio/',
  plugins: [react()],
});
