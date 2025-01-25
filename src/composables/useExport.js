import { ref } from 'vue'
import * as XLSX from 'xlsx'

export function useExport() {
  const exportProgress = ref(0)
  const isExporting = ref(false)

  const exportToExcel = async (data, options = {}) => {
    try {
      isExporting.value = true
      exportProgress.value = 0

      const {
        fileName = 'export.xlsx',
        sheetName = 'Sheet1',
        columns = []
      } = options

      // 处理数据
      const processedData = data.map(item => {
        const row = {}
        columns.forEach(col => {
          row[col.title] = item[col.key]
        })
        return row
      })

      // 创建工作簿
      const wb = XLSX.utils.book_new()
      const ws = XLSX.utils.json_to_sheet(processedData)

      // 添加工作表
      XLSX.utils.book_append_sheet(wb, ws, sheetName)

      // 模拟进度
      await simulateProgress()

      // 导出文件
      XLSX.writeFile(wb, fileName)

      exportProgress.value = 100
      return true
    } catch (error) {
      console.error('Export failed:', error)
      throw error
    } finally {
      setTimeout(() => {
        isExporting.value = false
        exportProgress.value = 0
      }, 1000)
    }
  }

  const simulateProgress = async () => {
    const steps = 5
    const interval = 200
    for (let i = 1; i <= steps; i++) {
      await new Promise(resolve => setTimeout(resolve, interval))
      exportProgress.value = (i / steps) * 90
    }
  }

  return {
    exportProgress,
    isExporting,
    exportToExcel
  }
} 