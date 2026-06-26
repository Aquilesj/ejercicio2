import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8001, // 👈 Escribe aquí el puerto de la aplicación
    host: true  // 👈 Esto es obligatorio para que Docker pueda transmitir el puerto
  }
})