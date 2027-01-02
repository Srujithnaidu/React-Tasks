import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        counter: resolve(process.cwd(), 'counter/index.html'),
        instapost: resolve(process.cwd(), 'instapost/index.html'),
        movies: resolve(process.cwd(), 'movies/index.html'),
        registration: resolve(process.cwd(), 'registration/index.html'),
        pokemon:resolve(process.cwd(),'pokemon/index.html')
      },
    },
  },
})