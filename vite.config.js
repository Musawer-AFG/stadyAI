import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Forward browser requests to the local Ollama HTTP API.
// This also avoids cross-origin (CORS) problems during development.
const proxy = {
  '/api/generate': { target: 'http://127.0.0.1:11434', changeOrigin: true },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { host: '127.0.0.1', port: 5173, proxy },
  preview: { host: '127.0.0.1', proxy },
});
