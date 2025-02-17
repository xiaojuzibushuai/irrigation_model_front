<template>
  <div class="container mx-auto px-4 py-8">
    <!-- 面包屑导航 -->
    <breadcrumb-nav :items="breadcrumbs" class="mb-6" />

    <div class="space-y-8">
      <!-- 页面标题 -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <lightning-bolt-icon class="h-8 w-8 text-amber-600 mr-3" />
            <h1 class="text-2xl font-bold text-gray-900">智能灌溉决策</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button
              @click="startAnalysis"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-amber-600 bg-amber-50 rounded-lg hover:bg-amber-100"
              :disabled="isLoading"
            >
              <refresh-icon v-if="isLoading" class="animate-spin h-4 w-4 mr-2" />
              <lightning-bolt-icon v-else class="h-4 w-4 mr-2" />
              {{ isLoading ? '分析中...' : '开始分析' }}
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

      <!-- 参数配置面板 -->
      <div v-show="showParamsConfig" class="bg-gradient-to-br from-white to-amber-50 rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-medium bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent">
            决策参数配置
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
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-amber-600 bg-amber-50 rounded-lg hover:bg-amber-100"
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
            <h3 class="text-lg font-medium bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent mb-3">
              基本设置
            </h3>
            <div class="grid grid-cols-2 gap-4">
              <!-- 决策日期 -->
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  决策日期 (date)
                </label>
                <input 
                  type="date"
                  v-model="tempParams.decision_date"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              <!-- 城市天气代码 -->
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  城市天气代码 (cityWeatherCode)
                </label>
                <input 
                  type="text"
                  v-model="tempParams.city_weather_code"
                  placeholder="如：101010100"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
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
                  v-model="tempParams.plant_area"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              <!-- 作物类型 -->
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  作物类型 (cropType)
                </label>
                <select
                  v-model="tempParams.crop_type"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                >
                  <option value="EarlyRice">早稻</option>
                  <option value="LateRice">晚稻</option>
                  <option value="Wheat">小麦</option>
                  <option value="Corn">玉米</option>
                </select>
              </div>

              <!-- 田间水层深度 -->
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  田间水层深度
                  <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                </label>
                <input 
                  type="number"
                  v-model="tempParams.water_depth"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          <!-- 土壤和作物参数 -->
          <div>
            <h3 class="text-lg font-medium bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent mb-3">
              土壤和作物参数
            </h3>
            <div class="grid grid-cols-3 gap-4">
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  适宜水层上限
                  <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                </label>
                <input 
                  type="number"
                  v-model="tempParams.fixed_parameters.hmax"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  适宜水层下限
                  <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                </label>
                <input 
                  type="number"
                  v-model="tempParams.fixed_parameters.hmin"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  水分胁迫系数
                  <span class="ml-1 text-gray-400 text-xs">(0.001)</span>
                </label>
                <input 
                  type="number"
                  v-model="tempParams.fixed_parameters.lamda"
                  step="0.001"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  速效利用水
                  <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                </label>
                <input 
                  type="number"
                  v-model="tempParams.fixed_parameters.raw"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              <div class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  总可利用水量
                  <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                </label>
                <input 
                  type="number"
                  v-model="tempParams.fixed_parameters.taw"
                  class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          <!-- 降雨量数据 -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-lg font-medium bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent">
                降雨量预测数据
              </h3>
              <button
                @click="addRainfallValue"
                class="inline-flex items-center px-2 py-1 text-sm text-amber-600 hover:text-amber-700"
                :disabled="tempParams.rainfall.length >= 10"
              >
                <plus-icon class="h-4 w-4 mr-1" />
                添加数据
              </button>
            </div>
            <div class="grid grid-cols-5 gap-4">
              <div v-for="(value, index) in tempParams.rainfall" :key="index" class="relative group">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  第{{ index + 1 }}天
                  <span class="ml-1 text-gray-400 text-xs">(mm)</span>
                </label>
                <div class="relative">
                  <input 
                    type="number"
                    v-model="tempParams.rainfall[index]"
                    class="block w-full px-3 py-2 bg-white bg-opacity-80 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                  <button
                    v-if="tempParams.rainfall.length > 7 && index >= 7"
                    @click="removeRainfallValue(index)"
                    class="absolute right-0 top-0 -mt-6 -mr-2 text-red-500 hover:text-red-700"
                    title="删除"
                  >
                    <x-circle-icon class="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 未开始分析时的展示内容 -->
      <div v-if="!decisionResult" class="space-y-6">
        <div class="bg-white rounded-xl shadow-lg p-8 text-center">
          <div class="flex flex-col items-center space-y-4">
            <lightning-bolt-icon class="h-16 w-16 text-amber-500 animate-pulse" />
            <h2 class="text-2xl font-bold text-gray-900">智能灌溉决策系统</h2>
            <p class="text-gray-500 max-w-xl">
              基于气象数据和作物生长特性,为您提供精准的灌溉建议。
              请配置参数并点击"开始分析"开始决策。
            </p>
          </div>
          
          <!-- 功能特点展示 -->
          <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="p-6 bg-amber-50 rounded-lg">
              <cloud-icon class="h-8 w-8 text-amber-600 mb-4" />
              <h3 class="text-lg font-medium text-gray-900 mb-2">气象预测</h3>
              <p class="text-sm text-gray-500">整合7天降雨量预测数据</p>
            </div>
            
            <div class="p-6 bg-blue-50 rounded-lg">
              <beaker-icon class="h-8 w-8 text-blue-600 mb-4" />
              <h3 class="text-lg font-medium text-gray-900 mb-2">土壤监测</h3>
              <p class="text-sm text-gray-500">实时监测土壤墒情状况</p>
            </div>
            
            <div class="p-6 bg-emerald-50 rounded-lg">
              <chart-bar-icon class="h-8 w-8 text-emerald-600 mb-4" />
              <h3 class="text-lg font-medium text-gray-900 mb-2">智能决策</h3>
              <p class="text-sm text-gray-500">提供精准灌溉量建议</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 决策结果展示 -->
      <div v-if="decisionResult" class="space-y-6">
        <!-- 决策卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- 灌溉建议卡片 -->
          <div class="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-500 animate-fade-in-up">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center">
                <lightning-bolt-icon class="h-6 w-6 text-amber-600 mr-2" />
                <h3 class="text-lg font-medium text-gray-900">灌溉决策建议</h3>
              </div>
              <span class="px-3 py-1 text-sm font-medium rounded-full"
                :class="decisionResult.decision.includes('不') ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'"
              >
                {{ decisionResult.decision }}
              </span>
            </div>
            <div class="mt-4 space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-500">预报日期</span>
                <span class="text-sm font-medium text-gray-900">{{ decisionResult.date }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-500">单位灌溉量</span>
                <span class="text-sm font-medium text-gray-900">{{ decisionResult.irrigation_water }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-500">总灌溉量</span>
                <span class="text-lg font-semibold text-amber-600">
                  {{ calculateTotalIrrigation(decisionResult.irrigation_water, modelParams.plant_area) }}
                </span>
              </div>
            </div>
          </div>

          <!-- 决策依据卡片 -->
          <div class="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-500 animate-fade-in-up delay-100">
            <div class="flex items-center mb-4">
              <information-circle-icon class="h-6 w-6 text-blue-600 mr-2" />
              <h3 class="text-lg font-medium text-gray-900">决策依据</h3>
            </div>
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-500">作物类型</span>
                <span class="text-sm font-medium text-gray-900">{{ getCropTypeName(modelParams.crop_type) }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-500">土壤含水量</span>
                <span class="text-sm font-medium text-gray-900">{{ modelParams.water_depth }}mm</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-500">预测总降雨量</span>
                <span class="text-sm font-medium text-gray-900">{{ getTotalRainfall() }}mm</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 趋势图表 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- 降雨量预测趋势 -->
          <div class="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-500 animate-fade-in-up delay-200">
            <div class="flex items-center mb-4">
              <cloud-icon class="h-6 w-6 text-blue-600 mr-2" />
              <h3 class="text-lg font-medium text-gray-900">未来降雨量预测</h3>
            </div>
            <div class="h-64">
              <chart-container
                :data="rainfallChartData"
                :options="rainfallChartOptions"
                :loading="isLoading"
              />
            </div>
          </div>

          <!-- 灌溉建议趋势 -->
          <div class="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-500 animate-fade-in-up delay-300">
            <div class="flex items-center mb-4">
              <chart-bar-icon class="h-6 w-6 text-violet-600 mr-2" />
              <h3 class="text-lg font-medium text-gray-900">历史灌溉量趋势</h3>
            </div>
            <div class="h-64">
              <chart-container
                :data="irrigationHistoryChartData"
                :options="irrigationChartOptions"
                :loading="isLoading"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 修改智能体思考动画遮罩层 -->
    <transition
      enter-active-class="ease-out duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isThinking" class="fixed inset-0 bg-gray-900/70 backdrop-blur-sm z-50 flex items-center justify-center">
        <div class="relative w-80 h-80">
          <!-- 外层光环 -->
          <div class="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 animate-pulse"></div>
          
          <!-- 大脑轮廓 -->
          <div class="absolute inset-4 bg-gradient-to-b from-cyan-100/10 to-blue-100/10 rounded-[40%] backdrop-blur-xl border border-cyan-200/30 shadow-lg">
            <!-- 神经网络连接线 -->
            <div class="absolute inset-0">
              <svg class="w-full h-full" viewBox="0 0 100 100">
                <g class="animate-pulse">
                  <path d="M20,50 Q50,20 80,50" class="stroke-cyan-300/30" fill="none" stroke-width="0.5"/>
                  <path d="M20,60 Q50,90 80,60" class="stroke-blue-300/30" fill="none" stroke-width="0.5"/>
                  <path d="M40,30 Q50,50 60,30" class="stroke-cyan-400/30" fill="none" stroke-width="0.5"/>
                  <path d="M40,70 Q50,50 60,70" class="stroke-blue-400/30" fill="none" stroke-width="0.5"/>
                </g>
                <!-- 添加动态节点 -->
                <circle cx="50" cy="50" r="2" class="fill-cyan-400 animate-ping"/>
                <circle cx="30" cy="40" r="1.5" class="fill-blue-400 animate-ping" style="animation-delay: 0.2s"/>
                <circle cx="70" cy="40" r="1.5" class="fill-cyan-400 animate-ping" style="animation-delay: 0.4s"/>
                <circle cx="40" cy="70" r="1.5" class="fill-blue-400 animate-ping" style="animation-delay: 0.6s"/>
                <circle cx="60" cy="70" r="1.5" class="fill-cyan-400 animate-ping" style="animation-delay: 0.8s"/>
              </svg>
            </div>
          </div>

          <!-- 中心内容 -->
          <div class="absolute inset-8 flex flex-col items-center justify-center text-center space-y-4">
            <!-- 大脑图标 -->
            <div class="relative">
              <div class="absolute inset-0 rounded-full bg-cyan-500/20 animate-pulse"></div>
              <svg class="w-16 h-16 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" 
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <!-- 思维波纹 -->
              <div class="absolute -inset-4 border-2 border-cyan-500/30 rounded-full animate-[brain-wave_3s_ease-out_infinite]"></div>
            </div>
            
            <!-- 文字提示 -->
            <div>
              <h3 class="text-xl font-semibold text-cyan-100 mb-2">AI 智能分析中</h3>
              <p class="text-cyan-200 text-sm">正在进行多维度数据建模...</p>
            </div>

            <!-- 进度指示器 -->
            <div class="flex space-x-2">
              <div class="w-2 h-2 rounded-full bg-cyan-400 animate-[thinking_1.5s_ease-in-out_infinite]" style="animation-delay: 0s"></div>
              <div class="w-2 h-2 rounded-full bg-cyan-400 animate-[thinking_1.5s_ease-in-out_infinite]" style="animation-delay: 0.2s"></div>
              <div class="w-2 h-2 rounded-full bg-cyan-400 animate-[thinking_1.5s_ease-in-out_infinite]" style="animation-delay: 0.4s"></div>
            </div>
          </div>

          <!-- 外围粒子效果 -->
          <div class="particle-container absolute inset-0">
            <div v-for="i in 8" :key="i" 
              class="particle absolute w-1 h-1 rounded-full bg-cyan-400/50"
              :style="`animation: particle-float-${i} 4s ease-in-out infinite; left: ${Math.random() * 100}%; top: ${Math.random() * 100}%;`"
            ></div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { 
  LightningBoltIcon,
  RefreshIcon, 
  CogIcon,
  DocumentDownloadIcon,
  InformationCircleIcon,
  PlusIcon, 
  XCircleIcon,
  SaveIcon,
  BeakerIcon,
  CloudIcon,
  ChartBarIcon
} from '@heroicons/vue/outline'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import { getIrrigationDecision, checkGuestPermission, GUEST_MESSAGES } from '@/api/auth'
import * as XLSX from 'xlsx'

// 状态定义
const isLoading = ref(false)
const showParamsConfig = ref(false)
const decisionResult = ref(null)
const isThinking = ref(false)

// 表单数据
const formData = reactive({
  soil_water: 30,
  field_capacity: 50,
  wilting_point: 10,
  crop_type: 'wheat',
  growth_stage: 'middle'
})

// 面包屑导航
const breadcrumbs = [
  { name: '首页', path: '/' },
  { name: '灌溉决策', path: '/irrigation-decision' }
]

// 添加默认的游客展示数据
const guestDemoResponse = {
  city_weather_code: "101010100", 
  date: new Date().toISOString().split('T')[0],
  decision: "建议不灌溉",
  irrigation_water: "0mm/d"
}

// 默认参数结构
const defaultModelParams = {
  decision_date: new Date().toISOString().split('T')[0],
  city_weather_code: "101010100",
  crop_type: "EarlyRice",
  plant_area: 100, // 种植面积(亩)
  water_depth: 10,
  rainfall: [0, 5, 10, 0, 0, 20, 14],
  fixed_parameters: {
    hmax: 50,
    hmin: 10,
    lamda: 0.818,
    raw: 12,
    taw: 60
  }
}

// 参数控制
const tempParams = ref({ ...defaultModelParams })
const modelParams = ref({ ...defaultModelParams })

// 重置参数
const resetParams = () => {
  tempParams.value = JSON.parse(JSON.stringify(defaultModelParams))
  ElMessage.success('参数已重置')
}

// 保存参数
const saveParams = () => {
  if (validateParams()) {
    modelParams.value = JSON.parse(JSON.stringify(tempParams.value))
    showParamsConfig.value = false
    ElMessage.success('参数已保存')
  }
}

// 参数验证
const validateParams = () => {
  try {
    // 必填项验证
    if (!tempParams.value.city_weather_code) {
      throw new Error('请输入城市天气代码')
    }
    if (!tempParams.value.crop_type) {
      throw new Error('请选择作物类型')
    }
    if (!tempParams.value.plant_area || tempParams.value.plant_area <= 0) {
      throw new Error('请输入有效的种植面积')
    }
    if (tempParams.value.water_depth < 0) {
      throw new Error('田间水层深度不能为负数')
    }

    // 降雨量验证
    if (tempParams.value.rainfall.length !== 7) {
      throw new Error('请输入7天的降雨量数据')
    }
    if (tempParams.value.rainfall.some(v => v < 0)) {
      throw new Error('降雨量不能为负数')
    }

    // 固定参数验证
    const { hmax, hmin, lamda, raw, taw } = tempParams.value.fixed_parameters
    if (hmax <= hmin) {
      throw new Error('适宜水层上限必须大于下限')
    }
    if (lamda <= 0 || lamda > 1) {
      throw new Error('水分胁迫系数必须在0-1之间')
    }
    if (raw <= 0) {
      throw new Error('速效利用水必须大于0')
    }
    if (taw <= raw) {
      throw new Error('总可利用水量必须大于速效利用水')
    }

    return true
  } catch (error) {
    ElMessage.warning(error.message)
    return false
  }
}

// 开始分析
const startAnalysis = async () => {
  if (!checkGuestPermission()) {
    ElMessage({
      type: 'warning',
      message: GUEST_MESSAGES.decision,
      duration: 3000
    })
    
    try {
      if (!validateParams()) return
      
      isLoading.value = true
      isThinking.value = true // 显示思考动画
      
      // 游客模式下模拟请求延迟
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // 使用演示数据
      decisionResult.value = guestDemoResponse
      ElMessage.success('分析完成')
    } catch (error) {
      ElMessage.error(error.message || '分析失败')
    } finally {
      isLoading.value = false
      isThinking.value = false
    }
    return
  }
  
  // 正常用户的分析逻辑
  try {
    if (!validateParams()) return
    
    isLoading.value = true
    isThinking.value = true
    
    const response = await getIrrigationDecision(modelParams.value)
    
    if (response.code === 200) {
      await new Promise(resolve => setTimeout(resolve, 1500))
      decisionResult.value = response.data
      ElMessage.success('分析完成')
    } else {
      throw new Error(response.msg || '分析失败')
    }
  } catch (error) {
    ElMessage.error(error.message || '分析失败')
  } finally {
    isLoading.value = false
    isThinking.value = false
  }
}

// 作物类型映射
const cropTypeMap = {
  'EarlyRice': '早稻',
  'LateRice': '晚稻',
  'Wheat': '小麦',
  'Corn': '玉米'
}

// 获取作物类型名称
const getCropTypeName = (type) => {
  return cropTypeMap[type] || type
}

// 计算总降雨量
const getTotalRainfall = () => {
  return modelParams.value.rainfall.reduce((sum, val) => sum + val, 0)
}

// 导出报告
const downloadReport = () => {
  if (!decisionResult.value) {
    ElMessage.warning('暂无数据可导出')
    return
  }

  const data = [
    {
      '预报日期': decisionResult.value.date,
      '灌溉建议': decisionResult.value.decision,
      '建议灌溉量': decisionResult.value.irrigation_water,
      '作物类型': getCropTypeName(modelParams.value.crop_type),
      '土壤含水量': `${modelParams.value.water_depth}mm`,
      '预测降雨量': `${getTotalRainfall()}mm/周`
    }
  ]

  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '灌溉决策报告')
  
  const fileName = `灌溉决策报告_${new Date().toLocaleDateString()}.xlsx`
  XLSX.writeFile(wb, fileName)
}

// 切换参数配置
const toggleParamsConfig = () => {
  showParamsConfig.value = !showParamsConfig.value
  // 收起时重置参数
  if (!showParamsConfig.value) {
    resetParams()
  }
}

// 添加降雨量数据
const addRainfallValue = () => {
  if (tempParams.value.rainfall.length < 10) {
    tempParams.value.rainfall.push(0)
  } else {
    ElMessage.warning('最多只能添加10天的降雨量数据')
  }
}

// 删除降雨量数据
const removeRainfallValue = (index) => {
  if (tempParams.value.rainfall.length <= 7) {
    ElMessage.warning('至少需要保留7天的降雨量数据')
    return
  }
  tempParams.value.rainfall.splice(index, 1)
}

// 格式化日期函数
const formatDate = (date) => {
  return date.toLocaleDateString('zh-CN', { 
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  }).replace(/\//g, '-')
}

// 修改图表配置,为不同图表设置不同的配置
const rainfallChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    duration: 1000,
    easing: 'easeInOutQuart'
  },
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      mode: 'index',
      intersect: false,
      backgroundColor: 'rgba(17, 24, 39, 0.95)',
      titleFont: { size: 14 },
      bodyFont: { size: 12 },
      callbacks: {
        title: (tooltipItems) => {
          return tooltipItems[0].label
        },
        label: (context) => {
          return `降雨量: ${context.parsed.y}mm`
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
      title: {
        display: true,
        text: '降雨量 (mm)',
        font: {
          size: 12,
          weight: 'bold'
        }
      }
    },
    x: {
      grid: { display: false },
      title: {
        display: true,
        text: '日期',
        font: {
          size: 12,
          weight: 'bold'
        }
      }
    }
  }
}

const irrigationChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    duration: 1000,
    easing: 'easeInOutQuart'
  },
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      mode: 'index',
      intersect: false,
      backgroundColor: 'rgba(17, 24, 39, 0.95)',
      titleFont: { size: 14 },
      bodyFont: { size: 12 },
      callbacks: {
        title: (tooltipItems) => {
          return tooltipItems[0].label
        },
        label: (context) => {
          return `灌溉量: ${context.parsed.y}m³`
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
      title: {
        display: true,
        text: '灌溉量 (m³)',
        font: {
          size: 12,
          weight: 'bold'
        }
      }
    },
    x: {
      grid: { display: false },
      title: {
        display: true,
        text: '日期',
        font: {
          size: 12,
          weight: 'bold'
        }
      }
    }
  }
}

