import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel serves from the root; GitHub Pages serves from /<repo-name>/
const base = process.env.VERCEL ? '/' : '/smart-weather-app/'

export default defineConfig({ plugins: [react()], base })