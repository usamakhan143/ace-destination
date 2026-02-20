import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'fs'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-htaccess',
      closeBundle() {
        // Copy .htaccess to dist folder after build
        try {
          copyFileSync(
            resolve(__dirname, '.htaccess'),
            resolve(__dirname, 'dist', '.htaccess')
          )
          console.log('✅ .htaccess copied to dist folder')
        } catch (error) {
          console.warn('⚠️  Could not copy .htaccess:', error.message)
        }
      }
    }
  ],
  server: {
    port: 3000
  }
})

