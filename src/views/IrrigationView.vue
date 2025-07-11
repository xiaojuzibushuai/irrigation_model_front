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
            <h1 class="text-2xl font-bold text-gray-900">实时灌溉预报</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button
              @click="startForecast"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100"
              :disabled="isLoading"
            >
              <refresh-icon v-if="isLoading" class="animate-spin h-4 w-4 mr-2" />
              <beaker-icon v-else class="h-4 w-4 mr-2" />
              {{ isLoading ? '预测中...' : '开始预测' }}
            </button>
            <button
              @click="toggleParamsConfig"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-violet-600 bg-violet-50 rounded-lg hover:bg-violet-100"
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
      <div v-show="showParamsConfig" class="bg-gradient-to-br from-white to-purple-50 rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-medium bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
            预测参数配置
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
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-violet-600 bg-violet-50 rounded-lg hover:bg-violet-100"
            >
              <save-icon class="h-4 w-4 mr-2" />
              保存参数
            </button>
          </div>
        </div>

        <!-- 参数表单 -->
        <div class="space-y-6">
          <!-- 基本参数 -->
          <div>
            <h3 class="text-lg font-medium bg-gradient-to-r from-violet-600 to-violet-800 bg-clip-text text-transparent mb-3">
              基本设置
            </h3>
            <div class="grid grid-cols-2 gap-4">


                <!-- 开始日期 -->
                <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  开始日期
                </label>
                <input
                  type="date"
                  v-model="tempParams.start_date"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                />
              </div>

              <!-- 种植面积 -->
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  种植面积
                  <span class="ml-1 text-gray-400 text-xs">(m²)</span>
                </label>
                <input
                  type="number"
                  v-model="tempParams.plantArea"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                />
              </div>



              <!-- 水层深度 -->
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  水层深度
                  <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                </label>
                <input
                  type="number"
                  v-model="tempParams.water_depth"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                />
              </div>
            </div>
          </div>

          <!-- 土地参数 -->
          <div>
            <h3 class="text-lg font-medium bg-gradient-to-r from-violet-600 to-violet-800 bg-clip-text text-transparent mb-3">
              土地参数
            </h3>
            <div class="grid grid-cols-3 gap-4">
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  土壤渗漏量
                  <span class="ml-1 text-gray-400 text-xs">(mm/d)</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  v-model="tempParams.land_parameters.p"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                />
              </div>
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  速效利用水
                  <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  v-model="tempParams.land_parameters.raw"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                />
              </div>
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  总可利用水量
                  <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  v-model="tempParams.land_parameters.taw"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                />
              </div>
            </div>
          </div>

          <!-- 需水量列表 -->
          <div>
            <div class="flex justify-between items-center mb-3">
              <h3 class="text-lg font-medium bg-gradient-to-r from-violet-600 to-violet-800 bg-clip-text text-transparent">
                需水量列表 (mm)
              </h3>
              <button
                @click="addEtcValue"
                class="text-violet-600 hover:text-violet-700"
              >
                添加数据
              </button>
            </div>
            <div class="grid grid-cols-5 gap-4">
              <div v-for="(value, index) in tempParams.etc" :key="index" class="relative">
                <input
                  type="number"
                  v-model="tempParams.etc[index]"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg"
                />
                <button
                  @click="removeEtcValue(index)"
                  class="absolute -right-2 -top-2 text-red-500 hover:text-red-700"
                  v-if="tempParams.etc.length > 1"
                >
                  <x-circle-icon class="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <!-- 降雨量列表 -->
          <div>
            <div class="flex justify-between items-center mb-3">
              <h3 class="text-lg font-medium bg-gradient-to-r from-violet-600 to-violet-800 bg-clip-text text-transparent">
                降雨量列表 (mm)
              </h3>
              <button
                @click="addRainfallValue"
                class="text-violet-600 hover:text-violet-700"
              >
                添加数据
              </button>
            </div>
            <div class="grid grid-cols-5 gap-4">
              <div v-for="(value, index) in tempParams.rainfall" :key="index" class="relative">
                <input
                  type="number"
                  v-model="tempParams.rainfall[index]"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg"
                />
                <button
                  @click="removeRainfallValue(index)"
                  class="absolute -right-2 -top-2 text-red-500 hover:text-red-700"
                  v-if="tempParams.rainfall.length > 1"
                >
                  <x-circle-icon class="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <!-- 作物生育期参数 -->
          <div>
            <div class="flex justify-between items-center mb-3">
              <h3 class="text-lg font-medium bg-gradient-to-r from-violet-600 to-violet-800 bg-clip-text text-transparent">
                作物生育期参数
              </h3>
              <button
                @click="addGrowthParameter"
                class="text-violet-600 hover:text-violet-700"
              >
                添加生长期
              </button>
            </div>
            <div class="space-y-4">
              <div v-for="(param, index) in tempParams.crop_growth_parameters" :key="index"
                class="relative bg-white bg-opacity-80 rounded-lg p-4 border border-gray-200"
              >
                <div class="grid grid-cols-4 gap-4">
                  <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      开始天数
                    </label>
                    <input
                      type="number"
                      v-model="param.start"
                      :readonly="index === 0"
                      class="block w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      结束天数
                    </label>
                    <input
                      type="number"
                      v-model="param.end"
                      class="block w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      适宜水层上限
                      <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                    </label>
                    <input
                      type="number"
                      v-model="param.hmax"
                      class="block w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      适宜水层下限
                      <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                    </label>
                    <input
                      type="number"
                      v-model="param.hmin"
                      class="block w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      最大蓄雨深度
                      <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                    </label>
                    <input
                      type="number"
                      v-model="param.hp"
                      class="block w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      作物系数
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      v-model="param.kc"
                      class="block w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      水分胁迫系数
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      v-model="param.lamda"
                      class="block w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <button
                  v-if="index > 0"
                  @click="removeGrowthParameter(index)"
                  class="absolute -right-2 -top-2 text-red-500 hover:text-red-700"
                >
                  <x-circle-icon class="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 数据概览卡片 -->
      <div class="grid grid-cols-2 gap-6">
        <!-- 左列:灌溉量相关 -->
        <div class="space-y-6">
          <!-- 今日灌溉量 -->
          <div class="bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
            <div class="flex items-center space-x-6">
              <div class="p-4 bg-purple-100 rounded-xl">
                <beaker-icon class="h-12 w-12 text-purple-600" />
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-medium bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent mb-2">
                  今日灌溉量
                </h3>
                <div class="flex items-baseline justify-between">
                  <p class="text-2xl font-bold text-gray-900">{{ todayIrrigation }} m³</p>
                  <div class="flex items-center" :class="irrigationTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                    <arrow-sm-up-icon v-if="irrigationTrend > 0" class="h-5 w-5" />
                    <arrow-sm-down-icon v-else class="h-5 w-5" />
                    <span class="text-sm font-semibold ml-1">{{ Math.abs(irrigationTrend) }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 预计明日灌溉量 -->
          <div class="bg-gradient-to-br from-white to-violet-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
            <div class="flex items-center space-x-6">
              <div class="p-4 bg-violet-100 rounded-xl">
                <chart-bar-icon class="h-12 w-12 text-violet-600" />
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-medium bg-gradient-to-r from-violet-600 to-violet-800 bg-clip-text text-transparent mb-2">
                  预计明日灌溉量
                </h3>
                <div class="flex items-baseline justify-between">
                  <p class="text-2xl font-bold text-gray-900">{{ tomorrowIrrigation }} m³</p>
                  <div class="flex items-center" :class="tomorrowTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                    <arrow-sm-up-icon v-if="tomorrowTrend > 0" class="h-5 w-5" />
                    <arrow-sm-down-icon v-else class="h-5 w-5" />
                    <span class="text-sm font-semibold ml-1">{{ Math.abs(tomorrowTrend) }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 7日平均灌溉量 -->
          <div class="bg-gradient-to-br from-white to-fuchsia-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
            <div class="flex items-center space-x-6">
              <div class="p-4 bg-fuchsia-100 rounded-xl">
                <chart-pie-icon class="h-12 w-12 text-fuchsia-600" />
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-medium bg-gradient-to-r from-fuchsia-600 to-fuchsia-800 bg-clip-text text-transparent mb-2">
                  7日平均灌溉量
                </h3>
                <div class="flex items-baseline justify-between">
                  <p class="text-2xl font-bold text-gray-900">{{ averageIrrigation }} m³</p>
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

        <!-- 右列:排水量相关 -->
        <div class="space-y-6">
          <!-- 今日排水量 -->
          <div class="bg-gradient-to-br from-white to-red-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
            <div class="flex items-center space-x-6">
              <div class="p-4 bg-red-100 rounded-xl">
                <beaker-icon class="h-12 w-12 text-red-600" />
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-medium bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-2">
                  今日排水量
                </h3>
                <div class="flex items-baseline justify-between">
                  <p class="text-2xl font-bold text-gray-900">{{ todayDrainage }} m³</p>
                  <div class="flex items-center" :class="drainageTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                    <arrow-sm-up-icon v-if="drainageTrend > 0" class="h-5 w-5" />
                    <arrow-sm-down-icon v-else class="h-5 w-5" />
                    <span class="text-sm font-semibold ml-1">{{ Math.abs(drainageTrend) }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 预计明日排水量 -->
          <div class="bg-gradient-to-br from-white to-rose-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
            <div class="flex items-center space-x-6">
              <div class="p-4 bg-red-100 rounded-xl">
                <beaker-icon class="h-12 w-12 text-red-600" />
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-medium bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-2">
                  预计明日排水量
                </h3>
                <div class="flex items-baseline justify-between">
                  <p class="text-2xl font-bold text-gray-900">{{ tomorrowDrainage }} m³</p>
                  <div class="flex items-center" :class="tomorrowDrainageTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                    <arrow-sm-up-icon v-if="tomorrowDrainageTrend > 0" class="h-5 w-5" />
                    <arrow-sm-down-icon v-else class="h-5 w-5" />
                    <span class="text-sm font-semibold ml-1">{{ Math.abs(tomorrowDrainageTrend) }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 7日平均排水量 -->
          <div class="bg-gradient-to-br from-white to-pink-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
            <div class="flex items-center space-x-6">
              <div class="p-4 bg-pink-100 rounded-xl">
                <chart-pie-icon class="h-12 w-12 text-pink-600" />
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-medium bg-gradient-to-r from-pink-600 to-pink-800 bg-clip-text text-transparent mb-2">
                  7日平均排水量
                </h3>
                <div class="flex items-baseline justify-between">
                  <p class="text-2xl font-bold text-gray-900">{{ averageDrainage }} m³</p>
                  <div class="flex items-center" :class="averageDrainageTrend > 0 ? 'text-emerald-500' : 'text-red-500'">
                    <arrow-sm-up-icon v-if="averageDrainageTrend > 0" class="h-5 w-5" />
                    <arrow-sm-down-icon v-if="averageDrainageTrend < 0" class="h-5 w-5" />
                    <minus-sm-icon v-if="averageDrainageTrend === 0" class="h-5 w-5" />
                    <span class="text-sm font-semibold ml-1">{{ averageDrainageTrend === 0 ? '持平' : Math.abs(averageDrainageTrend) + '%' }}</span>
                  </div>
                </div>
                <p class="mt-1 text-sm text-gray-500">过去7天平均值</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 灌溉量预测图表 -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center">
            <beaker-icon class="h-8 w-8 text-purple-600 mr-3" />
            <h2 class="text-xl font-semibold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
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
import { ref, reactive, watch, onMounted } from 'vue'
import { getIrrigationForecast, checkGuestPermission } from '@/api/auth'
import Chart from 'chart.js/auto'
import * as XLSX from 'xlsx'
import ErrorAlert from '@/components/ErrorAlert.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  BeakerIcon,
  RefreshIcon,
  DocumentDownloadIcon,
  ArrowSmUpIcon,
  ArrowSmDownIcon,
  ChartBarIcon,
  ChartPieIcon,
  CogIcon,
  SaveIcon,
  XCircleIcon,
  MinusSmIcon
} from '@heroicons/vue/solid'
import ChartContainer from '@/components/ChartContainer.vue'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
// 不引入userStore，权限判断等保持原样

// 面包屑配置
const breadcrumbs = [
  { name: '首页', path: '/' },
  { name: '需水量预报', path: '/water-demand' },


]

// 状态定义
const isLoading = ref(false)
const showParamsConfig = ref(false)
const chartData = ref(null)
const todayIrrigation = ref(0)
const todayDrainage = ref(0)  // 新增今日排水量
const irrigationTrend = ref(0)
const drainageTrend = ref(0)  // 新增排水趋势
const tomorrowIrrigation = ref(0)
const tomorrowDrainage = ref(0) // 新增明日预计排水量
const tomorrowTrend = ref(0)
const tomorrowDrainageTrend = ref(0)
const averageIrrigation = ref(0)
const averageTrend = ref(0)
const averageDrainage = ref(0)
const averageDrainageTrend = ref(0)

// 输入字符串
const etcInput = ref('5,10,15,20,25')
const rainfallInput = ref('0,5,10,0,0')

// 表单数据
const formData = reactive({
  start_date: new Date().toISOString().split('T')[0],
  water_depth: 10,
  land_parameters: {
    p: 3,
    raw: 12,
    taw: 60
  },
  crop_growth_parameters: [
    {
      end: 4,
      hmax: 50,
      hmin: 10,
      hp: 70,
      kc: 1.05,
      lamda: 1,
      start: 0
    }
  ],
  etc: [],
  rainfall: []
})

// 监听需水量和降雨量输入变化
watch([etcInput, rainfallInput], ([newEtc, newRainfall]) => {
  formData.etc = newEtc.split(',').map(Number)
  formData.rainfall = newRainfall.split(',').map(Number)
})

// 添加生长期参数
const addGrowthParameter = () => {
  const lastParam = tempParams.value.crop_growth_parameters[
    tempParams.value.crop_growth_parameters.length - 1
  ]

  // 只设置start值,其他值留空
  tempParams.value.crop_growth_parameters.push({
    start: lastParam.end + 1,
    end: null,
    hmax: null,
    hmin: null,
    hp: null,
    kc: null,
    lamda: null
  })
}

// 删除生长期参数
const removeGrowthParameter = (index) => {
  if (index === 0) {
    ElMessage.warning('第一个生长期不能删除')
    return
  }
  tempParams.value.crop_growth_parameters.splice(index, 1)

  // 重新调整后续生长期的start和end
  for (let i = index; i < tempParams.value.crop_growth_parameters.length; i++) {
    const prevParam = tempParams.value.crop_growth_parameters[i - 1]
    tempParams.value.crop_growth_parameters[i].start = prevParam.end + 1
    tempParams.value.crop_growth_parameters[i].end = tempParams.value.crop_growth_parameters[i].start + 4
  }
}

// 重置表单
const resetForm = () => {
  formData.start_date = new Date().toISOString().split('T')[0]
  formData.water_depth = 10
  formData.land_parameters = {
    p: 3,
    raw: 12,
    taw: 60
  }
  formData.crop_growth_parameters = [{
    end: 4,
    hmax: 50,
    hmin: 10,
    hp: 70,
    kc: 1.05,
    lamda: 1,
    start: 0
  }]
  etcInput.value = '5,10,15,20,25'
  rainfallInput.value = '0,5,10,0,0'
}

// 创建图表
const createChart = () => {
  if (chart) {
    chart.destroy()
  }

  const ctx = chartRef.value.getContext('2d')
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: predictionData.value.map(item => item.date),
      datasets: [
        {
          label: '灌溉量',
          data: predictionData.value.map(item => parseFloat(item.irrigation_water)),
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true
        },
        {
          label: '需水量',
          data: predictionData.value.map(item => parseFloat(item.etc)),
          borderColor: 'rgb(16, 185, 129)',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          mode: 'index',
          intersect: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: '水量 (mm)'
          }
        }
      }
    }
  })
}

