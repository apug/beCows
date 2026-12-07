import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages serve il progetto sotto /beCows/
export default defineConfig({
  base: '/beCows/',
  plugins: [vue()],
})