// 修改历史灌溉趋势数据生成方法,直接生成立方米单位的数据
const generateHistoryData = () => {
  const data = []
  const endDate = new Date(modelParams.value.decision_date)
  
  for (let i = 3; i >= 1; i--) {
    const date = new Date(endDate)
    date.setDate(date.getDate() - i)
    // 生成200-300之间的随机数作为立方米单位的灌溉量
    const irrigationVolume = Math.floor(Math.random() * 100 + 200)
    data.push({
      date: formatDate(date),
      value: irrigationVolume
    })
  }
  return data
}

// 降雨量预测趋势图表数据
const rainfallChartData = computed(() => {
  if (!modelParams.value.decision_date) return null
  
  const startDate = new Date(modelParams.value.decision_date)
  const labels = modelParams.value.rainfall.map((_, index) => {
    const date = new Date(startDate)
    date.setDate(startDate.getDate() + index)
    return formatDate(date)
  })

  return {
    labels,
    datasets: [{
      label: '降雨量',
      data: modelParams.value.rainfall,
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.4
    }]
  }
})

// 在图表容器中使用对应的配置
const irrigationHistoryChartData = computed(() => {
  const historyData = generateHistoryData()
  return {
    labels: historyData.map(item => item.date),
    datasets: [{
      label: '历史灌溉量',
      data: historyData.map(item => item.value),
      borderColor: 'rgb(139, 92, 246)',
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      fill: true,
      tension: 0.4
    }]
  }
})

