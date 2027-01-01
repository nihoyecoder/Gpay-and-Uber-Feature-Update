import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      /* Two pages: the prototype and the design system preview. */
      input: ['index.html', 'design-system.html'],
    },
  },
})
