/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(rawId: string) {
          const id = rawId.replace(/\\/g, '/');

          if (id.includes('/node_modules/')) {
            if (
              id.includes('/react/') ||
              id.includes('/react-dom/') ||
              id.includes('/react-router') ||
              id.includes('/scheduler/')
            ) {
              return 'vendor-react';
            }

            if (
              id.includes('/d3-geo/') ||
              id.includes('/d3-array/') ||
              id.includes('/topojson-client/') ||
              id.includes('/world-atlas/')
            ) {
              return 'vendor-geo';
            }

            if (id.includes('/leaflet/') || id.includes('/react-leaflet/')) {
              return 'vendor-leaflet';
            }

            if (id.includes('/lucide-react/')) {
              return 'vendor-icons';
            }
          }

          if (id.includes('/src/data/geo/historical-polygons.json')) {
            return 'data-historical-geo';
          }

          if (id.includes('/src/data/i18n/entities-en.json')) {
            return 'data-entities-en';
          }

          if (
            id.includes('/src/data/countries.json') ||
            id.includes('/src/data/historical.json') ||
            id.includes('/src/data/geo/supplemental-countries.json')
          ) {
            return 'data-entities';
          }

          return undefined;
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
});
