<template>
  <div class="container mx-auto px-4 py-8">
    <!-- 面包屑导航 -->
    <breadcrumb-nav :items="breadcrumbs" class="mb-6" />

    <div class="space-y-8">
      <!-- 页面标题 -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <beaker-icon class="h-8 w-8 text-purple-600 mr-3" />
            <h1 class="text-2xl font-bold text-gray-900">水量调配</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button
              @click="startDistribution"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100"
              :disabled="isLoading"
            >
              <refresh-icon v-if="isLoading" class="animate-spin h-4 w-4 mr-2" />
              <beaker-icon v-else class="h-4 w-4 mr-2" />
              {{ isLoading ? '计算中...' : '开始计算' }}
            </button>
            <button
              @click="toggleParamsConfig"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
            >
              <cog-icon class="h-4 w-4 mr-2" />
              {{ showParamsConfig ? '收起参数' : '参数设置' }}
            </button>
            <button
              @click="downloadReport"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-violet-600 bg-violet-50 rounded-lg hover:bg-violet-100"
            >
              <document-download-icon class="h-4 w-4 mr-2" />
              导出报告
            </button>
          </div>
        </div>
      </div>

      <!-- 关键指标卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- 优化算法信息 -->
        <div class="bg-gradient-to-br from-white to-indigo-50 rounded-xl shadow-lg p-6">
          <div class="flex items-center">
            <div class="p-3 bg-indigo-100 rounded-lg">
              <chip-icon class="h-6 w-6 text-indigo-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">优化算法</p>
              <p class="text-lg font-semibold text-gray-900">{{ distributionResult?.mainTargetName || '未计算' }}</p>
              <p class="text-xs text-gray-500">算法类型: {{ distributionResult?.mainTarget || '-' }}</p>
            </div>
          </div>
        </div>

        <!-- 闸门调控信息 -->
        <div class="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg p-6">
          <div class="flex items-center">
            <div class="p-3 bg-blue-100 rounded-lg">
              <switch-horizontal-icon class="h-6 w-6 text-blue-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">闸门调控</p>
              <div class="flex items-baseline space-x-2">
                <p class="text-lg font-semibold text-gray-900">{{ distributionResult?.openNum || 0 }}</p>
                <p class="text-sm text-gray-500">次开关</p>
              </div>
              <p class="text-sm text-gray-500">总时长: {{ distributionResult?.openPeriod || 0 }}h</p>
            </div>
          </div>
        </div>

        <!-- 水量损耗信息 -->
        <div class="bg-gradient-to-br from-white to-rose-50 rounded-xl shadow-lg p-6">
          <div class="flex items-center">
            <div class="p-3 bg-rose-100 rounded-lg">
              <trending-down-icon class="h-6 w-6 text-rose-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">水量损耗</p>
              <div class="flex items-baseline space-x-2">
                <p class="text-lg font-semibold text-gray-900">{{ distributionResult?.lossQuantity || 0 }}</p>
                <p class="text-sm text-gray-500">m³</p>
              </div>
              <p class="text-sm text-gray-500">占比: {{ calculateLossRatio }}%</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 参数配置面板 -->
      <div v-show="showParamsConfig" class="bg-gradient-to-br from-white to-purple-50 rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-medium bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
            调配参数设置
          </h2>
          <div class="flex items-center space-x-4">
            <button
              @click="resetParams"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-rose-600 bg-rose-50 rounded-lg hover:bg-rose-100"
            >
              <refresh-icon class="h-4 w-4 mr-2" />
              重置参数
            </button>
            <button
              @click="saveParams"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100"
            >
              <save-icon class="h-4 w-4 mr-2" />
              保存参数
            </button>
          </div>
        </div>

        <!-- 更新参数表单 -->
        <div class="space-y-6">
          <!-- 基本参数 -->
          <div class="grid grid-cols-2 gap-6">
            <div class="relative">
              <label class="block text-sm font-medium text-gray-700 mb-1">
                调配执行日期
                <tooltip-icon 
                  class="h-4 w-4 inline text-gray-400 ml-1" 
                  data-tip="选择水量调配的执行日期，格式：YYYY-MM-DD"
                />
              </label>
              <input 
                type="date"
                v-model="tempParams.distribution_date"
                class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
            <div class="relative">
              <label class="block text-sm font-medium text-gray-700 mb-1">
                灌溉区域
                <tooltip-icon 
                  class="h-4 w-4 inline text-gray-400 ml-1" 
                  data-tip="选择需要进行水量调配的灌溉区域，可选择默认区域或自定义区域"
                />
              </label>
              <select
                v-model="selectedZone"
                class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                @change="handleZoneChange"
              >
                <option value="zone1">区域一(浦江县城区)</option>
                <option value="zone2">区域二(浦江县郊区)</option>
                <option value="custom">自定义区域</option>
              </select>
            </div>
          </div>

          <!-- 监测点和需水量列表 -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <div>
                <h3 class="text-sm font-medium text-gray-700">
                  监测点列表
                  <tooltip-icon 
                    class="h-4 w-4 inline text-gray-400 ml-1" 
                    data-tip="灌区监测点列表，最多支持5个监测点"
                  />
                </h3>
                <p class="mt-1 text-xs text-gray-500">每个监测点对应一个需水量值(单位：立方米)</p>
              </div>
              <button
                v-if="selectedZone === 'custom'"
                @click="addMonitorPoint"
                class="text-sm text-purple-600 hover:text-purple-700"
                :disabled="tempParams.monitor_points.length >= 5"
              >
                <plus-icon class="h-4 w-4 inline" />
                添加监测点
              </button>
            </div>

            <!-- 监测点和需水量的对应输入框 -->
            <div class="space-y-4">
              <div v-for="(point, index) in tempParams.monitor_points" :key="index" 
                class="grid grid-cols-2 gap-4 p-4 bg-white rounded-lg border border-gray-200"
              >
                <div class="relative">
                  <input
                    type="text"
                    v-model="tempParams.monitor_points[index]"
                    class="block w-full px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    :placeholder="selectedZone === 'custom' ? '请输入监测点名称' : ''"
                    :readonly="selectedZone !== 'custom'"
                  />
                </div>
                <div class="relative">
                  <input
                    type="number"
                    v-model="tempParams.water_demands[index]"
                    class="block w-full px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    :placeholder="selectedZone === 'custom' ? '请输入需水量(m³)' : ''"
                    :readonly="selectedZone !== 'custom'"
                  />
                  <button
                    v-if="selectedZone === 'custom' && tempParams.monitor_points.length > 1"
                    @click="removeMonitorPoint(index)"
                    class="absolute right-2 top-2 text-gray-400 hover:text-gray-600"
                  >
                    <x-icon class="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 闸门调配结果 -->
      <div v-if="distributionResult?.dqGateOpenList?.length" class="bg-white rounded-xl shadow-lg p-6 mt-6">
        <h3 class="text-lg font-medium text-gray-900 mb-4">闸门调配方案</h3>
        
        <!-- 闸门调配时间轴图表 -->
        <div class="h-80">
          <chart-container
            :data="gateGanttChartData"
            :options="gateGanttOptions"
            type="bar"
          />
        </div>

        <!-- 闸门流量变化图表 -->
        <div class="h-80 mt-6">
          <chart-container
            :data="gateFlowChartData"
            :options="gateFlowOptions"
            type="line"
          />
        </div>

        <!-- 闸门列表 -->
        <div class="mt-6">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">闸门名称</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">开启时间</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">关闭时间</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">流量(m³/s)</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">开度(m)</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="gate in distributionResult.dqGateOpenList" :key="gate.gateCode">
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ gate.gateName }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ formatDateTime(gate.execOpenTime) }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ formatDateTime(gate.execCloseTime) }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ gate.execFlow }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ gate.exexGateOpen }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getWaterDistribution, checkGuestPermission, GUEST_MESSAGES } from '@/api/auth'
import * as XLSX from 'xlsx'
import { 
  BeakerIcon,
  RefreshIcon, 
  CogIcon,
  DocumentDownloadIcon,
  SaveIcon,
  ClockIcon,
  PlusIcon,
  XIcon,
  SwitchHorizontalIcon,
  QuestionMarkCircleIcon as TooltipIcon,
  ChipIcon,
  TrendingDownIcon
} from '@heroicons/vue/outline'
import { ElMessage } from 'element-plus'
import ChartContainer from '@/components/ChartContainer.vue'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'

