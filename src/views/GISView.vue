<template>
  <div class="h-full flex flex-col">
    <!-- 顶部工具栏 -->
    <div class="bg-white border-b border-gray-200 px-4 py-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-4">
          <h2 class="text-lg font-medium text-gray-900">地理信息系统</h2>
          <div class="flex items-center space-x-2">
            <button
              v-for="view in viewOptions"
              :key="view.id"
              @click="currentView = view.id"
              :class="[
                'px-3 py-1.5 text-sm font-medium rounded-md',
                currentView === view.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              ]"
            >
              {{ view.name }}
            </button>
          </div>
        </div>
        <div class="flex items-center space-x-2">
          <button
            class="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <refresh-icon class="h-4 w-4 mr-1.5" />
            刷新数据
          </button>
          <button
            class="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <download-icon class="h-4 w-4 mr-1.5" />
            导出数据
          </button>
        </div>
      </div>
    </div>

    <!-- 地图容器 -->
    <div class="flex-1 relative">
      <a-map-container />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RefreshIcon, DownloadIcon } from '@heroicons/vue/outline'
import AMapContainer from '@/components/AMapContainer.vue'

const currentView = ref('satellite')
const viewOptions = [
  { id: 'satellite', name: '卫星影像' },
  { id: 'terrain', name: '地形图' },
  { id: 'road', name: '路网图' }
]
</script> 