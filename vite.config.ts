import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: '/mangal-vuzovsky/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'copy-root-menu-images',
      apply: 'build',
      closeBundle() {
        const distDir = path.resolve(projectRoot, 'dist');
        if (!fs.existsSync(distDir)) return;

        for (const fileName of fs.readdirSync(projectRoot)) {
          if (!/\.jpe?g$/i.test(fileName)) continue;
          fs.copyFileSync(
            path.resolve(projectRoot, fileName),
            path.resolve(distDir, fileName),
          );
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': projectRoot,
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
