import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the `portfolio` repo at wobbledy.com/portfolio/
// (and at wobbledy.github.io/portfolio/ until the custom domain is live).
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
});
