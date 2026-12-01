import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// El sitio se publica en https://cam-morales.github.io (raíz del dominio).
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
