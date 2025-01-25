import { onMounted, onUnmounted, ref } from 'vue'
import Chart from 'chart.js/auto'

export function useChart(options = {}) {
  const chartRef = ref(null)
  let chart = null

  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index'
    },
    animations: {
      tension: {
        duration: 1000,
        easing: 'linear'
      }
    },
    transitions: {
      show: {
        animations: {
          x: { from: 0 },
          y: { from: 0 }
        }
      }
    },
    plugins: {
      legend: {
        position: 'top'
      },
      tooltip: {
        enabled: true,
        mode: 'index',
        intersect: false
      }
    }
  }

  const initChart = (data) => {
    if (!chartRef.value) return

    if (chart) {
      chart.destroy()
    }

    const ctx = chartRef.value.getContext('2d')
    chart = new Chart(ctx, {
      ...options,
      options: {
        ...defaultOptions,
        ...options.options
      },
      data
    })
  }

  const updateChart = (data) => {
    if (!chart) return

    chart.data = data
    chart.update('active')
  }

  onMounted(() => {
    if (options.data) {
      initChart(options.data)
    }
  })

  onUnmounted(() => {
    if (chart) {
      chart.destroy()
    }
  })

  return {
    chartRef,
    initChart,
    updateChart
  }
} 