// 导出Excel
const exportToExcel = () => {
  const data = predictionData.value.map(item => ({
    '日期': item.date,
    '初始水层深度': item.water_depth_before,
    '灌溉量': item.irrigation_water,
    '排水量': item.drainage_water,
    '需水量': item.etc,
    '降雨量': item.rainfall
  }))

  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '灌溉量预测结果')

  const fileName = `灌溉量预测结果_${new Date().toISOString().split('T')[0]}.xlsx`
  XLSX.writeFile(wb, fileName)
}

// 打印表格
const printTable = () => {
  window.print()
}

// 表单验证
const validateForm = () => {
  const errors = []

  // 验证需水量和降雨量列表长度是否一致
  if (formData.etc.length !== formData.rainfall.length) {
    errors.push('需水量列表和降雨量列表长度必须一致')
  }

  // 验证生长参数的连续性
  for (let i = 1; i < formData.crop_growth_parameters.length; i++) {
    const prev = formData.crop_growth_parameters[i - 1]
    const curr = formData.crop_growth_parameters[i]
    if (curr.start !== prev.end + 1) {
      errors.push(`第${i + 1}个生长期的开始天数必须是上一个生长期的结束天数加1`)
    }
  }

  if (errors.length > 0) {
    error.value = errors.join('\n')
    return false
  }
  return true
}

