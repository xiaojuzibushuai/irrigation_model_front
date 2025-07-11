import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import ChartContainer from '@/components/ChartContainer.vue'
import 'element-plus/dist/index.css'
import './assets/main.css'
import 'tailwindcss/tailwind.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia()

// 全局错误处理
app.config.errorHandler = (err, vm, info) => {
  console.error('Global error:', err)
  console.error('Error info:', info)
}

// 注册全局组件
app.component('ChartContainer', ChartContainer)

// 使用插件
app.use(router)
app.use(ElementPlus)
app.use(pinia)

// 全局注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 挂载应用
app.mount('#app')
