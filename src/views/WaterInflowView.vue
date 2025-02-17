<template>
  <div class="container mx-auto px-4 py-8">
    <!-- 面包屑导航 -->
    <breadcrumb-nav :items="breadcrumbs" class="mb-6" />

    <div class="space-y-8">
      <!-- 页面标题 -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <cloud-icon class="h-8 w-8 text-blue-600 mr-3" />
            <h1 class="text-2xl font-bold text-gray-900">来水预报</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button
              @click="startForecast"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-300"
              :disabled="isLoading"
            >
              <refresh-icon v-if="isLoading" class="animate-spin h-4 w-4 mr-2" />
              <cloud-icon v-else class="h-4 w-4 mr-2" />
              {{ isLoading ? '预报中...' : '开始预报' }}
            </button>
            <button
              @click="toggleParamsConfig"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-cyan-600 bg-cyan-50 rounded-lg hover:bg-cyan-100 transition-colors duration-300"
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
      <div v-show="showParamsConfig" class="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg p-6 transition-all duration-300">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-medium bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">预报参数配置</h2>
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
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-cyan-600 bg-cyan-50 rounded-lg hover:bg-cyan-100 transition-colors duration-300"
            >
              <save-icon class="h-4 w-4 mr-2" />
              保存参数
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="space-y-4">
            <!-- 气象输入文件 -->
            <div>
              <label class="block text-lg font-medium bg-gradient-to-r from-cyan-600 to-cyan-800 bg-clip-text text-transparent mb-3">
                气象输入文件
              </label>
              <div class="space-y-3 bg-gradient-to-br from-white to-cyan-50 rounded-xl p-4">
                <div class="flex items-center space-x-2">
                  <input 
                    type="radio" 
                    id="hygrapFile" 
                    value="file" 
                    v-model="hygrapInputType"
                    class="text-cyan-600 focus:ring-cyan-500"
                  >
                  <label for="hygrapFile" class="text-sm font-medium text-gray-700">上传文件</label>
                </div>
                <input 
                  v-if="hygrapInputType === 'file'"
                  type="file" 
                  accept=".xlsx"
                  @change="handleHygrapFileChange"
                  class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                >
                
                <div class="flex items-center space-x-2">
                  <input 
                    type="radio" 
                    id="hygrapPath" 
                    value="path" 
                    v-model="hygrapInputType"
                    class="text-blue-600 focus:ring-blue-500"
                  >
                  <label for="hygrapPath" class="text-sm text-gray-600">输入路径</label>
                </div>
                <input 
                  v-if="hygrapInputType === 'path'"
                  type="text"
                  v-model="hygrapFilePath"
                  placeholder="请输入文件路径，如：/data/hygrap.xlsx"
                  class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                >
              </div>
            </div>

            <!-- 单位线输入文件 -->
            <div>
              <label class="block text-lg font-medium bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-3">
                单位线输入文件
              </label>
              <div class="space-y-3 bg-gradient-to-br from-white to-blue-50 rounded-xl p-4">
                <div class="flex items-center space-x-2">
                  <input 
                    type="radio" 
                    id="metaFile" 
                    value="file" 
                    v-model="metaInputType"
                    class="text-blue-600 focus:ring-blue-500"
                  >
                  <label for="metaFile" class="text-sm font-medium text-gray-700">上传文件</label>
                </div>
                <input 
                  v-if="metaInputType === 'file'"
                  type="file" 
                  accept=".xlsx"
                  @change="handleMetaFileChange"
                  class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                >
                
                <div class="flex items-center space-x-2">
                  <input 
                    type="radio" 
                    id="metaPath" 
                    value="path" 
                    v-model="metaInputType"
                    class="text-blue-600 focus:ring-blue-500"
                  >
                  <label for="metaPath" class="text-sm text-gray-600">输入路径</label>
                </div>
                <input 
                  v-if="metaInputType === 'path'"
                  type="text"
                  v-model="metaFilePath"
                  placeholder="请输入文件路径，如：/data/meta.xlsx"
                  class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                >
              </div>
            </div>
          </div>
          
          <div class="col-span-2">
            <h3 class="text-lg font-medium bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent mb-3">
              模型参数配置
            </h3>
            <div class="bg-gradient-to-br from-white to-indigo-50 rounded-xl p-6">
              <div class="grid grid-cols-3 gap-6">
                <div v-for="(value, key) in tempParams" :key="key" class="relative group">
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    {{ key }}
                    <span class="ml-1 text-gray-400 text-xs">({{ getParamDescription(key) }})</span>
                  </label>
                  <input 
                    type="number" 
                    v-model="tempParams[key]"
                    class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-300"
                  >
                  <!-- 悬浮提示 -->
                  <div class="absolute z-10 invisible group-hover:visible bg-gray-900 text-white text-sm rounded-lg py-2 px-3 mt-1 max-w-xs">
                    {{ getParamDescription(key) }}
                  </div>
                </div>
              </div>
              
              <!-- 参数说明列表 -->
              <div class="mt-6 p-4 bg-white bg-opacity-60 rounded-lg border border-indigo-100">
                <h4 class="text-sm font-medium text-indigo-800 mb-3">参数说明：</h4>
                <div class="grid grid-cols-2 gap-4 text-sm">
                  <div v-for="(desc, key) in paramDescriptions" :key="key" class="flex items-start space-x-2">
                    <span class="font-medium text-indigo-600 min-w-[60px]">{{ key }}:</span>
                    <span class="text-gray-600">{{ desc }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 数据概览卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- 今日来水量 -->
        <div class="bg-gradient-to-br from-white to-cyan-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
          <div class="flex items-center space-x-6">
            <div class="p-4 bg-cyan-100 rounded-xl">
              <cloud-icon class="h-12 w-12 text-cyan-600" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-medium bg-gradient-to-r from-cyan-600 to-cyan-800 bg-clip-text text-transparent mb-2">
                今日来水量
              </h3>
              <div class="flex items-baseline justify-between">
                <p class="text-2xl font-bold text-gray-900">{{ todayInflow }} m³</p>
                <div class="flex items-center" :class="inflowTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                  <arrow-sm-up-icon v-if="inflowTrend > 0" class="h-5 w-5" />
                  <arrow-sm-down-icon v-else class="h-5 w-5" />
                  <span class="text-sm font-semibold ml-1">{{ Math.abs(inflowTrend) }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 预计明日来水量 -->
        <div class="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
          <div class="flex items-center space-x-6">
            <div class="p-4 bg-blue-100 rounded-xl">
              <chart-bar-icon class="h-12 w-12 text-blue-600" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-medium bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
                预计明日来水量
              </h3>
              <div class="flex items-baseline justify-between">
                <p class="text-2xl font-bold text-gray-900">{{ tomorrowInflow }} m³</p>
                <div class="flex items-center" :class="tomorrowTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                  <arrow-sm-up-icon v-if="tomorrowTrend > 0" class="h-5 w-5" />
                  <arrow-sm-down-icon v-else class="h-5 w-5" />
                  <span class="text-sm font-semibold ml-1">{{ Math.abs(tomorrowTrend) }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 7日平均来水量 -->
        <div class="bg-gradient-to-br from-white to-indigo-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
          <div class="flex items-center space-x-6">
            <div class="p-4 bg-indigo-100 rounded-xl">
              <chart-pie-icon class="h-12 w-12 text-indigo-600" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-medium bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent mb-2">
                7日平均来水量
              </h3>
              <div class="flex items-baseline justify-between">
                <p class="text-2xl font-bold text-gray-900">{{ averageInflow }} m³</p>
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

      <!-- 来水量预测图表 -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center">
            <cloud-icon class="h-8 w-8 text-blue-600 mr-3" />
            <h2 class="text-xl font-semibold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              未来预报趋势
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
  CloudIcon, 
  RefreshIcon, 
  DocumentDownloadIcon,
  ArrowSmUpIcon,
  ArrowSmDownIcon,
  ChartBarIcon,
  ChartPieIcon,
  CogIcon,
  SaveIcon
} from '@heroicons/vue/solid'
import ChartContainer from '@/components/ChartContainer.vue'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import { getWaterInflow, checkGuestPermission, GUEST_MESSAGES } from '@/api/auth'
import { ElMessage } from 'element-plus'

// 面包屑配置
const breadcrumbs = [
  { name: '首页', path: '/' },
  { name: '来水预报', path: '/water-inflow' }
]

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
  return getNext7Days().map(date => ({
    Date: `${date} 00:00:00`,
    Streamflow: `${(Math.random() * 50 + 300).toFixed(1)}mm/d`
  }))
}

// 默认预报数据
const defaultForecastData = generateDefaultData()

// 默认模型参数
const defaultModelParams = {
  B: 0.21,
  EX: 0.26,
  F: 10,
  IMP: 0,
  KG: 0.63,
  KKG: 0.9,
  KKSS: 0.01,
  KSS: 0.97,
  SM: 56.27,
  WD0: 0,
  WDM: 15.24,
  WL0: 0,
  WLM: 64.3,
  WU0: 0,
  WUM: 6.56,
  baseflow: 0.24,
  dt: 1
}

// 状态
const isLoading = ref(false)
const forecastData = ref(defaultForecastData)
const todayInflow = ref(parseFloat(defaultForecastData[0].Streamflow.replace('mm/d', '')))
const inflowTrend = ref(((parseFloat(defaultForecastData[0].Streamflow.replace('mm/d', '')) - 
                         parseFloat(defaultForecastData[1].Streamflow.replace('mm/d', ''))) / 
                         parseFloat(defaultForecastData[1].Streamflow.replace('mm/d', '')) * 100).toFixed(1))
const hygrapInputType = ref('file')
const metaInputType = ref('file')
const hygrapFile = ref(null)
const metaFile = ref(null)
const hygrapFilePath = ref('')
const metaFilePath = ref('')
const modelParams = ref({ ...defaultModelParams })
const showParamsConfig = ref(false)
const tempParams = ref({ ...defaultModelParams })

// 添加参数说明对象
const paramDescriptions = {
  'B': '蒸散发系数',
  'EX': '自由水蒸发系数',
  'F': '产流面积',
  'IMP': '不透水面积比例',
  'KG': '地下水出流系数',
  'KKG': '地下水消退系数',
  'KKSS': '壤中流消退系数',
  'KSS': '自由水蓄水库的出流系数',
  'SM': '流域平均土壤含水量',
  'WD0': '深层土壤初始含水量',
  'WDM': '深层土壤蓄水容量',
  'WL0': '下层土壤初始含水量',
  'WLM': '下层土壤蓄水容量',
  'WU0': '上层土壤初始含水量',
  'WUM': '上层土壤蓄水容量',
  'baseflow': '基流量',
  'dt': '时间步长'
}

// 添加获取参数说明的方法
const getParamDescription = (key) => {
  return paramDescriptions[key] || '暂无说明'
}

// 图表数据
const chartData = computed(() => ({
  labels: forecastData.value.map(item => item.Date.split(' ')[0]),
  datasets: [{
    label: '预报径流流量',
    data: forecastData.value.map(item => parseFloat(item.Streamflow.replace('mm/d', ''))),
    borderColor: 'rgb(59, 130, 246)',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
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

// 文件处理
const handleHygrapFileChange = (event) => {
  hygrapFile.value = event.target.files[0]
}

const handleMetaFileChange = (event) => {
  metaFile.value = event.target.files[0]
}

// 修改参数面板切换方法
const toggleParamsConfig = () => {
  showParamsConfig.value = !showParamsConfig.value
  // 收起时重置参数
  if (!showParamsConfig.value) {
    resetParams()
  }
}

// 添加参数验证规则
const validateParams = (params) => {
  try {
    // 验证文件输入
    if (hygrapInputType.value === 'file' && !hygrapFile.value) {
      throw new Error('请上传气象输入文件')
    }
    if (metaInputType.value === 'file' && !metaFile.value) {
      throw new Error('请上传单位线输入文件')
    }
    if (hygrapInputType.value === 'path' && !hygrapFilePath.value) {
      throw new Error('请输入气象文件路径')
    }
    if (metaInputType.value === 'path' && !metaFilePath.value) {
      throw new Error('请输入单位线文件路径')
    }

    // 验证模型参数
    for (const [key, value] of Object.entries(params)) {
      if (value === null || value === undefined || value === '') {
        throw new Error(`请填写参数: ${key}`)
      }
      if (isNaN(Number(value))) {
        throw new Error(`参数 ${key} 必须是数字`)
      }
      // 特殊参数范围验证
      switch(key) {
        case 'B':
        case 'EX':
        case 'KG':
        case 'KKG':
        case 'KKSS':
        case 'KSS':
          if (value < 0 || value > 1) {
            throw new Error(`参数 ${key} 必须在 0-1 之间`)
          }
          break
        case 'F':
        case 'SM':
        case 'WDM':
        case 'WLM':
        case 'WUM':
          if (value <= 0) {
            throw new Error(`参数 ${key} 必须大于 0`)
          }
          break
      }
    }

    return true
  } catch (error) {
    throw error
  }
}

// 修改保存参数方法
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

// 修改重置参数方法
const resetParams = () => {
  tempParams.value = { ...defaultModelParams }
  hygrapFile.value = null
  metaFile.value = null
  hygrapFilePath.value = ''
  metaFilePath.value = ''
  hygrapInputType.value = 'file'
  metaInputType.value = 'file'
  ElMessage.success('参数已重置')
}

// 修改来水预报处理函数
const forecast = async () => {

  
  isLoading.value = true
  try {
    const requestData = {
      hygrap_file: hygrapInputType.value === 'file' ? hygrapFile.value : hygrapFilePath.value,
      meta_file: metaInputType.value === 'file' ? metaFile.value : metaFilePath.value,
      params: modelParams.value
    }

    const response = await getWaterInflow(requestData)
    
    if (response.code === 200) {
      // 限制展示最近15天的数据
      forecastData.value = response.data.slice(0, 15)
      
      // 更新今日来水量
      if (forecastData.value.length > 0) {
        const today = forecastData.value[0]
        todayInflow.value = parseFloat(today.Streamflow.replace('mm/d', ''))
        
        // 计算趋势（如果有历史数据）
        if (forecastData.value.length > 1) {
          const yesterday = forecastData.value[1]
          const yesterdayValue = parseFloat(yesterday.Streamflow.replace('mm/d', ''))
          inflowTrend.value = ((todayInflow.value - yesterdayValue) / yesterdayValue * 100).toFixed(1)
        }
      }
      ElMessage.success('预报完成')
    } else {
      throw new Error(response.msg || '预报失败')
    }
  } catch (error) {
    console.error('Forecast error:', error)
    ElMessage.error('预报失败：' + error.message)
  } finally {
    isLoading.value = false
  }
}

// 导出报告
const downloadReport = () => {
  if (!forecastData.value.length) {
    alert('暂无数据可导出')
    return
  }
  
  // 创建CSV内容
  const headers = ['日期', '径流流量']
  const rows = forecastData.value.map(item => [
    item.Date,
    item.Streamflow
  ])
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n')
  
  // 创建下载链接
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `来水预报数据_${new Date().toLocaleDateString()}.csv`
  link.click()
}

// 添加计算属性
const tomorrowInflow = computed(() => {
  if (forecastData.value.length > 1) {
    return parseFloat(forecastData.value[1].Streamflow.replace('mm/d', ''))
  }
  return 0
})

const tomorrowTrend = computed(() => {
  if (forecastData.value.length > 1) {
    const tomorrow = parseFloat(forecastData.value[1].Streamflow.replace('mm/d', ''))
    const today = parseFloat(forecastData.value[0].Streamflow.replace('mm/d', ''))
    return ((tomorrow - today) / today * 100).toFixed(1)
  }
  return 0
})

const averageInflow = computed(() => {
  if (forecastData.value.length > 0) {
    const sum = forecastData.value
      .slice(0, 7)
      .reduce((acc, curr) => acc + parseFloat(curr.Streamflow.replace('mm/d', '')), 0)
    return (sum / Math.min(forecastData.value.length, 7)).toFixed(1)
  }
  return 0
})

const averageTrend = computed(() => {
  if (forecastData.value.length >= 14) {
    const currentAvg = forecastData.value.slice(0, 7)
      .reduce((acc, curr) => acc + parseFloat(curr.Streamflow.replace('mm/d', '')), 0) / 7
    const prevAvg = forecastData.value.slice(7, 14)
      .reduce((acc, curr) => acc + parseFloat(curr.Streamflow.replace('mm/d', '')), 0) / 7
    return ((currentAvg - prevAvg) / prevAvg * 100).toFixed(1)
  }
  return 0
})

// 修改开始预报方法
const startForecast = async () => {


  if (!checkGuestPermission()) {
    ElMessage({
      type: 'warning',
      message: GUEST_MESSAGES.waterInflow,
      duration: 3000
    })
    return
  }

  try {
    // 只验证文件输入
    if (hygrapInputType.value === 'file' && !hygrapFile.value) {
      throw new Error('请上传气象输入文件')
    }
    if (metaInputType.value === 'file' && !metaFile.value) {
      throw new Error('请上传单位线输入文件')
    }
    if (hygrapInputType.value === 'path' && !hygrapFilePath.value) {
      throw new Error('请输入气象文件路径')
    }
    if (metaInputType.value === 'path' && !metaFilePath.value) {
      throw new Error('请输入单位线文件路径')
    }

    // 开始预报
    await forecast()
    return true
  } catch (error) {
    ElMessage.warning(error.message)
    showParamsConfig.value = true
    return false
  }
}

// 在组件挂载时初始化临时参数
onMounted(() => {
  // 初始化默认数据
  forecastData.value = generateDefaultData()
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