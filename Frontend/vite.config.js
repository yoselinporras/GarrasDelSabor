import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  // Nombre del repositorio en GitHub: el sitio se publica en https://yoselinporras.github.io/GarrasDelSabor/
  base: '/GarrasDelSabor/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
