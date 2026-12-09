import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Baut den Prototyp als EINE HTML-Datei (JS, CSS und Schriften eingebettet):
// lässt sich per Doppelklick öffnen und als Artifact veröffentlichen.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: {
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 5000,
  },
});
