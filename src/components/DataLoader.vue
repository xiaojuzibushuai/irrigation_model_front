<template>
  <div class="relative">
    <div v-if="loading" class="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
    </div>
    
    <div v-if="error" class="p-4 bg-red-50 border border-red-200 rounded-md">
      <p class="text-sm text-red-600">{{ error }}</p>
      <button 
        @click="$emit('retry')"
        class="mt-2 text-sm text-blue-600 hover:text-blue-800"
      >
        重试
      </button>
    </div>

    <div v-else-if="!loading">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  loading: Boolean,
  error: String
})

defineEmits(['retry'])
</script> 