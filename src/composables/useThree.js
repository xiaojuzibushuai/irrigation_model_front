import { ref } from 'vue'

export function useThree() {
  const is3DEnabled = ref(true)
  const threeContainer = ref(null)
  const threeCanvas = ref(null)

  return {
    is3DEnabled,
    threeContainer,
    threeCanvas
  }
} 