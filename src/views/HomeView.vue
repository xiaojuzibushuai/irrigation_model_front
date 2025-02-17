<script setup>
// ... 其他导入保持不变
import { checkGuestPermission } from '@/api/auth'
import { ElMessage } from 'element-plus'

// 模拟数据
const mockData = {
  irrigationArea: '示范区A',
  totalWaterDemand: 245.8,
  totalIrrigation: 198.6,
  waterDemand: [4.2, 5.1, 5.8, 6.2, 5.9, 5.2, 4.8],
  waterInflow: [0.2, 0.3, 0.25, 0.28, 0.22, 0.24, 0.26],
  irrigation: [3.8, 4.2, 4.5, 4.8, 4.6, 4.2, 4.0]
}

// 状态
const isLoading = ref(false)
const irrigationArea = ref(mockData.irrigationArea)
const totalWaterDemand = ref(mockData.totalWaterDemand)
const totalIrrigation = ref(mockData.totalIrrigation)

// 图表数据
const waterDemandChartData = computed(() => ({
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  datasets: [{
    label: '需水量',
    data: mockData.waterDemand,
    borderColor: 'rgb(59, 130, 246)',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    fill: true,
    tension: 0.4
  }]
}))

const waterInflowChartData = computed(() => ({
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  datasets: [{
    label: '来水量',
    data: mockData.waterInflow,
    borderColor: 'rgb(79, 70, 229)',
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    fill: true,
    tension: 0.4
  }]
}))

const irrigationChartData = computed(() => ({
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  datasets: [{
    label: '灌溉量',
    data: mockData.irrigation,
    borderColor: 'rgb(16, 185, 129)',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    fill: true,
    tension: 0.4
  }]
}))

// 模拟加载效果
onMounted(() => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
  }, 1000)
})

// 修改需要权限的操作函数
const handleOperation = async () => {
  if (!checkGuestPermission()) {
    ElMessage({
      type: 'warning',
      message: '游客账号权限受限，请登录后使用完整功能',
      duration: 3000
    })
    return
  }
  
  // 原有的操作逻辑...
}
</script>

<!-- 模板部分保持不变 -->
<template>
  <!-- 可以选择性地禁用或隐藏某些按钮 -->
  <button 
    @click="handleOperation"
    :class="{ 'opacity-50 cursor-not-allowed': !checkGuestPermission() }"
  >
    开始分析
  </button>
</template> 