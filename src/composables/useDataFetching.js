import { ref } from 'vue'
import { ElMessage } from 'element-plus'

export function useDataFetching() {
  const isLoading = ref(false)
  const error = ref(null)
  const data = ref(null)

  const fetchData = async (fetchFn, options = {}) => {
    const { 
      transform = (data) => data,
      onSuccess,
      onError 
    } = options

    try {
      isLoading.value = true
      error.value = null
      
      const response = await fetchFn()
      data.value = transform(response.data)
      
      if (onSuccess) {
        onSuccess(data.value)
      }
      
      return data.value
    } catch (err) {
      error.value = err.message || '操作失败'
      ElMessage.error(error.value)
      
      if (onError) {
        onError(err)
      }
      
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    isLoading,
    error,
    data,
    fetchData
  }
} 