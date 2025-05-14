import axios from 'axios'
import { ElMessage } from 'element-plus'


export const base_url = import.meta.env.DEV
    ? '/api'  // 开发环境：走 proxy
    : 'http://api.zrwater.cn/irrigation_model_api/v1';  // 生产环境

// 创建axios实例
const request = axios.create({
  baseURL: base_url,
  timeout: 15000
})

// 请求拦截器
request.interceptors.request.use(
  config => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    // 处理错误响应
    if (error.response?.data?.msg) {
      // 如果后端返回了错误信息，使用后端的错误信息
      ElMessage.error(error.response.data.msg)
      return Promise.reject(new Error(error.response.data.msg))
    } else {
      // 如果是网络错误等其他错误，显示通用错误信息
      const message = '请求失败，请稍后重试'
      ElMessage.error(message)
      return Promise.reject(new Error(message))
    }
  }
)

// 登录接口
export const login = (data) => {
  return request({
    url: '/auth/login',
    method: 'post',
    data
  })
}

// 登出接口
export const logout = () => {
  return request({
    url: '/auth/logout',
    method: 'post'
  })
}

// 注册接口
export const register = (data) => {
  return request({
    url: '/users/register',
    method: 'post',
    data
  })
}

//发送验证码 TODO
export const sendVerifyCode = (data) => {
  return request({
    url: '/users/sendVerifyCode',
    method: 'post',
    data
  })
}
// 需水量预测接口
export const getWaterDemand = (params) => {
  return request({
    url: '/core/getCommonRealCropTranspiration',
    method: 'post',
    data: params
  })
}
// 来水预报接口
export const getWaterInflow = (params) => {
  return request({
    url: '/core/getCommonInComingWaterForecastDemo',
    method: 'post',
    data: params
  })
}
// 灌溉预报接口
export const getIrrigationForecast = (params) => {
  return request({
    url: '/core/getCommonRealCropIrrigationForecast',
    method: 'post',
    data: params
  })
}
// 灌溉决策接口
export const getIrrigationDecision = (params) => {
  return request({
    url: '/core/getCommonCropIrrigationDecision',
    method: 'post',
    data: params
  })
}
// 水量调配接口
export const getWaterDistribution = (params) => {
  return request({
    url: '/core/getCommonWaterScheduleDistributionDemo',
    method: 'post',
    data: params
  })
}

// 添加权限检查函数
export const checkGuestPermission = () => {
  const userRole = localStorage.getItem('userRole')
  if (userRole === 'guest') {
    return false
  }
  return true
}

// 添加统一的权限检查消息

export const GUEST_MESSAGES = {
  waterDemand: '游客账号不支持需水量预报功能，请登录后使用',
  waterInflow: '游客账号不支持来水预报功能，请登录后使用',
  irrigation: '游客账号不支持灌溉预报功能，请登录后使用',
  decision: '游客账号智能决策功能仅作展示，请登录后使用',
  distribution: '游客账号水量调配功能仅作展示，请登录后使用',
  gisView: '游客账号水资源智能可视化功能仅作展示，请登录后使用',
}

export default request