// 获取预测数据
const fetchData = async () => {
  if (!validateForm()) return

  try {
    isLoading.value = true
    error.value = ''
    errorDetail.value = ''

    const response = await getIrrigationForecast(formData)
    predictionData.value = response.data

    // 更新图表
    createChart()
  } catch (err) {
    handleError(err)
  } finally {
    isLoading.value = false
  }
}

const handleError = (err) => {
  error.value = err.message || '操作失败'
  if (err.detail) {
    errorDetail.value = err.detail
  }
  // 可以根据错误码做不同处理
  if (err.code === 500) {
    // 服务器错误的特殊处理
  }
}

const clearError = () => {
  error.value = ''
  errorDetail.value = ''
}

// 修改图表配置
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'top',
      labels: {
        usePointStyle: true,
        padding: 20,
        font: { size: 12 }
      }
    },
    tooltip: {
      mode: 'index',
      intersect: false,
      backgroundColor: 'rgba(17, 24, 39, 0.95)',
      titleFont: { size: 14, weight: 'bold' },
      bodyFont: { size: 13 },
      padding: 12,
      callbacks: {
        title: (tooltipItems) => {
          return tooltipItems[0].label // 显示完整年月日
        },
        label: function(context) {
          return `${context.dataset.label}: ${context.raw} m³`
        }
      }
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
        font: { size: 12 },
        padding: 8,
        callback: value => `${value} m³`
      },
      title: {
        display: true,
        text: '水量 (m³)',
        font: { size: 14, weight: 'bold' },
        padding: { top: 15, bottom: 5 }
      }
    },
    x: {
      grid: { display: false },
      ticks: {
        font: { size: 12 },
        padding: 8
      }
    }
  }
}

