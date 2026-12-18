import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { createContactHandler } from './api/contact.js';

function localContactApiPlugin() {
  return {
    name: 'local-contact-api-middleware',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      const contactHandler = createContactHandler({ env: { ...process.env, ...env } });

      server.middlewares.use('/api/contact', (req, res, next) => {
        if (!req.url || req.url === '/' || req.url.startsWith('?')) {
          Promise.resolve(contactHandler(req, res)).catch(next);
          return;
        }
        next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localContactApiPlugin()],
});
