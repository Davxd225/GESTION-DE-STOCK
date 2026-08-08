import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Ajout de l'import

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Ajout du plugin ici
  ],
})