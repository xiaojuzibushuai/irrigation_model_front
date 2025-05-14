import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  build: {
    chunkSizeWarningLimit: 1500,
  },
  server: {
    port: 5731,
    proxy: {
      '/api': {
          target: 'http://127.0.0.1:8088/irrigation_model_api/v1',
          // target: 'https://api.zrwater.cn/irrigation_model_api/v1',  // 线上地址
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
