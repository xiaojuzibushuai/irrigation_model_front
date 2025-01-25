import { ref, watch } from 'vue'

export function useCache(key, defaultValue = null) {
  const data = ref(JSON.parse(localStorage.getItem(key)) || defaultValue)

  watch(data, (val) => {
    localStorage.setItem(key, JSON.stringify(val))
  }, { deep: true })

  return data
} 