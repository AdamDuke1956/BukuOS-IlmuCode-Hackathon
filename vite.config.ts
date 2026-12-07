import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: { host: '127.0.0.1' },
  test: {
    environment: 'node',
    include: ['src/__tests__/**/*.test.ts'],
  },
});
