import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // در GitHub Pages آدرس پروژه زیرمسیر نام مخزن است؛ این مقدار را Workflow تنظیم می‌کند.
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/api': 'http://localhost:4000',
      '/python-api': { target: 'http://localhost:8001', changeOrigin: true, rewrite: (path) => path.replace(/^\/python-api/, '') },
      '/java-api': { target: 'http://localhost:8080', changeOrigin: true, rewrite: (path) => path.replace(/^\/java-api/, '') }
    }
  }
});
