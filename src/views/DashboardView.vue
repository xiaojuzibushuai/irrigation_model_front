<template>
  <div v-if="!userInfo && hasAuthRoute" class="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
    <div class="flex">
      <div class="flex-shrink-0">
        <exclamation-icon class="h-5 w-5 text-yellow-400" />
      </div>
      <div class="ml-3">
        <p class="text-sm text-yellow-700">
          您当前未登录，部分功能可能受限。
          <router-link 
            :to="{ path: '/login', query: { redirect: lastAuthRoute } }"
            class="font-medium underline text-yellow-700 hover:text-yellow-600"
          >
            点击登录
          </router-link>
        </p>
      </div>
    </div>
  </div>

  <div class="space-y-8">
    <!-- 欢迎信息 -->
    <div class="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-lg p-8 text-white">
      <h1 class="text-3xl font-bold mb-2">欢迎回来，{{ userName || '用户' }}</h1>
      <p class="text-blue-100">智能灌溉管理系统为您提供实时数据分析和决策支持</p>
    </div>

    <!-- 关键指标卡片 -->
    <div class="grid grid-cols-2 gap-8">
      <!-- 当前日期 -->
      <div class="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
        <div class="flex items-center space-x-6">
          <div class="p-4 bg-blue-100 rounded-xl">
            <calendar-icon class="h-12 w-12 text-blue-600" />
          </div>
          <div>
            <h3 class="text-lg font-medium bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
              当前日期
            </h3>
            <p class="text-2xl font-bold text-gray-900">{{ currentDate }}</p>
          </div>
        </div>
      </div>
      
      <!-- 灌溉区域 -->
      <div class="bg-gradient-to-br from-white to-emerald-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
        <div class="flex items-center space-x-6">
          <div class="p-4 bg-emerald-100 rounded-xl">
            <map-icon class="h-12 w-12 text-emerald-600" />
          </div>
          <div>
            <h3 class="text-lg font-medium bg-gradient-to-r from-emerald-600 to-emerald-800 bg-clip-text text-transparent mb-2">
              灌溉区域
            </h3>
            <p class="text-2xl font-bold text-gray-900">{{ irrigationArea }}</p>
          </div>
        </div>
      </div>

      <!-- 总来水量 -->
      <div class="bg-gradient-to-br from-white to-cyan-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer"
        @click="$router.push('/water-inflow')">
        <div class="flex items-center space-x-6">
          <div class="p-4 bg-cyan-100 rounded-xl">
            <cloud-icon class="h-12 w-12 text-cyan-600" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-medium bg-gradient-to-r from-cyan-600 to-cyan-800 bg-clip-text text-transparent mb-2">
              总来水量
            </h3>
            <div class="flex items-baseline justify-between">
              <p class="text-2xl font-bold text-gray-900">{{ totalWaterInflow }} m³</p>
              <div class="flex items-center" :class="waterInflowTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                <arrow-sm-up-icon v-if="waterInflowTrend > 0" class="h-5 w-5" />
                <arrow-sm-down-icon v-else class="h-5 w-5" />
                <span class="text-sm font-semibold ml-1">{{ Math.abs(waterInflowTrend) }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 总需水量 -->
      <div class="bg-gradient-to-br from-white to-indigo-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer"
        @click="$router.push('/water-demand')">
        <div class="flex items-center space-x-6">
          <div class="p-4 bg-indigo-100 rounded-xl">
            <chart-bar-icon class="h-12 w-12 text-indigo-600" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-medium bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent mb-2">
              总需水量
            </h3>
            <div class="flex items-baseline justify-between">
              <p class="text-2xl font-bold text-gray-900">{{ totalWaterDemand }} m³</p>
              <div class="flex items-center" :class="waterDemandTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                <arrow-sm-up-icon v-if="waterDemandTrend > 0" class="h-5 w-5" />
                <arrow-sm-down-icon v-else class="h-5 w-5" />
                <span class="text-sm font-semibold ml-1">{{ Math.abs(waterDemandTrend) }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 总灌溉量 -->
      <div class="bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer"
        @click="$router.push('/irrigation')">
        <div class="flex items-center space-x-6">
          <div class="p-4 bg-purple-100 rounded-xl">
            <beaker-icon class="h-12 w-12 text-purple-600" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-medium bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent mb-2">
              总灌溉量
            </h3>
            <div class="flex items-baseline justify-between">
              <p class="text-2xl font-bold text-gray-900">{{ totalIrrigation }} m³</p>
              <div class="flex items-center" :class="irrigationTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                <arrow-sm-up-icon v-if="irrigationTrend > 0" class="h-5 w-5" />
                <arrow-sm-down-icon v-else class="h-5 w-5" />
                <span class="text-sm font-semibold ml-1">{{ Math.abs(irrigationTrend) }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 灌溉建议 -->
      <div class="bg-gradient-to-br from-white to-amber-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer"
        @click="$router.push('/irrigation-decision')">
        <div class="flex items-center space-x-6">
          <div class="p-4 bg-amber-100 rounded-xl">
            <light-bulb-icon class="h-12 w-12 text-amber-600" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-medium bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent mb-2">
              灌溉建议
            </h3>
            <p class="text-xl font-bold text-gray-900">{{ decision }}</p>
            <p class="mt-2 text-base text-gray-600">建议灌溉量：{{ irrigation_water }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 图表区域 -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
      <!-- 来水量预测图表 -->
      <div class="bg-white rounded-2xl shadow-lg p-6" style="min-height: 480px;">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center">
            <cloud-icon class="h-8 w-8 text-blue-600 mr-3" />
            <h3 class="text-xl font-semibold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              来水量预测
            </h3>
          </div>
          <router-link 
            to="/water-inflow" 
            class="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-300"
          >
            更多详情
            <arrow-right-icon class="ml-2 h-4 w-4" />
          </router-link>
        </div>
        <div class="w-full" style="height: 420px;">
          <chart-container
            :data="waterInflowChartData"
            :options="waterInflowChartOptions"
            :loading="isLoading"
          />
        </div>
      </div>

      <!-- 灌溉量预测图表 -->
      <div class="bg-white rounded-2xl shadow-lg p-6" style="min-height: 480px;">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center">
            <beaker-icon class="h-8 w-8 text-purple-600 mr-3" />
            <h3 class="text-xl font-semibold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
              灌溉量预测
            </h3>
          </div>
          <router-link 
            to="/irrigation" 
            class="inline-flex items-center px-4 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors duration-300"
          >
            更多详情
            <arrow-right-icon class="ml-2 h-4 w-4" />
          </router-link>
        </div>
        <div class="w-full" style="height: 420px;">
          <chart-container
            :data="irrigationChartData"
            :options="irrigationChartOptions"
            :loading="isLoading"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { 
  CalendarIcon,
  MapIcon,
  ChartBarIcon,
  BeakerIcon,
  CloudIcon,
  LightBulbIcon,
  ArrowSmUpIcon,
  ArrowSmDownIcon,
  ArrowRightIcon,
  ExclamationIcon
} from '@heroicons/vue/solid'
import ChartContainer from '@/components/ChartContainer.vue'

const route = useRoute()

// 用户状态检查
const userInfo = computed(() => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
})

// 路由认证状态
const lastAuthRoute = ref('')
const hasAuthRoute = ref(false)

// 监听路由变化
watch(route, (to) => {
  if (to.meta.requiresAuth) {
    lastAuthRoute.value = to.fullPath
    hasAuthRoute.value = true
  }
}, { immediate: true })

// 状态
const isLoading = ref(false)
const irrigationArea = ref('示范区A')
const totalWaterDemand = ref(245.8)
const waterDemandTrend = ref(12.5)
const totalIrrigation = ref(198.6)
const irrigationTrend = ref(-8.3)

// 添加新的状态
const totalWaterInflow = ref(320.5)
const waterInflowTrend = ref(5.2)
const irrigationAdvice = ref('根据当前土壤墒情和作物生长状况，建议在未来3天内进行灌溉，建议灌溉量为200m³。')

// 修改当前日期计算属性，使其实时更新
const currentDate = computed(() => {
  const date = new Date()
  return date.toLocaleDateString('zh-CN', { 
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
})

// 获取用户名
const userName = computed(() => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user).username : ''
})

// 获取动态日期数组
const getNext7Days = () => {
  const dates = []
  const today = new Date()
  for (let i = 0; i < 7; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    dates.push(date.toLocaleDateString('zh-CN', { 
      year: 'numeric',
      month: 'numeric',
      day: 'numeric'
    }).replace(/\//g, '-'))
  }
  return dates
}

// 生成默认数据的方法
const generateDefaultData = () => {
  return {
    waterInflow: Array(7).fill(0).map(() => Math.floor(Math.random() * 100) + 300),
    irrigation: Array(7).fill(0).map(() => Math.floor(Math.random() * 50) + 180)
  }
}

// 数据状态
const chartData = ref(generateDefaultData())

// 来水量预测图表数据
const waterInflowChartData = computed(() => ({
  labels: getNext7Days(),
  datasets: [{
    label: '来水量',
    data: chartData.value.waterInflow,
    borderColor: 'rgb(59, 130, 246)',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    fill: true,
    tension: 0.4
  }]
}))

// 来水量预测图表配置
const waterInflowChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: 'rgba(17, 24, 39, 0.95)',
      titleFont: { size: 16, weight: 'bold' },
      bodyFont: { size: 14 },
      padding: 12,
      displayColors: false,
      callbacks: {
        label: function(context) {
          return `来水量: ${context.raw}m³/d`
        }
      }
    },
    datalabels: {
      color: '#4B5563',
      anchor: 'end',
      align: 'top',
      offset: 8,
      font: { size: 14, weight: '600' },
      formatter: (value) => `${value}m³`
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        drawBorder: false,
        color: 'rgba(0, 0, 0, 0.05)'
      },
      ticks: {
        font: { size: 14 },
        padding: 10,
        callback: (value) => `${value}m³`
      },
      title: {
        display: true,
        text: '来水量 (m³)',
        font: { size: 16, weight: 'bold' },
        padding: { top: 20, bottom: 10 }
      }
    },
    x: {
      grid: { display: false },
      ticks: {
        font: { size: 14 },
        padding: 10,
        maxRotation: 0,
        minRotation: 0,
        autoSkip: false
      },
      title: {
        display: true,
        text: '日期',
        font: { size: 16, weight: 'bold' },
        padding: { top: 20, bottom: 10 }
      }
    }
  }
}

// 灌溉量预测图表数据
const irrigationChartData = computed(() => ({
  labels: getNext7Days(),
  datasets: [{
    type: 'bar',
    label: '灌溉量',
    data: chartData.value.irrigation,
    backgroundColor: 'rgba(147, 51, 234, 0.7)',
    borderRadius: 6,
    barPercentage: 0.6
  }]
}))

// 灌溉量预测图表配置
const irrigationChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: 'rgba(17, 24, 39, 0.95)',
      titleFont: { size: 16, weight: 'bold' },
      bodyFont: { size: 14 },
      padding: 12,
      displayColors: false,
      callbacks: {
        label: function(context) {
          return `需水量: ${context.raw}m³/d`
        }
      }
    },
    datalabels: {
      color: '#4B5563',
      anchor: 'end',
      align: 'top',
      offset: 8,
      font: { size: 14, weight: '600' },
      formatter: (value) => `${value}m³`
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        drawBorder: false,
        color: 'rgba(0, 0, 0, 0.05)'
      },
      ticks: {
        font: { size: 14 },
        padding: 10,
        callback: (value) => `${value}m³`
      },
      title: {
        display: true,
        text: '灌溉量 (m³)',
        font: { size: 16, weight: 'bold' },
        padding: { top: 20, bottom: 10 }
      }
    },
    x: {
      grid: { display: false },
      ticks: {
        font: { size: 14 },
        padding: 10,
        maxRotation: 0,
        minRotation: 0,
        autoSkip: false
      },
      title: {
        display: true,
        text: '日期',
        font: { size: 16, weight: 'bold' },
        padding: { top: 20, bottom: 10 }
      }
    }
  }
}

