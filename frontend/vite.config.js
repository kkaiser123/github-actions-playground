import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// `vite preview` inherits this proxy as well.
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: { '/api': 'http://localhost:8080' },
  },
})
