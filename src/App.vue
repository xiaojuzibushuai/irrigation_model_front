<script setup>
import { ref, provide } from 'vue'
import { ElMessage } from 'element-plus'

const isLoading = ref(false)
provide('setLoading', (loading) => {
  isLoading.value = loading
})

// 添加全局错误处理
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason)
  ElMessage.error('操作失败，请重试')
})
</script>

<template>
  <router-view v-slot="{ Component }">
    <keep-alive>
      <component :is="Component" :key="$route.fullPath" />
    </keep-alive>
  </router-view>
</template>

<style>
html, body {
  height: 100%;
  margin: 0;
  padding: 0;
}

#app {
  height: 100%;
}
</style>
