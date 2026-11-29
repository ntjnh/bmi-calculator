import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { playwright } from '@vitest/browser-playwright'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  test: {
    include: ['tests/**/*.{test,spec}.{js,jsx}'],
    browser: {
      provider: playwright(),
      enabled: true,
      instances: [
        { browser: 'chromium' }
      ],
      viewport: {
        width: 1440, 
        height: 900
      }
    }
  }
})