// 状态定义
const isLoading = ref(false)
const showParamsConfig = ref(false)
const selectedZone = ref('zone1')
const distributionResult = ref(null)

// 面包屑导航
const breadcrumbs = [
  { name: '首页', path: '/' },
  { name: '水量调配', path: '/water-distribution' }
]

// 更新默认参数配置
const zoneConfigs = {
  zone1: {
    irrigation_zone_id: 1,
    monitor_points: ["履坦镇", "壶山街道", "熟溪街道", "大田乡", "王宅镇"],
    water_demands: [500, 300, 400, 200, 600]
  },
  zone2: {
    irrigation_zone_id: 2,
    monitor_points: ["浦阳街道", "郑宅镇", "黄宅镇", "白马镇", "虞宅镇"],
    water_demands: [450, 350, 380, 250, 550]
  }
}

// 默认参数
const defaultParams = {
  distribution_date: "2025-01-20",
  irrigation_zone_id: 1,
  monitor_points: [...zoneConfigs.zone1.monitor_points],
  water_demands: [...zoneConfigs.zone1.water_demands]
}

const tempParams = ref({ ...defaultParams })
const modelParams = ref({ ...defaultParams })

// 计算属性
const totalWater = computed(() => {
  return tempParams.value.water_demands.reduce((sum, val) => sum + Number(val), 0)
})

