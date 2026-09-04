import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Note: /api routes are Vercel serverless functions (see api/ folder), not part
// of this Vite app. Use `vercel dev` instead of `vite dev` if you need the
// coding-profile API routes working locally — see README for details.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
