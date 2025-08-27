// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // If your index.html is in the root, you DON'T need the 'root' property.
  // If you set `root: 'src'`, Vite will look for `src/index.html`.
  plugins: [react()],
})