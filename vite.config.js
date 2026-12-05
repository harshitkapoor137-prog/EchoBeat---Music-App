import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

function copyOriginalMedia() {
  return {
    name: 'copy-echobeat-media',
    closeBundle() {
      const root = process.cwd();
      const output = resolve(root, 'dist');
      for (const folder of ['image', 'music']) {
        const source = resolve(root, folder);
        const target = resolve(output, folder);
        if (existsSync(source)) {
          mkdirSync(output, { recursive: true });
          cpSync(source, target, { recursive: true, force: true });
        }
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), copyOriginalMedia()],
  build: { outDir: 'dist', assetsDir: 'assets' }
});