// 修改参数校验
const validateParams = (params) => {
  try {
    // 基础参数校验
    if (!params.start_date) {
      throw new Error('请选择开始日期')
    }
    if (!params.water_depth || params.water_depth <= 0) {
      throw new Error('请输入有效的水层深度')
    }
    if (!params.plantArea || params.plantArea <= 0) {
      throw new Error('请输入有效的种植面积')
    }

    // 作物生长参数校验
    if (!params.crop_growth_parameters?.length) {
      throw new Error('请至少添加一个生长期参数')
    }

    // 校验生长期参数的连续性和合理性
    params.crop_growth_parameters.forEach((param, index) => {
      // 第一个生长期必须从0开始
      if (index === 0 && param.start !== 0) {
        throw new Error('第一个生长期的开始天数必须为0')
      }

      // 检查与前一个生长期的连续性
      if (index > 0) {
        const prevParam = params.crop_growth_parameters[index - 1]
        if (param.start !== prevParam.end + 1) {
          throw new Error(`第${index + 1}个生长期的开始天数必须是上一个生长期的结束天数加1`)
        }
      }

      // 检查结束天数必须大于开始天数
      if (param.end <= param.start) {
        throw new Error(`第${index + 1}个生长期的结束天数必须大于开始天数`)
      }

      // 检查水层参数的合理性
      if (param.hmin <= 0) {
        throw new Error(`第${index + 1}个生长期的适宜水层下限必须大于0`)
      }
      if (param.hmax <= param.hmin) {
        throw new Error(`第${index + 1}个生长期的适宜水层上限必须大于下限`)
      }
      if (param.hp <= param.hmax) {
        throw new Error(`第${index + 1}个生长期的最大蓄雨深度必须大于适宜水层上限`)
      }

      // 检查作物系数和水分胁迫系数的合理性
      if (param.kc <= 0 || param.kc > 2) {
        throw new Error(`第${index + 1}个生长期的作物系数必须在0-2之间`)
      }
      if (param.lamda <= 0 || param.lamda > 1) {
        throw new Error(`第${index + 1}个生长期的水分胁迫系数必须在0-1之间`)
      }
    })

    // 需水量和降雨量列表校验
    if (!params.etc?.length || !params.rainfall?.length) {
      throw new Error('需水量和降雨量列表不能为空')
    }
    if (params.etc.length !== params.rainfall.length) {
      throw new Error('需水量列表和降雨量列表长度必须一致')
    }
    if (params.etc.length < 7) {
      throw new Error('需水量和降雨量列表至少需要7天的数据')
    }
    if (params.etc.some(v => v < 0) || params.rainfall.some(v => v < 0)) {
      throw new Error('需水量和降雨量不能为负数')
    }

    return true
  } catch (error) {
    ElMessage.warning(error.message)
    return false
  }
}

