import { resolve } from 'node:path'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  build: {
    rolldownOptions: {
      input: [
        'index.html',
        'servicios/index.html',
        'trabajos/index.html',
        'cotizador/index.html',
        'preguntas-frecuentes/index.html',
      ].map((archivo) => resolve(import.meta.dirname, archivo)),
    },
  },
})
