import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import ChartContainer from '@/components/ChartContainer.vue'
import 'element-plus/dist/index.css'
import './assets/main.css'
import 'tailwindcss/tailwind.css'

const app = createApp(App)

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

// 挂载应用
app.mount('#app')
