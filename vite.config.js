import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function copyImagesPlugin() {
  return {
    name: 'copy-assets-images',
    closeBundle() {
      const srcDir = path.resolve(process.cwd(), 'assets/images');
      const destDir = path.resolve(process.cwd(), 'dist/assets/images');
      if (fs.existsSync(srcDir)) {
        fs.mkdirSync(destDir, { recursive: true });
        fs.cpSync(srcDir, destDir, { recursive: true });
      }
    }
  };
}

export default defineConfig({
  root: './',
  plugins: [copyImagesPlugin()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
