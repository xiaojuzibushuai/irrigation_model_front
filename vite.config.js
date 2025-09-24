import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import viteImagemin from 'vite-plugin-imagemin'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    // 图片压缩插件
    viteImagemin({
      gifsicle: {
        optimizationLevel: 7, // GIF 压缩等级
        interlaced: false,
      },
      optipng: {
        optimizationLevel: 7, // PNG 压缩等级
      },
      mozjpeg: {
        quality: 75, // JPEG 压缩质量（建议 65-80 之间）
      },
      pngquant: {
        quality: [0.65, 0.9], // PNG 压缩质量范围
        speed: 4,
      },
      svgo: {
        plugins: [
          { removeViewBox: false },
          { removeEmptyAttrs: true },
        ],
      },
      webp: {
        quality: 75 // 额外生成 WebP（现代浏览器加载更快）
      }
    })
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
