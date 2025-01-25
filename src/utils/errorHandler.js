export const errorHandler = (error) => {
  if (error.response) {
    switch (error.response.status) {
      case 401:
        // 处理未授权
        router.push('/login')
        break
      case 403:
        // 处理权限不足
        break
      case 404:
        // 处理资源不存在
        break
      case 500:
        // 处理服务器错误
        break
      default:
        // 处理其他错误
    }
  }
  return Promise.reject(error)
} 