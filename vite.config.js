import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base works for both username.github.io and username.github.io/<repo>
export default defineConfig({
  plugins: [react()],
  base: './',
})