// 修改灌溉建议数据
const decision = ref('建议不灌溉')
const irrigation_water = ref('0mm/d')

// 预留实时数据获取接口
const fetchRealTimeData = async () => {
  try {
    // const response = await getRealTimeData()
    // if (response.code === 200) {
    //   chartData.value = response.data
    // }
    
    // 暂时使用模拟数据
    chartData.value = generateDefaultData()
  } catch (error) {
    console.error('Failed to fetch real-time data:', error)
    // 如果接口失败，使用默认数据
    chartData.value = generateDefaultData()
  }
}

// 定时更新数据
let updateTimer = null

onMounted(async () => {
  // 初始化数据
  await fetchRealTimeData()
  
  // 每隔一定时间更新数据（比如每小时）
  updateTimer = setInterval(async () => {
    await fetchRealTimeData()
  }, 60 * 60 * 1000) // 1小时
})

onBeforeUnmount(() => {
  // 清理定时器
  if (updateTimer) {
    clearInterval(updateTimer)
  }
})
</script>

<style scoped>
/* 添加渐变文字效果 */
.gradient-text {
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

/* 添加卡片点击效果 */
.cursor-pointer {
  transition: all 0.2s ease-in-out;
}

.cursor-pointer:active {
  transform: scale(0.98);
}

/* 优化图表容器样式 */
:deep(.chart-container) {
  canvas {
    border-radius: 12px;
    max-width: 100%;
    max-height: 100%;
    width: 100% !important;
    height: 100% !important;
  }
}

/* 添加卡片悬停效果 */
.card-hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-hover:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
</style> 