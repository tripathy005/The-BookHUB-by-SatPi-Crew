import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',  // Optional: Allows access via "localhost"
    port: 4000,         // Change this to your desired port number
    open: true,         // Opens the browser automatically
  },
})
