import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

async function attachApiMiddleware(server: {
  middlewares: {
    use: (
      handler: (
        req: import('node:http').IncomingMessage,
        res: import('node:http').ServerResponse,
        next: (err?: unknown) => void
      ) => void
    ) => void;
  };
}) {
  const { app } = await import('./server/app.js');
  server.middlewares.use((req, res, next) => {
    if (req.url && req.url.startsWith('/api')) {
      app(req, res, next);
      return;
    }
    next();
  });
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'vayu-backend-api',
      async configureServer(server) {
        await attachApiMiddleware(server);
      },
      async configurePreviewServer(server) {
        await attachApiMiddleware(server);
      },
    },
  ],
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
});
