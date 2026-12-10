import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  root: '.',
  plugins: [react()],
  define: { 'process.env.NODE_ENV': '"production"' },
  publicDir: false,
  build: {
    minify: true,
    outDir: 'js',
    emptyOutDir: true,
    lib: { entry: 'src/lanyard-standalone.jsx', formats: ['es'], fileName: () => 'badge.js' },
    cssCodeSplit: false
  }
});
