import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    emptyOutDir: false,
    outDir: 'public/assets',
    rollupOptions: {
      input: 'src/client/entry-client.tsx',
      output: {
        entryFileNames: 'entry-client.js',
        assetFileNames: '[name][extname]',
      },
    },
  },
})
