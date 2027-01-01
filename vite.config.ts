import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const STATIC_FOLDERS = ['script', 'stylesheet', 'images'] as const;
const ROOT_DIR = import.meta.dirname;

function copyDirRecursive(src: string, dest: string): void {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, {recursive: true});
  for (const entry of fs.readdirSync(src, {withFileTypes: true})) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

export default defineConfig({
  plugins: [
    {
      name: 'copy-standalone-static-folders',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) return;
        const distDir = path.resolve(ROOT_DIR, 'dist');
        if (!fs.existsSync(distDir)) return;
        // Replace Vite's hashed assets output with the clean standalone HTML/CSS/JS/images layout
        const hashedAssets = path.join(distDir, 'assets');
        if (fs.existsSync(hashedAssets)) {
          fs.rmSync(hashedAssets, {recursive: true, force: true});
        }
        fs.copyFileSync(
          path.resolve(ROOT_DIR, 'index.html'),
          path.resolve(distDir, 'index.html'),
        );
        for (const folder of STATIC_FOLDERS) {
          copyDirRecursive(
            path.resolve(ROOT_DIR, folder),
            path.resolve(distDir, folder),
          );
        }
      },
    },
  ],
  server: {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
    fs: {
      allow: [path.resolve(ROOT_DIR)],
    },
  },
});