// 添加动画类
const style = document.createElement('style')
style.textContent = `
  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.5s ease-out forwards;
  }
`
document.head.appendChild(style)

const calculateTotalIrrigation = (irrigationWater, plantArea) => {
  const amount = parseFloat(irrigationWater.replace('mm/d', ''))
  if (isNaN(amount)) return '0m³'
  const totalAmount = (amount * plantArea * 0.001).toFixed(2) // 转换为立方米
  return `${totalAmount}m³`
}
</script>

<style scoped>
/* 大脑波纹动画 */
@keyframes brain-wave {
  0% {
    transform: scale(0.8);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.4;
  }
  100% {
    transform: scale(0.8);
    opacity: 0.8;
  }
}

/* 思考动画 */
@keyframes thinking {
  0%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.2);
    opacity: 1;
  }
}

/* 粒子漂浮动画 */
@keyframes particle-float-1 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(10px, -10px); } }
@keyframes particle-float-2 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-15px, 10px); } }
@keyframes particle-float-3 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(15px, 15px); } }
@keyframes particle-float-4 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-10px, -15px); } }
@keyframes particle-float-5 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(12px, 12px); } }
@keyframes particle-float-6 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-8px, 8px); } }
@keyframes particle-float-7 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(8px, -12px); } }
@keyframes particle-float-8 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-12px, -8px); } }

/* 确保动画层级最高 */
.z-50 {
  z-index: 9999;
}
</style> 