import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages hosts this repository under /Sriram-Bathini-Portfolio/.
export default defineConfig({
  plugins: [react()],
  base: '/Sriram-Bathini-Portfolio/',
})
