import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // Alias '@' to the 'src' directory
      '@': path.resolve(__dirname, './src'),
      // Example of another alias for a 'components' folder
      '@components': path.resolve(__dirname, './src/components'),
    },
  },
})