const calculateLossRatio = computed(() => {
  if (!distributionResult.value?.lossQuantity || !totalWater.value) return 0
  return ((distributionResult.value.lossQuantity / totalWater.value) * 100).toFixed(1)
})

// 处理时间格式
const parseDateTime = (dateStr) => {
  return new Date(dateStr).getTime()
}

// 甘特图数据
const gateGanttChartData = computed(() => {
  if (!distributionResult.value?.dqGateOpenList) return null

  const gates = distributionResult.value.dqGateOpenList
  const startTime = Math.min(...gates.map(g => parseDateTime(g.execOpenTime)))
  
  return {
    labels: gates.map(gate => gate.gateName),
    datasets: [{
      label: '闸门开启时段',
      data: gates.map(gate => ({
        x: [
          parseDateTime(gate.execOpenTime) - startTime,
          parseDateTime(gate.execCloseTime) - startTime
        ],
        y: gate.gateName
      })),
      backgroundColor: 'rgba(79, 70, 229, 0.4)',
      borderColor: 'rgb(79, 70, 229)',
      borderWidth: 1,
      borderRadius: 4
    }]
  }
})

const gateGanttOptions = {
  indexAxis: 'y',
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    title: {
      display: true,
      text: '闸门开启时间段分布'
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          const duration = (context.raw.x[1] - context.raw.x[0]) / (1000 * 60 * 60)
          return `开启时长: ${duration.toFixed(2)}h`
        }
      }
    }
  },
  scales: {
    x: {
      type: 'linear',
      position: 'bottom',
      title: {
        display: true,
        text: '时间(小时)'
      },
      ticks: {
        callback: value => (value / (1000 * 60 * 60)).toFixed(1)
      }
    }
  }
}

// 流量变化图表数据
const gateFlowChartData = computed(() => {
  if (!distributionResult.value?.dqGateOpenList) return null

  const gates = distributionResult.value.dqGateOpenList
  return {
    labels: gates.map(gate => gate.gateName),
    datasets: [
      {
        label: '流量(m³/s)',
        data: gates.map(gate => parseFloat(gate.execFlow)),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: '开度(m)',
        data: gates.map(gate => parseFloat(gate.exexGateOpen)),
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
        yAxisID: 'y1'
      }
    ]
  }
})

const gateFlowOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    title: {
      display: true,
      text: '闸门流量与开度分布'
    }
  },
  scales: {
    y: {
      type: 'linear',
      position: 'left',
      title: {
        display: true,
        text: '流量(m³/s)'
      }
    },
    y1: {
      type: 'linear',
      position: 'right',
      title: {
        display: true,
        text: '开度(m)'
      },
      grid: {
        drawOnChartArea: false
      }
    }
  }
}

// 添加默认的游客展示数据
const guestDemoResponse = {
  mainTarget: "cm3tag",
  mainTargetName: "多目标综合",
  lossQuantity: 0,
  openNum: 0,
  openPeriod: 0,
  dqGateOpenList: [
    {
      gateCode: "27eb0590e5fb6743814346450ec0b465",
      gateName: "北干渠分水闸",
      execOpenTime: "2025-01-21 08:00:00",
      execCloseTime: "2025-01-21 08:13:43",
      execHour: 0,
      execFlow: "2.65",
      exexGateOpen: "0.3"
    },
    {
      gateCode: "0f8fac939cf478cf6beb0704decdf2f4",
      gateName: "总干渠节制闸",
      execOpenTime: "2025-01-21 08:00:00",
      execCloseTime: "2025-01-21 08:05:59",
      execHour: 0,
      execFlow: "8.49",
      exexGateOpen: "0.7"
    },
    {
      gateCode: "3a4b5c6d7e8f9g0h1i2j3k4l5m6n7o8",
      gateName: "东干渠分水闸",
      execOpenTime: "2025-01-21 08:15:00",
      execCloseTime: "2025-01-21 08:30:00",
      execHour: 0,
      execFlow: "3.75",
      exexGateOpen: "0.4"
    },
    {
      gateCode: "9p8o7n6m5l4k3j2i1h0g9f8e7d6c5b4",
      gateName: "南干渠节制闸",
      execOpenTime: "2025-01-21 08:20:00",
      execCloseTime: "2025-01-21 08:40:00",
      execHour: 0,
      execFlow: "5.82",
      exexGateOpen: "0.5"
    },
    {
      gateCode: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
      gateName: "西干渠分水闸",
      execOpenTime: "2025-01-21 08:30:00",
      execCloseTime: "2025-01-21 08:45:00",
      execHour: 0,
      execFlow: "4.23",
      exexGateOpen: "0.45"
    },
    {
      gateCode: "q1w2e3r4t5y6u7i8o9p0a1s2d3f4g5h6",
      gateName: "支渠一号闸",
      execOpenTime: "2025-01-21 08:40:00",
      execCloseTime: "2025-01-21 09:00:00",
      execHour: 0,
      execFlow: "1.98",
      exexGateOpen: "0.25"
    },
    {
      gateCode: "z9x8c7v6b5n4m3a2s1d2f3g4h5j6k7l8",
      gateName: "支渠二号闸",
      execOpenTime: "2025-01-21 08:45:00",
      execCloseTime: "2025-01-21 09:10:00",
      execHour: 0,
      execFlow: "2.15",
      exexGateOpen: "0.28"
    },
    {
      gateCode: "m1n2b3v4c5x6z7l8k9j0h8g7f6d5s4a3",
      gateName: "支渠三号闸",
      execOpenTime: "2025-01-21 09:00:00",
      execCloseTime: "2025-01-21 09:20:00",
      execHour: 0,
      execFlow: "1.85",
      exexGateOpen: "0.22"
    },
    {
      gateCode: "p0o9i8u7y6t5r4e3w2q1a2s3d4f5g6h7",
      gateName: "末级渠首闸",
      execOpenTime: "2025-01-21 09:10:00",
      execCloseTime: "2025-01-21 09:30:00",
      execHour: 0,
      execFlow: "1.45",
      exexGateOpen: "0.18"
    },
    {
      gateCode: "j8k9l0m1n2b3v4c5x6z7a8s9d0f1g2h3",
      gateName: "末级尾闸",
      execOpenTime: "2025-01-21 09:20:00",
      execCloseTime: "2025-01-21 09:40:00",
      execHour: 0,
      execFlow: "1.12",
      exexGateOpen: "0.15"
    }
  ]
}

