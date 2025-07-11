import axios from 'axios'
import { errorHandler } from './errorHandler'
import { useUserStore } from '@/stores/user'

export const base_url = import.meta.env.DEV
    ? '/api'  // 开发环境：走 proxy
    : 'http://smart.zrwater.cn/irrigation_model_api/v1';  // 生产环境

// 创建axios实例
const request = axios.create({
  baseURL: base_url,
  timeout: 15000
})

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 通过Pinia获取token
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers['Authorization'] = `Bearer ${userStore.token}`
    }
    return config
  },
  error => {
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    return errorHandler(error)
  }
)

export default request 