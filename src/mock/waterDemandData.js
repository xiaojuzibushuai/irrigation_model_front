// 生成未来7天的日期
const generateDates = () => {
  const dates = []
  const today = new Date()
  for (let i = 0; i < 7; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    dates.push(date.toISOString().split('T')[0])
  }
  return dates
}

// 生成随机需水量数据
const generateDemandData = (baseDemand) => {
  return generateDates().map(date => ({
    date,
    demand: +(baseDemand + (Math.random() * 0.1 - 0.05)).toFixed(2) // 在基准值上下浮动5%
  }))
}

// 简化后的模拟数据，只包含乡镇数据
export const MOCK_WATER_DEMAND_DATA = {
  code: 200,
  message: 'success',
  data: {
    '九华乡': {
      parentRegion: '柯城区',
      baseWaterDemand: 0.45,
      weeklyDemand: generateDemandData(0.45),
      cropTypes: ['水稻', '玉米', '蔬菜'],
      warningLevel: 'normal'
    },
    '万田乡': {
      parentRegion: '柯城区',
      baseWaterDemand: 0.38,
      weeklyDemand: generateDemandData(0.38),
      cropTypes: ['水稻', '蔬菜'],
      warningLevel: 'normal'
    },
    '周家乡': {
      parentRegion: '衢江区',
      baseWaterDemand: 0.22,
      weeklyDemand: generateDemandData(0.22),
      cropTypes: ['玉米', '蔬菜'],
      warningLevel: 'normal'
    },
    '云溪乡': {
      parentRegion: '衢江区',
      baseWaterDemand: 0.35,
      weeklyDemand: generateDemandData(0.35),
      cropTypes: ['水稻', '蔬菜'],
      warningLevel: 'normal'
    },
    '浮石街道': {
      parentRegion: '衢江区',
      baseWaterDemand: 0.42,
      weeklyDemand: generateDemandData(0.42),
      cropTypes: ['水稻', '玉米'],
      warningLevel: 'warning'
    },
    '杜泽镇': {
      parentRegion: '衢江区',
      baseWaterDemand: 0.28,
      weeklyDemand: generateDemandData(0.28),
      cropTypes: ['水稻'],
      warningLevel: 'normal'
    },
    '莲花镇': {
      parentRegion: '衢江区',
      baseWaterDemand: 0.25,
      weeklyDemand: generateDemandData(0.25),
      cropTypes: ['玉米'],
      warningLevel: 'normal'
    },
    '高家镇': {
      parentRegion: '衢江区',
      baseWaterDemand: 0.31,
      weeklyDemand: generateDemandData(0.31),
      cropTypes: ['水稻', '蔬菜'],
      warningLevel: 'normal'
    },
    '峡川镇': {
      parentRegion: '衢江区',
      baseWaterDemand: 0.36,
      weeklyDemand: generateDemandData(0.36),
      cropTypes: ['水稻', '玉米'],
      warningLevel: 'normal'
    },
    '横山镇': {
      parentRegion: '龙游县',
      baseWaterDemand: 0.29,
      weeklyDemand: generateDemandData(0.29),
      cropTypes: ['水稻'],
      warningLevel: 'normal'
    },
    '塔石镇': {
      parentRegion: '龙游县',
      baseWaterDemand: 0.41,
      weeklyDemand: generateDemandData(0.41),
      cropTypes: ['水稻', '玉米', '蔬菜'],
      warningLevel: 'critical'
    },
    '石佛乡': {
      parentRegion: '龙游县',
      baseWaterDemand: 0.34,
      weeklyDemand: generateDemandData(0.34),
      cropTypes: ['水稻', '蔬菜'],
      warningLevel: 'normal'
    },
    '小南海镇': {
      parentRegion: '龙游县',
      baseWaterDemand: 0.27,
      weeklyDemand: generateDemandData(0.27),
      cropTypes: ['玉米', '蔬菜'],
      warningLevel: 'normal'
    },
    '模环乡': {
      parentRegion: '龙游县',
      baseWaterDemand: 0.27,
      weeklyDemand: generateDemandData(0.27),
      cropTypes: ['玉米', '蔬菜'],
      warningLevel: 'normal'
    }
  },
  metadata: {
    updateTime: new Date().toISOString(),
    dataSource: 'water-demand-forecast-system',
    forecastPeriod: '7days'
  }
} 