// 修改默认参数配置
const defaultModelParams = {
  plantArea: 1000, // 默认1000平方米
  start_date: new Date().toISOString().split('T')[0], // 当前日期
  water_depth: 10, // 田间水层深度(mm)
  land_parameters: {
    p: 3,   // 土壤渗漏量(mm/d)
    raw: 12, // 速效利用水(mm)
    taw: 60  // 总可利用水量(mm)
  },
  crop_growth_parameters: [
    {
      end: 4,     // 生长期结束天数
      hmax: 50,   // 适宜水层上限(mm)
      hmin: 10,   // 适宜水层下限(mm)
      hp: 70,     // 最大蓄雨深度(mm)
      kc: 1.05,   // 作物系数
      lamda: 1,   // 水分胁迫系数
      start: 0    // 生长期开始天数
    }
  ],
  etc: [5, 10, 15, 20, 25], // 7天需水量预测(mm)
  rainfall: [0, 5, 10, 0, 0] // 7天降雨量预测(mm)
}

const tempParams = ref({ ...defaultModelParams })
const modelParams = ref({ ...defaultModelParams })

// 修改重置参数方法
const resetParams = () => {
  // 使用深拷贝确保完全重置
  tempParams.value = JSON.parse(JSON.stringify(defaultModelParams))

  // 重置后更新表单日期为当前日期
  tempParams.value.start_date = new Date().toISOString().split('T')[0]

  // 确保生长期参数正确重置
  tempParams.value.crop_growth_parameters = [{
    end: 4,
    hmax: 50,
    hmin: 10,
    hp: 70,
    kc: 1.05,
    lamda: 1,
    start: 0
  }]

  // 确保需水量和降雨量列表正确重置
  tempParams.value.etc = [5, 10, 15, 20, 25]
  tempParams.value.rainfall = [0, 5, 10, 0, 0]

  // 确保土地参数正确重置
  tempParams.value.land_parameters = {
    p: 3,
    raw: 12,
    taw: 60
  }

  ElMessage.success('参数已重置')
}

