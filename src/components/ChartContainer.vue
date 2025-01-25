<template>
  <div class="relative w-full h-full">
    <!-- 加载状态 -->
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
    
    <!-- 错误提示 -->
    <div v-if="error" class="p-4 bg-red-50 border border-red-200 rounded-md">
      <p class="text-sm text-red-600">{{ error }}</p>
      <button 
        @click="retryLoad"
        class="mt-2 text-sm text-blue-600 hover:text-blue-800"
      >
        重试
      </button>
    </div>

    <!-- 图表容器 -->
    <canvas ref="chartRef"></canvas>

    <!-- 无数据提示 -->
    <div 
      v-if="!loading && !error && (!data || data.length === 0)"
      class="absolute inset-0 flex items-center justify-center"
    >
      <div class="text-center">
        <inbox-icon class="mx-auto h-12 w-12 text-gray-400" />
        <h3 class="mt-2 text-sm font-medium text-gray-900">暂无数据</h3>
        <p class="mt-1 text-sm text-gray-500">请尝试修改查询条件</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import Chart from 'chart.js/auto'

const props = defineProps({
  type: {
    type: String,
    default: 'line'
  },
  data: {
    type: Object,
    required: true
  },
  options: {
    type: Object,
    default: () => ({})
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const chartRef = ref(null)
const error = ref(null)
let chart = null

const createChart = () => {
  if (!chartRef.value) return

  const ctx = chartRef.value.getContext('2d')
  if (chart) {
    chart.destroy()
  }

  chart = new Chart(ctx, {
    type: props.type,
    data: props.data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      ...props.options
    }
  })
  error.value = null
}

const retryLoad = () => {
  error.value = null
  createChart()
}

watch(() => props.data, () => {
  nextTick(() => {
    createChart()
  })
}, { deep: true })

watch(() => props.options, () => {
  nextTick(() => {
    createChart()
  })
}, { deep: true })

onMounted(() => {
  createChart()
})

onBeforeUnmount(() => {
  if (chart) {
    chart.destroy()
    chart = null
  }
})
</script>

<style scoped>
.chart-container {
  position: relative;
  width: 100%;
  height: 100%;
}

canvas {
  width: 100% !important;
  height: 100% !important;
  border-radius: 8px;
}

.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}
</style> 