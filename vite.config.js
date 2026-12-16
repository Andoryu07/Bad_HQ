import { defineConfig } from 'vite';

// Relative base so the same build works on GitHub Pages (/Bad_HQ/)
// and inside the Android app (served from the app bundle).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    target: 'es2020',
  },
});
