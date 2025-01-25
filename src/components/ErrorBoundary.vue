<template>
  <div v-if="error" class="p-4 bg-red-50 border border-red-200 rounded-md">
    <h3 class="text-lg font-medium text-red-800">{{ error.message }}</h3>
    <p class="mt-2 text-sm text-red-600">{{ error.detail }}</p>
    <button 
      @click="handleRetry" 
      class="mt-4 px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200"
    >
      重试
    </button>
  </div>
  <slot v-else></slot>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const error = ref(null)
const emit = defineEmits(['retry'])

const handleError = (err) => {
  error.value = {
    message: err.message || '操作失败',
    detail: err.detail || '请稍后重试'
  }
  ElMessage.error(error.value.message)
}

const handleRetry = () => {
  error.value = null
  emit('retry')
}

defineExpose({
  handleError
})
</script> 