<template>
  <div class="relative w-full h-full">
    <div ref="mapContainer" class="absolute inset-0"></div>
    <!-- 图层控制面板 -->
    <div class="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 z-10">
      <h3 class="text-sm font-medium text-gray-900 mb-2">图层控制</h3>
      <div class="space-y-2">
        <label class="flex items-center">
          <input
            type="checkbox"
            v-model="showIrrigationArea"
            class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span class="ml-2 text-sm text-gray-700">灌溉区域</span>
        </label>
        <label class="flex items-center">
          <input
            type="checkbox"
            v-model="showWaterSystem"
            class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span class="ml-2 text-sm text-gray-700">渠系分布</span>
        </label>
      </div>
    </div>

    <!-- 数据面板 -->
    <div class="absolute left-4 top-4 bg-white rounded-lg shadow-lg p-4 z-10 w-72">
      <h3 class="text-sm font-medium text-gray-900 mb-3">区域信息</h3>
      <div class="space-y-3">
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-500">总灌溉面积</span>
          <span class="text-sm font-medium text-gray-900">2,458.6 公顷</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-500">渠系总长度</span>
          <span class="text-sm font-medium text-gray-900">156.8 公里</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-500">在线传感器</span>
          <span class="text-sm font-medium text-gray-900">128 个</span>
        </div>
      </div>
      <div class="mt-4">
        <div class="text-sm font-medium text-gray-900 mb-2">实时监测</div>
        <div class="grid grid-cols-2 gap-2">
          <div class="bg-blue-50 p-2 rounded">
            <div class="text-xs text-blue-600">平均土壤湿度</div>
            <div class="text-lg font-semibold text-blue-700">32.5%</div>
          </div>
          <div class="bg-green-50 p-2 rounded">
            <div class="text-xs text-green-600">今日灌溉量</div>
            <div class="text-lg font-semibold text-green-700">2.8mm</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 图例 -->
    <div class="absolute left-4 bottom-4 bg-white rounded-lg shadow-lg p-4 z-10">
      <h3 class="text-sm font-medium text-gray-900 mb-2">图例</h3>
      <div class="space-y-2">
        <div class="flex items-center">
          <div class="w-4 h-4 bg-blue-200 rounded mr-2"></div>
          <span class="text-sm text-gray-700">灌溉区域</span>
        </div>
        <div class="flex items-center">
          <div class="w-4 h-4 bg-blue-500 rounded mr-2"></div>
          <span class="text-sm text-gray-700">渠系</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AMapLoader from '@amap/amap-jsapi-loader'

const mapContainer = ref(null)
let map = null

const showIrrigationArea = ref(true)
const showWaterSystem = ref(true)

// 初始化地图
const initMap = async () => {
  const AMap = await AMapLoader.load({
    key: '1c1b77fae2e59f0df4e8800c9d8f7dc4',  // 测试用key
    version: '2.0',
    plugins: ['AMap.Scale', 'AMap.ToolBar', 'AMap.MapType']
  })

  map = new AMap.Map(mapContainer.value, {
    zoom: 13,
    center: [116.397428, 39.90923],  // 北京天安门坐标
    mapStyle: 'amap://styles/whitesmoke'
  })

  // 添加基础控件
  map.addControl(new AMap.Scale())
  map.addControl(new AMap.ToolBar())
  map.addControl(new AMap.MapType())
}

onMounted(() => {
  initMap()
})
</script> 