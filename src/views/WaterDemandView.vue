<template>
  <div class="container mx-auto px-4 py-8">
    <!-- 面包屑导航 -->
    <breadcrumb-nav :items="breadcrumbs" class="mb-6" />

    <div class="space-y-8">
      <!-- 页面标题 -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <chart-bar-icon class="h-8 w-8 text-indigo-600 mr-3" />
            <h1 class="text-2xl font-bold text-gray-900">需水量预报</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button
              @click="startForecast"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors duration-300"
              :disabled="isLoading"
            >
              <refresh-icon v-if="isLoading" class="animate-spin h-4 w-4 mr-2" />
              <chart-bar-icon v-else class="h-4 w-4 mr-2" />
              {{ isLoading ? '预测中...' : '开始预测' }}
            </button>
            <button
              @click="toggleParamsConfig"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors duration-300"
            >
              <cog-icon class="h-4 w-4 mr-2" />
              {{ showParamsConfig ? '收起参数' : '参数设置' }}
            </button>
            <button
              @click="downloadReport"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors duration-300"
            >
              <document-download-icon class="h-4 w-4 mr-2" />
              导出报告
            </button>
          </div>
        </div>
      </div>

      <!-- 参数配置面板 -->
      <div v-show="showParamsConfig" class="bg-gradient-to-br from-white to-indigo-50 rounded-xl shadow-lg p-6 transition-all duration-300">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-medium bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent">预测参数配置</h2>
          <div class="flex items-center space-x-4">
            <button
              @click="resetParams"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-rose-600 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors duration-300"
            >
              <refresh-icon class="h-4 w-4 mr-2" />
              重置参数
            </button>
            <button
              @click="saveParams"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors duration-300"
            >
              <save-icon class="h-4 w-4 mr-2" />
              保存参数
            </button>
          </div>
        </div>

        <!-- 参数配置内容 -->
        <div class="space-y-6">
          <!-- 城市设置 -->
          <div>
            <h3 class="text-lg font-medium bg-gradient-to-r from-cyan-600 to-cyan-800 bg-clip-text text-transparent mb-3">
              城市设置
            </h3>
            <div class="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6">
              <div class="grid grid-cols-3 gap-4">
                <!-- 城市天气代码 -->
                <div class="relative group">
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    城市天气代码
                    <span class="ml-1 text-gray-400 text-xs">({{ paramDescriptions.city_weather_code }})</span>
                  </label>
                  <input
                    type="text"
                    v-model="tempParams.city_weather_code"
                    class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-300"
                  >
                </div>
                <!-- 纬度 -->
                <div class="relative group">
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    纬度
                    <span class="ml-1 text-gray-400 text-xs">({{ paramDescriptions.lat }})</span>
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    v-model="tempParams.lat"
                    class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-300"
                  >
                </div>
                <!-- 种植面积 -->
                <div class="relative group">
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    种植面积
                    <span class="ml-1 text-gray-400 text-xs">({{ paramDescriptions.area }})</span>
                  </label>
                  <input
                    type="number"
                    step="1"
                    v-model="tempParams.area"
                    class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-300"
                  >
                </div>
              </div>
            </div>
          </div>

          <!-- 模型参数 -->
          <div>
            <h3 class="text-lg font-medium bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent mb-3">
              模型参数
            </h3>
            <div class="bg-gradient-to-br from-white to-indigo-50 rounded-xl p-6">
              <div class="grid grid-cols-2 gap-4">
                <!-- C参数 -->
                <div class="relative group">
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    C
                    <span class="ml-1 text-gray-400 text-xs">({{ paramDescriptions.C }})</span>
                  </label>
                  <input
                    type="number"
                    step="0.00001"
                    v-model="tempParams.C"
                    class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-300"
                  >
                </div>

                <!-- E参数 -->
                <div class="relative group">
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    E
                    <span class="ml-1 text-gray-400 text-xs">({{ paramDescriptions.E }})</span>
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    v-model="tempParams.E"
                    class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-300"
                  >
                </div>
              </div>
            </div>
          </div>

          <!-- Kc参数 -->
          <div>
            <div class="flex justify-between items-center mb-3">
              <h3 class="text-lg font-medium bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Kc参数设置
                <span class="ml-2 text-sm text-gray-500">(1-15天)</span>
              </h3>
              <button
                @click="addKcValue"
                class="text-purple-600 hover:text-purple-700"
                :disabled="tempParams.Kc.length >= 15"
              >
                <plus-icon class="h-5 w-5" />
                <span class="ml-1">添加参数</span>
              </button>
            </div>
            <div class="bg-gradient-to-br from-white to-purple-50 rounded-xl p-6">
              <div class="grid grid-cols-5 gap-4">
                <div v-for="(value, index) in tempParams.Kc" :key="index" class="relative group">
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    第{{ index + 1 }}天
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    v-model="tempParams.Kc[index]"
                    class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-300"
                  >
                  <button
                    v-if="tempParams.Kc.length > 1"
                    @click="removeKcValue(index)"
                    class="absolute -right-2 -top-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <x-circle-icon class="h-5 w-5 text-red-500 hover:text-red-700" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 数据概览卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- 今日需水量 -->
        <div class="bg-gradient-to-br from-white to-indigo-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
          <div class="flex items-center space-x-6">
            <div class="p-4 bg-indigo-100 rounded-xl">
              <chart-bar-icon class="h-12 w-12 text-indigo-600" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-medium bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent mb-2">
                今日需水量
              </h3>
              <div class="flex items-baseline justify-between">
                <p class="text-2xl font-bold text-gray-900">{{ todayDemand }} m³</p>
                <div class="flex items-center" :class="demandTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                  <arrow-sm-up-icon v-if="demandTrend > 0" class="h-5 w-5" />
                  <arrow-sm-down-icon v-else class="h-5 w-5" />
                  <span class="text-sm font-semibold ml-1">{{ Math.abs(demandTrend) }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 预计明日需水量 -->
        <div class="bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
          <div class="flex items-center space-x-6">
            <div class="p-4 bg-purple-100 rounded-xl">
              <chart-pie-icon class="h-12 w-12 text-purple-600" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-medium bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent mb-2">
                预计明日需水量
              </h3>
              <div class="flex items-baseline justify-between">
                <p class="text-2xl font-bold text-gray-900">{{ tomorrowDemand }} m³</p>
                <div class="flex items-center" :class="tomorrowTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                  <arrow-sm-up-icon v-if="tomorrowTrend > 0" class="h-5 w-5" />
                  <arrow-sm-down-icon v-else class="h-5 w-5" />
                  <span class="text-sm font-semibold ml-1">{{ Math.abs(tomorrowTrend) }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 7日平均需水量 -->
        <div class="bg-gradient-to-br from-white to-violet-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
          <div class="flex items-center space-x-6">
            <div class="p-4 bg-violet-100 rounded-xl">
              <beaker-icon class="h-12 w-12 text-violet-600" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-medium bg-gradient-to-r from-violet-600 to-violet-800 bg-clip-text text-transparent mb-2">
                7日平均需水量
              </h3>
              <div class="flex items-baseline justify-between">
                <p class="text-2xl font-bold text-gray-900">{{ averageDemand }} m³</p>
                <div class="flex items-center" :class="averageTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                  <arrow-sm-up-icon v-if="averageTrend > 0" class="h-5 w-5" />
                  <arrow-sm-down-icon v-else class="h-5 w-5" />
                  <span class="text-sm font-semibold ml-1">{{ Math.abs(averageTrend) }}%</span>
                </div>
              </div>
              <p class="mt-1 text-sm text-gray-500">过去7天平均值</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 需水量预测图表 -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center">
            <chart-bar-icon class="h-8 w-8 text-indigo-600 mr-3" />
            <h2 class="text-xl font-semibold bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent">
              未来预测趋势
            </h2>
          </div>
        </div>
        <div class="h-[500px]">
          <chart-container
            :data="chartData"
            :options="chartOptions"
            :loading="isLoading"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  ChartBarIcon,
  RefreshIcon,
  DocumentDownloadIcon,
  ArrowSmUpIcon,
  ArrowSmDownIcon,
  ChartPieIcon,
  BeakerIcon,
  CogIcon,
  SaveIcon,
  PlusIcon,
  XCircleIcon
} from '@heroicons/vue/solid'
import ChartContainer from '@/components/ChartContainer.vue'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import { getWaterDemand, checkGuestPermission, GUEST_MESSAGES } from '@/api/auth'
import { ElMessage } from 'element-plus'
// 不引入userStore，权限判断等保持原样

// 面包屑配置
const breadcrumbs = [
  { name: '首页', path: '/' },
  { name: '需水量预报', path: '/water-demand' },

]

// 获取当前日期及未来7天日期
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

// 修改默认预测数据生成方法
const defaultForecastData = getNext7Days().map((date) => ({
  city_weather_code: '101010100',
  date: date,
  etc: `${(Math.random() * 1 + 0.8).toFixed(6)}mm/d`
}))

// 修改默认参数
const defaultModelParams = {
  C: 0.00125,          // 模型经验参数 C
  E: 0.7,              // 模型经验参数 E
  Kc: [0.82, 0.87, 0.76], // 作物生育期内 kc 参数
  city_weather_code: '101010100', // 城市天气代码
  lat: '35.0',         // 地区纬度
  area: 10000         // 种植面积(m²)
}

// 修改参数说明
const paramDescriptions = {
  'C': '模型经验参数 C',
  'E': '模型经验参数 E',
  'Kc': '作物生育期内 kc 参数（1-15天）',
  'city_weather_code': '城市天气代码（中国天气网编码）',
  'lat': '地区纬度（-90至90）',
  'area': '种植面积(m²)'
}

// 参数验证规则
const validateParams = (params) => {
  // 验证必填参数
  if (!params.Kc || !Array.isArray(params.Kc) || params.Kc.length === 0) {
    throw new Error('请设置 Kc 参数（作物生育期内 kc 参数）')
  }
  if (params.Kc.length > 15) {
    throw new Error('Kc 参数天数不能超过15天')
  }
  if (!params.city_weather_code) {
    throw new Error('请设置城市天气代码')
  }
  if (!params.lat) {
    throw new Error('请设置地区纬度')
  }

  // 验证参数范围
  const lat = parseFloat(params.lat)
  if (isNaN(lat) || lat < -90 || lat > 90) {
    throw new Error('纬度必须在 -90 到 90 之间')
  }

  // 验证 Kc 数组的值
  for (const kc of params.Kc) {
    if (isNaN(parseFloat(kc))) {
      throw new Error('Kc 参数必须是数字')
    }
  }

  // 验证种植面积
  const area = parseFloat(params.area)
  if (isNaN(area) || area <= 0) {
    throw new Error('种植面积必须大于0')
  }

  return true
}

// 状态
const isLoading = ref(false)
const forecastData = ref(defaultForecastData)
const showParamsConfig = ref(false)
const tempParams = ref({ ...defaultModelParams })
const modelParams = ref({ ...defaultModelParams })

// 修改计算属性，添加面积计算
const calculateWaterDemand = (etc) => {
  const value = parseFloat(etc.replace('mm/d', ''))
  return (value * 0.001 * modelParams.value.area).toFixed(1) // 单位作物需水量 * 种植面积
}

// 修改今日需水量计算
const todayDemand = computed(() => {
  if (forecastData.value.length > 0) {
    return calculateWaterDemand(forecastData.value[0].etc)
  }
  return 0
})

// 修改需水量趋势计算
const demandTrend = computed(() => {
  if (forecastData.value.length > 1) {
    const today = calculateWaterDemand(forecastData.value[0].etc)
    const yesterday = calculateWaterDemand(forecastData.value[1].etc)
    return ((today - yesterday) / yesterday * 100).toFixed(1)
  }
  return 0
})

// 修改明日需水量计算
const tomorrowDemand = computed(() => {
  if (forecastData.value.length > 1) {
    return calculateWaterDemand(forecastData.value[1].etc)
  }
  return 0
})

// 修改明日趋势计算
const tomorrowTrend = computed(() => {
  if (forecastData.value.length > 1) {
    const tomorrow = calculateWaterDemand(forecastData.value[1].etc)
    const today = calculateWaterDemand(forecastData.value[0].etc)
    return ((tomorrow - today) / today * 100).toFixed(1)
  }
  return 0
})

// 修改平均需水量计算
const averageDemand = computed(() => {
  if (forecastData.value.length > 0) {
    const sum = forecastData.value
      .slice(0, 7)
      .reduce((acc, curr) => acc + parseFloat(calculateWaterDemand(curr.etc)), 0)
    return (sum / Math.min(forecastData.value.length, 7)).toFixed(1)
  }
  return 0
})

// 修改平均趋势计算
const averageTrend = computed(() => {
  if (forecastData.value.length >= 14) {
    const currentAvg = forecastData.value.slice(0, 7)
      .reduce((acc, curr) => acc + parseFloat(calculateWaterDemand(curr.etc)), 0) / 7
    const prevAvg = forecastData.value.slice(7, 14)
      .reduce((acc, curr) => acc + parseFloat(calculateWaterDemand(curr.etc)), 0) / 7
    return ((currentAvg - prevAvg) / prevAvg * 100).toFixed(1)
  }
  return 0
})

// 修改图表数据计算
const chartData = computed(() => ({
  labels: forecastData.value.map(item => item.date),
  datasets: [{
    label: '需水量',
    data: forecastData.value.map(item => parseFloat(calculateWaterDemand(item.etc))),
    borderColor: 'rgb(147, 51, 234)',
    backgroundColor: 'rgba(147, 51, 234, 0.1)',
    fill: true,
    tension: 0.4
  }]
}))

// 图表配置
const chartOptions = {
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
        text: '需水量 (m³)',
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

// 方法
const toggleParamsConfig = () => {
  showParamsConfig.value = !showParamsConfig.value
  // 收起时重置参数
  if (!showParamsConfig.value) {
    resetParams()
  }
}

const saveParams = () => {
  try {
    // 验证参数
    validateParams(tempParams.value)

    // 更新参数
    modelParams.value = { ...tempParams.value }
    showParamsConfig.value = false
    ElMessage.success('参数保存成功')
  } catch (error) {
    ElMessage.warning(error.message)
  }
}

const resetParams = () => {
  tempParams.value = { ...defaultModelParams }
  ElMessage.success('参数已重置')
}

const startForecast = async () => {
  // 不引入userStore，权限判断等保持原样
  // 检查权限
  if (!checkGuestPermission()) {
    ElMessage({
      type: 'warning',
      message: GUEST_MESSAGES.waterDemand,
      duration: 3000
    })
    return
  }

  try {
    // 验证参数
    validateParams(modelParams.value)

    // 开始预测
    await forecast()
    return true
  } catch (error) {
    ElMessage.warning(error.message)
    showParamsConfig.value = true
    return false
  }
}

const forecast = async () => {
  isLoading.value = true
  try {
    const response = await getWaterDemand(modelParams.value)

    if (response.code === 200) {
      // 更新图表数据
      forecastData.value = response.data

      // 更新今日需水量
      if (forecastData.value.length > 0) {
        const today = forecastData.value[0]
        todayDemand.value = calculateWaterDemand(today.etc)

        // 计算趋势（如果有历史数据）
        if (forecastData.value.length > 1) {
          const yesterday = forecastData.value[1]
          const yesterdayValue = calculateWaterDemand(yesterday.etc)
          demandTrend.value = ((todayDemand.value - yesterdayValue) / yesterdayValue * 100).toFixed(1)
        }
      }
      ElMessage.success('预测完成')
    } else {
      throw new Error(response.msg || '预测失败')
    }
  } catch (error) {
    console.error('Forecast error:', error)
    ElMessage.error('预测失败：' + error.message)
  } finally {
    isLoading.value = false
  }
}

const downloadReport = () => {
  if (!forecastData.value.length) {
    ElMessage.warning('暂无数据可导出')
    return
  }

  // 创建CSV内容
  const headers = ['日期', '需水量']
  const rows = forecastData.value.map(item => [
    item.date,
    item.etc
  ])

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n')

  // 创建下载链接
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `需水量预测数据_${new Date().toLocaleDateString()}.csv`
  link.click()
}

const addKcValue = () => {
  if (tempParams.value.Kc.length < 15) {
    // 使用最后一个值作为新值的默认值,如果没有则使用1.0
    const lastValue = tempParams.value.Kc[tempParams.value.Kc.length - 1] || 1.0
    tempParams.value.Kc.push(lastValue)
  } else {
    ElMessage.warning('最多添加15天的Kc参数')
  }
}

const removeKcValue = (index) => {
  if (tempParams.value.Kc.length > 1) {
    tempParams.value.Kc.splice(index, 1)
  } else {
    ElMessage.warning('至少需要保留1个Kc参数')
  }
}

// 初始化
onMounted(() => {
  // 初始化默认数据
  forecastData.value = defaultForecastData
  tempParams.value = { ...defaultModelParams }
})
</script>

<style>
@media print {
  body * {
    visibility: hidden;
  }
  .print-section, .print-section * {
    visibility: visible;
  }
  .print-section {
    position: absolute;
    left: 0;
    top: 0;
  }
}
</style>
