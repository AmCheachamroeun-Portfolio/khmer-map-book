import { statSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { cp } from 'node:fs/promises';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function serveAudioFiles(root: string) {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (!url.pathname.startsWith('/audio/')) return next();
    if (statSync(path.join(root, url.pathname), { throwIfNoEntry: false })?.isFile()) return next();
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Audio file not found');
  };
}

function staticAudio(): Plugin {
  return {
    name: 'kmb-static-audio',
    configureServer(server) {
      server.middlewares.use(serveAudioFiles(server.config.publicDir));
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveAudioFiles(path.resolve(server.config.root, server.config.build.outDir)));
    },
    async writeBundle({ dir }) {
      // Stage H2 publishes the manifest and leaves local Edge TTS files for development.
      if (!dir) return;
      const publicDir = path.resolve(__dirname, 'public');
      await cp(publicDir, dir, {
        recursive: true,
        filter: (file) => !file.startsWith(path.join(publicDir, 'audio') + path.sep) || !/\.mp3$/i.test(file),
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticAudio()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2022',
    copyPublicDir: false,
    manifest: 'offline-assets.json',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          // Only isolate core framework/i18n/map libraries that do not pull shared
          // helpers (like zustand/clsx) into async-only Three.js or Recharts chunks.
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/react-router/') ||
            id.includes('/node_modules/react-router-dom/') ||
            id.includes('/node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }
          if (id.includes('/node_modules/i18next/') || id.includes('/node_modules/react-i18next/')) {
            return 'vendor-i18n';
          }
          if (id.includes('/node_modules/maplibre-gl/')) {
            return 'vendor-map';
          }
          return undefined;
        },
      },
    },
  },
});
