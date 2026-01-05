import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,       // 可选
    strictPort: true, // 可选：端口被占用就直接失败
    allowedHosts: [
      'growdu.cn'
    ]
  }
})