// 修改默认数据生成方法
const generateDefaultData = () => {
  const dates = []
  const irrigationValues = []
  const drainageValues = []
  const today = new Date()

  for(let i = 0; i < 7; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    dates.push(date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric'
    }))

    // 生成模拟数据(确保灌溉量和排水量不会同时存在)
    const hasIrrigation = Math.random() > 0.3
    irrigationValues.push(hasIrrigation ? Math.floor(Math.random() * 50 + 150) : 0)
    drainageValues.push(hasIrrigation ? 0 : Math.floor(Math.random() * 30 + 50))
  }

  return {
    labels: dates,
    datasets: [
      {
        label: '灌溉量',
        data: irrigationValues,
        borderColor: 'rgb(147, 51, 234)',
        backgroundColor: 'rgba(147, 51, 234, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: '排水量',
        data: drainageValues,
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  }
}

// 修改概览数据更新方法
const updateOverviewData = () => {
  if (!chartData.value?.datasets?.[0]?.data) return

  const irrigationData = chartData.value.datasets[0].data
  const drainageData = chartData.value.datasets[1].data

  // 今日数据和明日数据
  todayIrrigation.value = Number(irrigationData[0] || 0)
  todayDrainage.value = Number(drainageData[0] || 0)
  tomorrowIrrigation.value = Number(irrigationData[1] || 0)
  tomorrowDrainage.value = Number(drainageData[1] || 0)

  // 计算预计明日灌溉量趋势 (与今日比较)
  if (todayIrrigation.value > 0) {
    const trend = ((tomorrowIrrigation.value - todayIrrigation.value) / todayIrrigation.value * 100)
    irrigationTrend.value = trend.toFixed(1)
  } else if (tomorrowIrrigation.value > 0) {
    irrigationTrend.value = 100
  } else {
    irrigationTrend.value = 0
  }

  // 计算预计明日排水量趋势 (与今日比较)
  if (todayDrainage.value > 0) {
    const trend = ((tomorrowDrainage.value - todayDrainage.value) / todayDrainage.value * 100)
    drainageTrend.value = trend.toFixed(1)
  } else if (tomorrowDrainage.value > 0) {
    drainageTrend.value = 100
  } else {
    drainageTrend.value = 0
  }

  // 计算7日平均值
  averageIrrigation.value = calculateAverage(irrigationData.slice(0, 7))
  averageDrainage.value = calculateAverage(drainageData.slice(0, 7))

  // 7日平均趋势设为0%
  averageTrend.value = 0
  averageDrainageTrend.value = 0
}

// 修改平均值计算辅助方法
const calculateAverage = (values) => {
  if (!values?.length) return 0
  const validValues = values.map(v => Number(v) || 0)
  const sum = validValues.reduce((acc, val) => acc + val, 0)
  return Number((sum / values.length).toFixed(1))
}

// 修改开始预测方法
const startForecast = async () => {
  // 不引入userStore，权限判断等保持原样
  // 如果需要权限判断，可以在这里添加
  if (!checkGuestPermission()) {
    ElMessage({
      type: 'warning',
      message: '游客账号不支持预测功能，请登录后使用',
      duration: 3000
    })
    return
  }

  try {
    isLoading.value = true
    // 在发送请求前转换字段
    const transformedParams = {
      ...modelParams.value,
      crop_growth_parameters: modelParams.value.crop_growth_parameters.map(({ start, end, ...rest }) => ({
        ...rest,
        start_day: start,
        end_day: end
      }))
    }
    const response = await getIrrigationForecast(transformedParams)

    if (response.code === 200) {
      // 处理返回数据
      const data = response.data.map(item => ({
        ...item,
        irrigation_water: convertToVolume(parseFloat(item.irrigation_water.replace('mm','')), modelParams.value.plantArea),
        drainage_water: convertToVolume(parseFloat(item.drainage_water.replace('mm','')), modelParams.value.plantArea)
      }))

      // 更新图表数据
      chartData.value = {
        labels: data.map(item => new Date(item.date).toLocaleDateString('zh-CN')),
        datasets: [
          {
            label: '灌溉量',
            data: data.map(item => item.irrigation_water),
            borderColor: 'rgb(147, 51, 234)',
            backgroundColor: 'rgba(147, 51, 234, 0.1)',
            fill: true,
            tension: 0.4
          },
          {
            label: '排水量',
            data: data.map(item => item.drainage_water),
            borderColor: 'rgb(239, 68, 68)',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            fill: true,
            tension: 0.4
          }
        ]
      }

      // 更新概览数据
      updateOverviewData()
      ElMessage.success('预测完成')
    } else {
      throw new Error(response.msg || '预测失败')
    }
  } catch (error) {
    ElMessage.error(error.message)
  } finally {
    isLoading.value = false
  }
}

// 单位转换: mm/d -> m³
const convertToVolume = (value, area) => {
  // mm/d * m² * 0.001 = m³
  return (value * area * 0.001).toFixed(2)
}

// 参数面板切换
const toggleParamsConfig = () => {
  showParamsConfig.value = !showParamsConfig.value
  // 收起时重置参数
  if (!showParamsConfig.value) {
    resetParams()
  }
}

// 保存参数
const saveParams = () => {
  try {
    // 先进行参数校验
    if (!validateParams(tempParams.value)) {
      return // 校验失败直接返回,不做任何修改
    }

    // 校验通过,保存参数
    modelParams.value = { ...tempParams.value }
    showParamsConfig.value = false
    ElMessage.success('参数保存成功')
  } catch (error) {
    ElMessage.warning(error.message)
  }
}

// 导出报告
const downloadReport = () => {
  if (!chartData.value?.datasets[0]?.data.length) {
    ElMessage.warning('暂无数据可导出')
    return
  }

  const data = chartData.value.labels.map((date, index) => ({
    '日期': date,
    '灌溉量(m³)': chartData.value.datasets[0].data[index],
    '需水量(m³)': chartData.value.datasets[1].data[index]
  }))

  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '灌溉量预测结果')

  const fileName = `灌溉量预测结果_${new Date().toLocaleDateString()}.xlsx`
  XLSX.writeFile(wb, fileName)
}