// 方法定义
const handleZoneChange = () => {
  if (selectedZone.value === 'custom') {
    tempParams.value = {
      ...tempParams.value,
      irrigation_zone_id: 3,
      monitor_points: [''],
      water_demands: [0]
    }
  } else {
    const zoneConfig = zoneConfigs[selectedZone.value]
    tempParams.value = {
      ...tempParams.value,
      ...zoneConfig
    }
  }
}

const toggleParamsConfig = () => {
  showParamsConfig.value = !showParamsConfig.value
  // 收起时重置参数
  if (!showParamsConfig.value) {
    resetParams()
  }
}

const resetParams = () => {
  tempParams.value = { ...defaultParams }
  selectedZone.value = 'zone1' // 重置选择区域为默认值
  ElMessage.success('参数已重置')
}

const saveParams = () => {
  if (validateParams()) {
    modelParams.value = JSON.parse(JSON.stringify(tempParams.value))
    showParamsConfig.value = false
    ElMessage.success('参数已保存')
  }
}

const startDistribution = async () => {
  if (!checkGuestPermission()) {
    ElMessage({
      type: 'warning',
      message: GUEST_MESSAGES.distribution,
      duration: 3000
    })
    
    try {
      if (!validateParams()) return
      
      isLoading.value = true
      
      // 游客模式下模拟请求延迟
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // 使用演示数据
      distributionResult.value = guestDemoResponse
      ElMessage.success('计算完成')
    } catch (error) {
      ElMessage.error(error.message || '计算失败')
    } finally {
      isLoading.value = false
    }
    return
  }
  
  // 正常用户的计算逻辑
  try {
    if (!validateParams()) return
    
    isLoading.value = true
    const response = await getWaterDistribution(modelParams.value)
    
    if (response.code === 200) {
      distributionResult.value = response.data
      ElMessage.success('计算完成')
    }
  } catch (error) {
    ElMessage.error(error.message || '计算失败')
  } finally {
    isLoading.value = false
  }
}

const downloadReport = () => {
  const data = [
    {
      '总供水量': `${totalWater.value}m³`,
      '调配周期': `${distributionResult.value.water_demands.length}天`
    }
  ]

  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '水量调配报告')
  
  const fileName = `水量调配报告_${new Date().toLocaleDateString()}.xlsx`
  XLSX.writeFile(wb, fileName)
}

const validateParams = () => {
  try {
    if (!tempParams.value.distribution_date) {
      throw new Error('请选择调配执行日期')
    }

    if (!tempParams.value.irrigation_zone_id) {
      throw new Error('请选择灌溉区域')
    }

    if (tempParams.value.monitor_points.length === 0) {
      throw new Error('请至少添加一个监测点')
    }

    if (tempParams.value.monitor_points.length !== tempParams.value.water_demands.length) {
      throw new Error('监测点数量与需水量数量不匹配')
    }

    if (tempParams.value.monitor_points.some(point => !point.trim())) {
      throw new Error('监测点名称不能为空')
    }

    if (tempParams.value.water_demands.some(demand => !demand || demand <= 0)) {
      throw new Error('需水量必须大于0')
    }

    return true
  } catch (error) {
    ElMessage.warning(error.message)
    return false
  }
}

const addMonitorPoint = () => {
  if (tempParams.value.monitor_points.length < 5) {
    tempParams.value.monitor_points.push('')
    tempParams.value.water_demands.push(0)
  }
}

const removeMonitorPoint = (index) => {
  tempParams.value.monitor_points.splice(index, 1)
  tempParams.value.water_demands.splice(index, 1)
}

const formatDateTime = (dateStr) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}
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

<style scoped>
[data-tip] {
  position: relative;
}

[data-tip]:hover:before {
  content: attr(data-tip);
  position: absolute;
  padding: 4px 8px;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
  z-index: 10;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 4px;
}
</style> 