<template>
  <div class="animate-pulse" :class="{ 'dark:bg-gray-800': isDark }">
    <div v-if="type === 'card'" class="space-y-4">
      <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
      <div class="space-y-3">
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
      </div>
    </div>

    <div v-else-if="type === 'table'" class="space-y-4">
      <div class="h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
      <div class="space-y-2">
        <div v-for="i in rows" :key="i" class="h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
      </div>
    </div>

    <div v-else-if="type === 'chart'" class="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'card',
    validator: (value) => ['card', 'table', 'chart'].includes(value)
  },
  rows: {
    type: Number,
    default: 5
  }
})

const isDark = computed(() => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
})
</script> 