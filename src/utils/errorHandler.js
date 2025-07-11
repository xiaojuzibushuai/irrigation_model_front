import { ElMessage } from 'element-plus'
import router from '@/router' // 确保已正确引入

export const errorHandler = (error) => {
  if (error.response) {
    if (error.response.data && error.response.data.msg) {
      ElMessage.error(error.response.data.msg)
    } else {
      switch (error.response.status) {
        case 401:
          // 清除本地token和用户信息
          localStorage.removeItem('access_token')
          localStorage.removeItem('userRole')
          ElMessage.error('未登录或登录已过期，请重新登录')
          router.push('/login')
          break
        case 403:
          ElMessage.error('没有权限访问该资源')
          break
        case 404:
          ElMessage.error('请求的资源不存在')
          break
        case 500:
          ElMessage.error('服务器内部错误，请稍后重试')
          break
        default:
          ElMessage.error('请求发生错误，请稍后重试')
      }
    }
  } else if (error.request) {
    ElMessage.error('无法连接服务器，请检查网络')
  } else {
    ElMessage.error('请求出错，请稍后重试')
  }
  return Promise.reject(error)
} 