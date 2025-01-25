import { inject } from 'vue'

export function useLoading() {
  const setLoading = inject('setLoading', () => {
    console.warn('setLoading is not provided')
  })

  const withLoading = async (promise) => {
    try {
      setLoading(true)
      return await promise
    } finally {
      setLoading(false)
    }
  }

  return {
    setLoading,
    withLoading
  }
} 