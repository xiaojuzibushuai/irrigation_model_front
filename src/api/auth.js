import request from '@/utils/request'
import { useUserStore } from '@/stores/user'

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
  // 先调用后端登出接口
  return request({
    url: '/auth/logout',
    method: 'post'
  }).finally(() => {
    // 统一通过Pinia清除本地用户信息
    const userStore = useUserStore()
    userStore.clearUserInfo()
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

// 发送验证码 TODO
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
  const userStore = useUserStore()
  if (userStore.userRole === 'guest') {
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
