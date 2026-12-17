import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vitest : que les tests unitaires (tests/e2e/ = Playwright)
  test: {
    include: ['tests/unit/**/*.test.js'],
  },
})
