import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { visualizer } from 'rollup-plugin-visualizer';

const isAnalyze = process.env.ANALYZE === 'true';

export default defineConfig({
  resolve: {
    alias: {
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@app': path.resolve(__dirname, 'src/app'),
      '@atomic': path.resolve(__dirname, 'src/atomic'),
      '@atomic-samples': path.resolve(__dirname, 'src/atomic-samples'),
      '@utils': path.resolve(__dirname, 'src/utils'),
    },
  },
  plugins: [react(), tailwindcss(), isAnalyze && visualizer({ open: true, gzipSize: true, brotliSize: true })],
  build: {
    emptyOutDir: true,
    outDir: 'dist/public',
    chunkSizeWarningLimit: 1100,
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.message?.includes('Circular chunk')) return;
        warn(warning);
      },
      output: {
        manualChunks(id) {
          // Agrupa React core junto para evitar problemas de CommonJS
          if (['node_modules/react/', 'node_modules/react-dom/', 'node_modules/scheduler/'].some(p => id.includes(p))) return 'react-vendor';
          if (id.includes('node_modules/react-router/')) return 'router';
          if (id.includes('node_modules/@apollo/') || id.includes('node_modules/graphql/')) return 'apollo';
          if (id.includes('node_modules/firebase/')) return 'firebase';
          if (id.includes('node_modules/react-hook-form/') || id.includes('node_modules/zod/')) return 'forms';
          if (id.includes('node_modules/react-datepicker/') || id.includes('node_modules/react-phone-number-input/') || id.includes('node_modules/@radix-ui/')) return 'ui';
          if (id.includes('node_modules/date-fns/') || id.includes('node_modules/tailwind-merge/') || id.includes('node_modules/tailwind-variants/')) return 'utils';
        },
      },
    },
  },
});
