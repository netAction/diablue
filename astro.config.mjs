import { defineConfig } from 'astro/config';
import { validateOutput } from './scripts/validate-output.mjs';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  integrations: [validateOutput()],
  vite: {
    optimizeDeps: {
      include: ['pdfmake/build/pdfmake.js', 'pdfmake/build/vfs_fonts.js'],
    },
  },
});
