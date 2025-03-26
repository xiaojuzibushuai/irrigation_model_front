<template>
  <span class="animated-number">{{ displayValue }}</span>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  value: {
    type: [Number, String],
    required: true
  }
})

const displayValue = ref(props.value)

watch(() => props.value, (newVal, oldVal) => {
  const start = parseFloat(oldVal) || 0
  const end = parseFloat(newVal)
  const duration = 1000
  const startTime = performance.now()
  
  function update() {
    const currentTime = performance.now()
    const progress = Math.min((currentTime - startTime) / duration, 1)
    
    // 使用缓动函数使动画更自然
    const easeProgress = 1 - Math.pow(1 - progress, 3)
    const current = start + (end - start) * easeProgress
    
    displayValue.value = Number.isInteger(end) ? 
      Math.round(current) : 
      current.toFixed(1)
    
    if (progress < 1) {
      requestAnimationFrame(update)
    }
  }
  
  requestAnimationFrame(update)
})
</script> 