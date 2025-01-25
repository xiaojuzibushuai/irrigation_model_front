<template>
  <nav class="flex" aria-label="Breadcrumb">
    <ol class="flex items-center space-x-4">
      <li>
        <div>
          <router-link to="/" class="text-gray-400 hover:text-gray-500">
            首页
          </router-link>
        </div>
      </li>
      <li v-for="(item, index) in breadcrumbs" :key="index">
        <div class="flex items-center">
          <svg
            class="flex-shrink-0 h-5 w-5 text-gray-300"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
          </svg>
          <router-link
            :to="item.path"
            class="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700"
          >
            {{ item.name }}
          </router-link>
        </div>
      </li>
    </ol>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const breadcrumbs = computed(() => {
  const paths = route.path.split('/').filter(Boolean)
  return paths.map((path, index) => {
    const fullPath = '/' + paths.slice(0, index + 1).join('/')
    return {
      name: path.charAt(0).toUpperCase() + path.slice(1),
      path: fullPath
    }
  })
})
</script> 