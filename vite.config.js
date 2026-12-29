import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// BASE_PATH lets the same build run at "/" (own domain) or under a sub-path (GitHub Pages).
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  // Same value in the prerendered HTML and in the browser bundle, so hydration never mismatches.
  define: { __BUILD_YEAR__: JSON.stringify(String(new Date().getFullYear())) },
  plugins: [react(), tailwindcss()],
})