// 添加需水量数据
const addEtcValue = () => {
  tempParams.value.etc.push(0)
  // 同步更新降雨量列表长度
  if (tempParams.value.etc.length > tempParams.value.rainfall.length) {
    tempParams.value.rainfall.push(0)
  }
}

// 删除需水量数据
const removeEtcValue = (index) => {
  tempParams.value.etc.splice(index, 1)
  // 同步更新降雨量列表长度
  if (tempParams.value.rainfall.length > tempParams.value.etc.length) {
    tempParams.value.rainfall.splice(index, 1)
  }
}

// 添加降雨量数据
const addRainfallValue = () => {
  tempParams.value.rainfall.push(0)
  // 同步更新需水量列表长度
  if (tempParams.value.rainfall.length > tempParams.value.etc.length) {
    tempParams.value.etc.push(0)
  }
}

// 删除降雨量数据
const removeRainfallValue = (index) => {
  tempParams.value.rainfall.splice(index, 1)
  // 同步更新需水量列表长度
  if (tempParams.value.etc.length > tempParams.value.rainfall.length) {
    tempParams.value.etc.splice(index, 1)
  }
}

// 组件挂载时初始化
onMounted(() => {
  chartData.value = generateDefaultData()
  tempParams.value = { ...defaultModelParams }
  modelParams.value = { ...defaultModelParams }

  // 使用默认数据更新概览
  const defaultOverviewData = Array(7).fill(0).map((_, i) => ({
    irrigation_water: `${chartData.value.datasets[0].data[i]}mm`,
    date: chartData.value.labels[i]
  }))
  updateOverviewData(defaultOverviewData)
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
