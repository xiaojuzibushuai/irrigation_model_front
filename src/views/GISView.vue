<template>

<!-- 统一的父容器，确保所有元素相对它定位 -->
<div class="relative w-full h-screen overflow-hidden">
  <!-- 添加 overflow-hidden 到根容器 -->
  <div class="w-full h-screen overflow-hidden">
    <!-- 地图容器 -->
    <div class="relative w-full h-full transition-all duration-500"
         :class="{ 'pr-[400px]': showPanel }">
      <!-- 3D 场景容器 -->
      <canvas ref="threeCanvas" class="w-full h-full"></canvas>
      
      <!-- 地图标题 -->
      <div class="page-title">
        <h1>
          <span class="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            铜山源灌区水资源智能调度需水预测
          </span>
        </h1>
      </div>
      
      <!-- 恢复作物配置按钮原来的样式
      <button v-if="!showPanel"
      :style="{ right: '80px',top:'38px' }"
              class="absolute p-4 rounded-xl bg-gradient-to-r from-cyan-500/80 to-blue-500/80 
                     backdrop-blur-md hover:from-cyan-400 hover:to-blue-400 
                     transition-all duration-300 shadow-lg hover:shadow-cyan-500/25
                     flex items-center gap-2 z-40"
              @click="showPanel = true">
        <el-icon class="text-white text-xl">
          <Setting />
        </el-icon>
        <span class="text-white text-sm font-medium">作物配置</span>
      </button> -->
    </div>

    <!-- 作物筛选面板 -->
    <Transition
      enter-active-class="transition-all duration-500 ease-out"
      leave-active-class="transition-all duration-500 ease-in"
      enter-from-class="translate-x-full"
      leave-to-class="translate-x-full"
    >
      <div v-show="showPanel" 
      class="crop-panel">
           <!-- class="absolute right-6 top-24 bottom-6 w-[360px] transform z-50 
                  bg-black/20 backdrop-blur-md rounded-xl border border-white/10"> -->
        <!-- 面板内容 -->
        <div class="relative h-full flex flex-col">
          <!-- 可滚动的内容区域 -->
          <div class="flex-1 overflow-y-auto scrollbar-thin p-6 relative">
            <!-- 作物选择区域 -->
            <div class="mb-8">
              <div class="flex items-center justify-between mb-3">
                <h3 class="text-sm text-white/60">选择作物类型</h3>
                <div class="flex items-center gap-2">
                  <span class="text-xs text-white/40">
                    已选 {{ selectedCrops.length }}/10
                  </span>
                  <button class="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white/60"
                          @click="showPanel = false">
                    <el-icon><Close /></el-icon>
                  </button>
                </div>
              </div>
              
              <!-- 作物选择网格 -->
              <div class="grid grid-cols-3 gap-2">
                <button v-for="crop in availableCrops" 
                        :key="crop.value"
                        :disabled="selectedCrops.length >= 10 && !selectedCrops.includes(crop.value)"
                        class="relative group p-3 rounded-lg border transition-all duration-300
                               hover:scale-105 hover:shadow-lg"
              :class="[
                          selectedCrops.includes(crop.value)
                            ? 'border-cyan-500/50 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 shadow-cyan-500/25' 
                            : 'border-white/10 hover:bg-white/10',
                          selectedCrops.length >= 10 && !selectedCrops.includes(crop.value)
                            ? 'opacity-50 cursor-not-allowed'
                            : ''
                        ]"
                        @click="toggleCrop(crop)">
                  <!-- 作物图标和名称布局优化 -->
                  <div class="flex flex-col items-center">
                    <div class="text-2xl mb-1 transform transition-transform group-hover:scale-110">
                      {{ crop.icon }}
                    </div>
                    <div class="text-xs font-medium text-white">{{ crop.label }}</div>
                  </div>
                  
                  <!-- 选中状态指示器 -->
                  <div class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-500 transform scale-0 transition-transform duration-300"
                       :class="{ 'scale-100': selectedCrops.includes(crop.value) }"></div>
            </button>
          </div>
        </div>
            
            <!-- 已选作物面积设置 -->
            <div class="space-y-4">
              <TransitionGroup
                enter-active-class="transition-all duration-300 ease-out"
                enter-from-class="opacity-0 -translate-y-4"
                leave-active-class="transition-all duration-300 ease-in"
                leave-to-class="opacity-0 translate-y-4"
              >
                <div v-for="crop in selectedCropDetails" 
                     :key="crop.value"
                     class="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2">
                      <span class="text-xl">{{ crop.icon }}</span>
                      <span class="text-sm text-white/90">{{ crop.label }}</span>
                    </div>
                    <button class="p-1 hover:bg-white/10 rounded-full transition-colors"
                            @click="removeCrop(crop)">
                      <el-icon class="text-white/60"><Close /></el-icon>
            </button>
          </div>
                  
                  <!-- 面积输入 -->
                  <div class="flex items-center gap-4">
                    <div class="flex-1">
                      <el-slider
                        v-model="cropAreas[crop.value]"
                        :min="0"
                        :max="2000"
                        :step="10"
                        :show-tooltip="false"
                        @input="updateWaterDemand"
                      />
        </div>
                    <div class="w-32 flex-shrink-0">
                      <el-input-number
                        v-model="cropAreas[crop.value]"
                        :min="0"
                        :max="2000"
                        :step="10"
                        size="small"
                        class="w-full"
                        @change="updateWaterDemand"
                      >
                        <template #suffix>亩</template>
                      </el-input-number>
                    </div>
                  </div>
                </div>
              </TransitionGroup>
            </div>

          </div>

          <!-- 固定的底部按钮 -->
          <div class="flex-none px-6 py-4">
            <button class="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 
                         hover:from-cyan-400 hover:to-blue-400 transition-colors font-medium
                         shadow-lg hover:shadow-cyan-500/25"
                    @click="applyChanges">
              应用更改
          </button>
        </div>
      </div>
    </div>
    </Transition>

    <!-- 数据面板 -->
    <div v-if="selectedTownship" 
      class="township-detail-panel"
>         <!-- class="absolute w-[360px]
                bg-black/40 backdrop-blur-lg rounded-xl border border-cyan-500/30 
                shadow-lg shadow-black/20 z-1000" -->
      <div class="p-6">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-white text-lg font-bold">{{ selectedTownship.name }}</h3>
          <button class="p-2 hover:bg-white/10 rounded-full transition-colors text-white/60"
                  @click="selectedTownship = null">
            <el-icon><Close /></el-icon>
          </button>
    </div>
        
        <!-- 需水量数据 -->
        <div class="grid grid-cols-2 gap-4 mb-6">
          <div class="text-center p-3 bg-white/5 rounded-lg">
            <div class="text-cyan-400 text-sm mb-1">当前需水量</div>
            <div class="text-white text-lg">
              <animated-number :value="selectedTownship.waterDemand" /> 万m³
  </div>
          </div>
          <div class="text-center p-3 bg-white/5 rounded-lg">
            <div class="text-cyan-400 text-sm mb-1">预测趋势</div>
            <div :class="getTrendClass(selectedTownship.trend)">
              {{ selectedTownship.trend > 0 ? '+' : '' }}{{ selectedTownship.trend }}%
            </div>
          </div>
        </div>
        
        <!-- 修改未来趋势图表 -->
        <div class="mt-4">
          <div class="text-sm text-cyan-400 mb-2 flex items-center justify-between">
            <span>未来7天需水预测</span>
            <span class="text-xs text-white/60">单位: 万m³/天</span>
          </div>
          <div ref="chartContainer" class="w-full h-48 bg-black/20 rounded-lg p-2"></div>
        </div>
      </div>
    </div>
    
    <!-- 悬浮提示 -->
    <div v-if="hoveredTownship && !selectedTownship"
         :style="{ left: hoverPos.x + 'px', top: hoverPos.y + 'px' }"
         class="absolute z-50 bg-black/80 text-white p-3 rounded pointer-events-none">
      <div class="font-bold mb-1">{{ hoveredTownship.name }}</div>
      <div class="text-sm">需水量: {{ hoveredTownship.waterDemand }}万m³/天</div>
      <div v-if="hoveredTownship.isWarning" 
           class="text-red-400 text-sm mt-1">
        ⚠️ 低于安全阈值
      </div>
    </div>
    
    <!-- 加载状态 -->
    <div v-if="isLoading"
         class="absolute inset-0 flex items-center justify-center bg-black/50">
      <el-icon class="text-4xl text-cyan-500 animate-spin">
        <svg viewBox="0 0 1024 1024" class="loading">
          <path fill="currentColor" d="M512 64a32 32 0 0 1 32 32v192a32 32 0 0 1-64 0V96a32 32 0 0 1 32-32zm0 640a32 32 0 0 1 32 32v192a32 32 0 1 1-64 0V736a32 32 0 0 1 32-32zm448-192a32 32 0 0 1-32 32H736a32 32 0 1 1 0-64h192a32 32 0 0 1 32 32zm-640 0a32 32 0 0 1-32 32H96a32 32 0 0 1 0-64h192a32 32 0 0 1 32 32zM195.2 195.2a32 32 0 0 1 45.248 0L376.32 331.008a32 32 0 0 1-45.248 45.248L195.2 240.448a32 32 0 0 1 0-45.248zm452.544 452.544a32 32 0 0 1 45.248 0L828.8 783.552a32 32 0 0 1-45.248 45.248L647.744 692.992a32 32 0 0 1 0-45.248zM828.8 195.264a32 32 0 0 1 0 45.184L692.992 376.32a32 32 0 0 1-45.248-45.248l135.808-135.808a32 32 0 0 1 45.248 0zm-452.544 452.48a32 32 0 0 1 0 45.248L240.448 828.8a32 32 0 0 1-45.248-45.248l135.808-135.808a32 32 0 0 1 45.248 0z"/>
        </svg>
      </el-icon>
    </div>

    <!-- 添加乡镇标签组件 -->
    <div v-for="label in townshipLabels" 
         :key="label.name"
         :style="label.style"
         :class="[
           'township-label',
           { 'is-selected': selectedTownship?.name === label.name }
         ]"
         @click="selectTownship(label.township)"
         @mouseenter="handleLabelHover(label, true)"
         @mouseleave="handleLabelHover(label, false)">
      <div class="label-content">
        <span class="label-text">{{ label.name }}</span>
        <span class="label-value">{{ label.waterDemand.toLocaleString() }}万m³/天</span>
      </div>
      <div class="label-arrow"></div>
    </div>
  </div>

  <!-- 区域总需水量展示面板 -->
  <div class="region-stats-panel">
    <!-- 总需水量卡片 -->
    <div class="stat-card total-card">
      <div class="stat-header">
        <div class="region-name">灌区（未来一周需水）</div>
        <div class="stat-icon bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
          <span class="text-2xl">💧</span>
        </div>
      </div>
      <div class="stat-value">
        <span class="number">{{ totalWeeklyDemandData }}</span>
        <span class="unit">万m³/周</span>
      </div>
      <div class="stat-footer">
        <span class="label">日均需水量</span>
        <span class="compare text-cyan-400">{{ (totalWeeklyDemandData / 7).toFixed(2) }}万m³</span>
      </div>
    </div>

    <!-- 区域卡片 -->
    <div v-for="region in regionStatsData" :key="region.name"  class="stat-card">
      <div class="stat-header" >
        <div class="region-name">{{ region.name }}（未来一周需水）</div>
        <div class="stat-icon" :class="region.iconBg">
          <span class="text-2xl">💧</span>
        </div>
      </div>
      <div class="stat-value">
        <span class="number">{{ region.weeklyDemand }}</span>
        <span class="unit">万m³/周</span>
      </div>
      <div class="stat-footer">
        <span class="label">占总需水量</span>
        <span class="compare text-cyan-400">{{ region.percentage }}%</span>
      </div>
    </div>
  </div>

  <!-- 添加切换按钮组 -->
  <div class="fixed top-[100px] left-[340px] z-[1000] flex gap-2 bg-black/40 backdrop-blur-xl p-1 rounded-lg border border-cyan-500/20">
          <button
      class="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2"
      :class="[activePanel === 'search' ? 'bg-cyan-500 text-white' : 'text-white/60 hover:text-white/90']"
      @click="switchPanel('search')"
          >
      <el-icon><Search /></el-icon>
      <span>搜索乡镇</span>
          </button>
          <button
      class="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2"
      :class="[activePanel === 'coordinate' ? 'bg-cyan-500 text-white' : 'text-white/60 hover:text-white/90']"
      @click="switchPanel('coordinate')"
    >
      <el-icon><Location /></el-icon>
      <span>坐标查询</span>
    </button>
    <button 
      class="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2"
      :class="[activePanel === 'crop' ? 'bg-cyan-500 text-white' : 'text-white/60 hover:text-white/90']"
      @click="switchPanel('crop')"
    >
      <el-icon><Crop /></el-icon>
      <span>作物配置</span>
          </button>
        </div>

  <!-- 修改面板显示逻辑 -->
  <!-- 搜索框组件 -->
  <div v-show="activePanel === 'search'" class="search-panel">
    <!-- 原有的搜索框内容 -->
    <div class="search-container">
      <el-input
        v-model="searchQuery"
        placeholder="搜索乡镇（获得乡镇需水量详情）"
        clearable
        @clear="handleSearchClear"
        @input="handleSearchInput"
      >
        <template #prefix>
          <el-icon class="search-icon"><Search /></el-icon>
        </template>
        <template #suffix v-if="selectedTownship">
          <el-tag 
            size="small" 
            closable 
            @close="clearSelection"
            class="bg-cyan-500/10 border-cyan-500/30 text-cyan-500"
          >
            {{ selectedTownship.name }}
          </el-tag>
        </template>
      </el-input>

      <!-- 搜索结果下拉列表 -->
      <transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-4"
        leave-active-class="transition-all duration-300 ease-in"
        leave-to-class="opacity-0 translate-y-4"
      >
        <div v-show="showSearchResults && filteredTownships.length > 0" 
             class="search-results">
          <div class="search-results-header">
            <span>搜索结果</span>
            <button class="reset-btn" @click="handleSearchClear">
              全部乡镇
            </button>
          </div>
          <div class="results-list">
            <div
              v-for="township in filteredTownships"
              :key="township.name"
              class="result-item"
              :class="{ active: selectedTownship?.name === township.name }"
              @click="handleTownshipSelect(township)"
            >
              <div class="item-content">
                <span class="item-name">{{ township.name }}</span>
                <span class="item-region">{{ township.parentRegion }}</span>
              </div>
            </div>
          </div>
        </div>
      </transition>
      </div>
    </div>

  <!-- 经纬度输入组件 -->
  <div v-show="activePanel === 'coordinate'" class="coordinate-input-panel">
    <!-- 原有的经纬度输入内容 -->
    <div class="bg-black/40 backdrop-blur-xl p-4 rounded-xl border border-cyan-500/20">
      <!-- 标题栏 -->
      <div class="flex items-center justify-between mb-3">
        <div class="flex items-center gap-2">
          <el-icon class="text-cyan-400"><Location /></el-icon>
          <span class="text-sm font-medium text-white/90">坐标查询</span>
    </div>
        <el-tooltip content="点击地图或输入经纬度进行查询" placement="top">
          <el-icon class="text-white/40 hover:text-cyan-400 cursor-help transition-colors">
            <QuestionFilled />
          </el-icon>
        </el-tooltip>
  </div>

      <!-- 输入区域 -->
      <div class="space-y-3">
        <!-- 经度输入 -->
        <div class="relative group">
          <el-input-number 
            v-model="longitude" 
            :min="118.50" 
            :max="119.21" 
            :precision="6"
            :step="0.000001"
            class="w-full coordinate-input"
            controls-position="right"
            placeholder="经度 (118.50°E - 119.21°E)"
          >
            <template #prefix>
              <div class="text-cyan-400/80 text-sm font-medium">E</div>
            </template>
          </el-input-number>
          <div class="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
        </div>

        <!-- 纬度输入 -->
        <div class="relative group">
          <el-input-number 
            v-model="latitude" 
            :min="28.50" 
            :max="29.19" 
            :precision="6"
            :step="0.000001"
            class="w-full coordinate-input"
            controls-position="right"
            placeholder="纬度 (28.50°N - 29.19°N)"
          >
            <template #prefix>
              <div class="text-cyan-400/80 text-sm font-medium">N</div>
            </template>
          </el-input-number>
          <div class="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
        </div>

        <!-- 操作按钮 -->
        <div class="flex gap-2">
          <el-button 
            type="primary"
            :disabled="!isValidCoordinates"
            @click="calculatePointDemand"
            class="flex-1 !bg-gradient-to-r from-cyan-500 to-blue-500 border-0 hover:opacity-90"
          >
            <div class="flex items-center justify-center gap-2">
              <el-icon><Search /></el-icon>
              <span>查询需水量</span>
            </div>
          </el-button>
          <el-button 
            @click="resetCoordinates"
            class="!bg-white/10 border-0 hover:!bg-white/20"
          >
            <el-icon class="text-white/60"><Refresh /></el-icon>
          </el-button>
        </div>
      </div>
    </div>
  </div>

  <!-- 作物配置面板 -->
  <div v-show="activePanel === 'crop'" class="crop-config-panel">
    <div class="relative h-full flex flex-col">
      <!-- 可滚动的内容区域 -->
      <div class="flex-1 overflow-y-auto scrollbar-thin p-6 relative">
        <!-- 作物选择区域 -->
        <div class="mb-8">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-sm text-white/60">选择作物类型</h3>
            <div class="flex items-center gap-2">
              <span class="text-xs text-white/40">
                已选 {{ selectedCrops.length }}/10
              </span>
              <button class="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white/60"
                      @click="showPanel = false">
                <el-icon><Close /></el-icon>
              </button>
            </div>
          </div>
          
          <!-- 作物选择网格 -->
          <div class="grid grid-cols-3 gap-2">
            <button v-for="crop in availableCrops" 
                    :key="crop.value"
                    :disabled="selectedCrops.length >= 10 && !selectedCrops.includes(crop.value)"
                    class="relative group p-3 rounded-lg border transition-all duration-300
                           hover:scale-105 hover:shadow-lg"
            :class="[
                        selectedCrops.includes(crop.value)
                          ? 'border-cyan-500/50 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 shadow-cyan-500/25' 
                          : 'border-white/10 hover:bg-white/10',
                        selectedCrops.length >= 10 && !selectedCrops.includes(crop.value)
                          ? 'opacity-50 cursor-not-allowed'
                          : ''
                      ]"
                      @click="toggleCrop(crop)">
              <!-- 作物图标和名称布局优化 -->
              <div class="flex flex-col items-center">
                <div class="text-2xl mb-1 transform transition-transform group-hover:scale-110">
                  {{ crop.icon }}
                </div>
                <div class="text-xs font-medium text-white">{{ crop.label }}</div>
              </div>
              
              <!-- 选中状态指示器 -->
              <div class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-500 transform scale-0 transition-transform duration-300"
                   :class="{ 'scale-100': selectedCrops.includes(crop.value) }">
              </div>
            </button>
          </div>
        </div>
            
        <!-- 已选作物面积设置 -->
        <div class="space-y-4">
          <TransitionGroup
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 -translate-y-4"
            leave-active-class="transition-all duration-300 ease-in"
            leave-to-class="opacity-0 translate-y-4"
          >
            <div v-for="crop in selectedCropDetails" 
                 :key="crop.value"
                 class="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-2">
                  <span class="text-xl">{{ crop.icon }}</span>
                  <span class="text-sm text-white/90">{{ crop.label }}</span>
                </div>
                <button class="p-1 hover:bg-white/10 rounded-full transition-colors"
                        @click="removeCrop(crop)">
                  <el-icon class="text-white/60"><Close /></el-icon>
              </button>
              </div>
              
              <!-- 面积输入 -->
              <div class="flex items-center gap-4">
                <div class="flex-1">
                  <el-slider
                    v-model="cropAreas[crop.value]"
                    :min="0"
                    :max="2000"
                    :step="10"
                    :show-tooltip="false"
                    @input="updateWaterDemand"
                  />
                </div>
                <div class="w-32 flex-shrink-0">
                  <el-input-number
                    v-model="cropAreas[crop.value]"
                    :min="0"
                    :max="2000"
                    :step="10"
                    size="small"
                    class="w-full"
                    @change="updateWaterDemand"
                  >
                    <template #suffix>亩</template>
                  </el-input-number>
                </div>
              </div>
            </div>
          </TransitionGroup>
        </div>
      </div>

      <!-- 固定的底部按钮 -->
      <div class="flex-none px-6 py-4">
        <button class="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 
                       hover:from-cyan-400 hover:to-blue-400 transition-colors font-medium
                       shadow-lg hover:shadow-cyan-500/25"
                @click="applyChanges">
          应用更改
        </button>
      </div>
    </div>
  </div>

    <!-- 2. 添加点位趋势图面板 -->
    <Transition
    enter-active-class="transition-all duration-300 ease-out"
    leave-active-class="transition-all duration-300 ease-in"
    enter-from-class="opacity-0 translate-x-full"
    leave-to-class="opacity-0 translate-x-full"
  >
    <div v-if="showPointDemandPanel" 
         class="point-demand-panel">
      <div class="panel-header">
        <h3 class="text-white text-lg">坐标点需水量IDW预测</h3>
        <div class="coordinates">
          经度: {{ longitude.toFixed(6) }} 
          纬度: {{ latitude.toFixed(6) }}
        </div>
        <button class="close-btn" @click="resetCoordinates">
          <el-icon class="text-white/60"><Close /></el-icon>
        </button>
      </div>
      <!-- 修改图表容器样式，确保有固定高度和宽度 -->
      <div class="trend-chart" ref="pointChartContainer" style="width: 100%; height: 300px;"></div>
    </div>
  </Transition>

  <!-- 修改 IDW 计算过程可视化面板 -->
<div v-if="showIDWProcess" class="idw-process-panel">
  <div class="panel-header flex items-center justify-between p-4 border-b border-white/10">
    <div class="flex items-center gap-3">
      <div class="thinking-icon">
        <el-icon class="text-2xl text-cyan-400"><Loading /></el-icon>
      </div>
      <div>
        <h3 class="text-white text-lg font-medium">需水量智能计算</h3>
        <p class="text-sm text-white/60">IDW 空间插值分析</p>
      </div>
    </div>
    <div class="step-progress text-cyan-400">
      {{ currentStep }}/3
    </div>
  </div>
  

       <!-- 添加 ref 到内容区域 -->
    <div ref="processContent" 
     class="process-content h-[500px] overflow-y-auto custom-scrollbar">
    <div class="thinking-process space-y-4 p-4">
      <!-- 步骤 1: 收集参考点 -->
      <div class="process-step">
        <div class="step-header cursor-pointer" 
             @click="toggleStep(1)"
             :class="{ 'border-b border-white/10': currentStep >= 1 }">
          <div class="flex items-center gap-3 p-4">
            <div class="step-icon">
              <el-icon :class="currentStep > 1 ? 'text-green-400' : 'text-cyan-400'">
                <Check v-if="currentStep > 1" />
                <Loading v-else class="animate-spin" />
              </el-icon>
            </div>
            <div class="step-title flex-1">
              <h4 class="text-white">收集参考点数据</h4>
              <p class="text-sm text-white/60">分析周边乡镇的需水量数据</p>
            </div>
            <el-icon class="text-white/60 transition-transform" 
                     :class="{ 'rotate-180': currentStep >= 1 }">
              <ArrowDown />
            </el-icon>
          </div>
        </div>
        
        <!-- 步骤1内容 -->
        <div v-show="currentStep >= 1" 
             class="step-content p-4 animate-slideDown">
          <div class="mb-3 text-sm text-white/60">
            共找到 {{ nearestPoints.length }} 个参考点
          </div>
          <el-scrollbar height="200px" class="reference-points-container">
            <div class="reference-points grid grid-cols-2 gap-3 p-1">
              <div v-for="(point, index) in nearestPoints " 
                   :key="index" 
                   class="point-card relative">
                <div class="absolute top-2 right-2 text-xs text-cyan-400/60">
                  #{{ index + 1 }}
                </div>
                <div class="point-header">
                  <span class="point-name text-white">{{ point.name }}</span>
                  <span class="point-distance text-cyan-400">{{ point.distance.toFixed(2) }}km</span>
                </div>
                <div class="point-value text-lg text-white/90">
                  {{ point.waterDemand.toFixed(2) }}
                  <span class="text-sm text-white/60">万m³/天</span>
                </div>
              </div>
            </div>
          </el-scrollbar>
        </div>
      </div>

      <!-- 步骤 2: 权重计算 -->
      <div class="process-step">
        <div class="step-header cursor-pointer"
             @click="toggleStep(2)"
             :class="{ 'border-b border-white/10': currentStep >= 2 }">
          <div class="flex items-center gap-3 p-4">
            <div class="step-icon">
              <el-icon :class="currentStep > 2 ? 'text-green-400' : 'text-cyan-400'">
                <Check v-if="currentStep > 2" />
                <Loading v-else class="animate-spin" />
              </el-icon>
            </div>
            <div class="step-title flex-1">
              <h4 class="text-white">计算距离权重</h4>
              <p class="text-sm text-white/60">基于距离的反比加权</p>
            </div>
            <el-icon class="text-white/60 transition-transform" 
                     :class="{ 'rotate-180': currentStep >= 2 }">
              <ArrowDown />
            </el-icon>
          </div>
        </div>
        
        <!-- 步骤2内容 -->
        <div v-show="currentStep >= 2"
             class="step-content p-4 animate-slideDown">
          <div class="weights-calculation space-y-2">
            <div v-for="(point, index) in nearestPoints " 
                 :key="index"
                 class="weight-formula">
              <div class="formula-text text-white/80" >
                W<sub>{{ index + 1 }}</sub> = 1 / ({{ point.distance.toFixed(2) }})²
              </div>
              <div class="formula-result text-white">
                = {{ point.weight.toFixed(4) }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 步骤 3: 最终结果 -->
      <div class="process-step">
        <div class="step-header cursor-pointer"
             @click="toggleStep(3)"
             :class="{ 'border-b border-white/10': currentStep >= 3 }">
          <div class="flex items-center gap-3 p-4">
            <div class="step-icon">
              <el-icon :class="currentStep > 3 ? 'text-green-400' : 'text-cyan-400'">
                <Check v-if="currentStep > 3" />
                <Loading v-else class="animate-spin" />
              </el-icon>
            </div>
            <div class="step-title flex-1">
              <h4 class="text-white">计算最终结果</h4>
              <p class="text-sm text-white/60">加权平均计算目标点需水量</p>
            </div>
            <el-icon class="text-white/60 transition-transform" 
                     :class="{ 'rotate-180': currentStep >= 3 }">
              <ArrowDown />
            </el-icon>
          </div>
        </div>
        
        <!-- 步骤3内容 -->
        <div v-show="currentStep >= 3"
             class="step-content p-4 animate-slideDown">
          <div class="final-calculation">
            <div class="calculation-formula">
              <div class="formula-text text-white/80">
                目标点需水量 = Σ(W<sub>i</sub> × V<sub>i</sub>) / Σ(W<sub>i</sub>)
              </div>
            </div>
            <div class="result flex items-center justify-center mt-4">
              <span class="text-2xl font-medium text-cyan-400">
                {{ interpolatedValue.toFixed(2) }}
              </span>
              <span class="text-sm text-white/60 ml-2">万m³/天</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="panel-footer border-t border-white/10 p-4">
    <div class="flex items-center gap-2">
      <div v-if="isThinking" class="text-sm text-white/60">
        正在思考中...
        <el-icon class="animate-spin ml-1"><Loading /></el-icon>
      </div>
      <div v-else class="text-sm text-cyan-400">
        计算完成
        <el-icon class="ml-1"><Check /></el-icon>
      </div>
    </div>
  </div>
</div>

</div> <!-- 父级容器 -->
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick, watch, onUnmounted } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import * as echarts from 'echarts'
import AnimatedNumber from '../components/AnimatedNumber.vue'
import { 
  Close, 
  Setting, 
  Loading, 
  ArrowDown, 
  List, 
  Search, 
  ArrowRight,
  Location,
  QuestionFilled, // 替换 InfoCircle
  Refresh,
  Crop,
  Check,
  TrendCharts
} from '@element-plus/icons-vue'
import gsap from 'gsap'
import { ElButton, ElIcon } from 'element-plus'
import { MOCK_WATER_DEMAND_DATA } from '@/mock/waterDemandData'
import { ElMessage } from 'element-plus'
import { checkGuestPermission, GUEST_MESSAGES } from '@/api/auth'

// 响应式状态
const threeCanvas = ref(null)
const chartContainer = ref(null)
const isLoading = ref(true)
const hoveredTownship = ref(null)
const selectedTownship = ref(null)
const hoverPos = ref({ x: 0, y: 0 })
const showPanel = ref(false)
const isDragging = ref(false)
const selectedCrops = ref([])
const cropAreas = ref({})
const showTownshipList = ref(false)
const searchQuery = ref('')
const showSearchResults = ref(false)
const trendChartRef = ref(null)
const trendChart = ref(null)

// 添加 townshipObjects 的响应式引用
const townshipObjects = ref([])

// 计算属性
const cropAreaPercentage = computed(() => (cropAreas.value[selectedCrops.value[0]] / 1000) * 283)

// Three.js 变量
let scene, camera, renderer, controls
let chart = null

// 配置常量
const SCALE_FACTOR = 1000
const CENTER_LNG = 119.0
const CENTER_LAT = 29.0

// 区域样式配置
const REGION_STYLES = {
  '柯城区': {
    baseColor: 0x3366CC,
    glowColor: 0x4377FD,
    baseHeight: 2,
    opacity: 0.8,
    center: [118.874138,28.936937]
  },
  '衢江区': {
    baseColor: 0x00A89C,
    glowColor: 0x00FFE1,
    baseHeight: 2,
    opacity: 0.8,
    center: [118.959139,28.980356]
  },
  '龙游县': {
    baseColor: 0x0047AB,
    glowColor: 0x00A3FF,
    baseHeight: 2,
    opacity: 0.8,
    center: [119.171716,29.029038]
  }
}

// 添加乡镇配置
const TOWNSHIP_STYLES = {
  // 柯城区下的乡镇
  '九华乡': { 
    baseHeight: 4,
    baseColor: 0x3366CC,
    parentRegion: '柯城区',
    center: [118.871, 28.973]
  },
  '万田乡': {
    baseHeight: 4,
    baseColor: 0x3366CC,
    parentRegion: '柯城区',
    center: [118.854, 28.989]
  },
  // 衢江区
  '周家乡': {
    baseHeight: 3.5,
    baseColor: 0x00A89C,
    parentRegion: '衢江区',
    center: [118.907577, 29.083146]
  },
  '云溪乡': {
    baseHeight: 3.5,
    baseColor: 0x00A89C,
    parentRegion: '衢江区',
    center: [118.94568, 29.028591]
  },
  '浮石街道': {
    baseHeight: 3.5,
    baseColor: 0x00A89C,
    parentRegion: '衢江区',
    center: [118.895463, 28.985453]
  },
  '杜泽镇': {
    baseHeight: 3.5,
    baseColor: 0x00A89C,
    parentRegion: '衢江区',
    center: [118.948941,29.120305]
  },
  '峡川镇': {
    baseHeight: 3.5,
    baseColor: 0x00A89C,
    parentRegion: '衢江区',
    center: [118.997273, 29.141751]
  },
  '莲花镇': {
    baseHeight: 3.5,
    baseColor: 0x00A89C,
    parentRegion: '衢江区',
    center: [119.013627, 29.07188]
  },
  '高家镇': {
    baseHeight: 3.5,
    baseColor: 0x00A89C,
    parentRegion: '衢江区',
    center: [119.033171,28.999569]
  },
  // 龙游县
  '横山镇': {
    baseHeight: 3,
    baseColor: 0x0047AB,
    parentRegion: '龙游县',
    center: [119.211015,29.174175]
  },
  '塔石镇': {
    baseHeight: 3,
    baseColor: 0x0047AB,
    parentRegion: '龙游县',
    center: [119.159633, 29.130734]
  },
  '石佛乡': {
    baseHeight: 3,
    baseColor: 0x0047AB,
    parentRegion: '龙游县',
    center: [119.112908, 29.164765]
  },
  '模环乡': {
    baseHeight: 3,
    baseColor: 0x0047AB,
    parentRegion: '龙游县',
    center: [119.204337, 29.140866]
  },
  '小南海镇': {
    baseHeight: 3,
    baseColor: 0x0047AB,
    parentRegion: '龙游县',
    center: [119.169176, 29.054469]
  }
}

// 作物类型配置
const availableCrops = [
  { 
    label: '水稻',
    value: 'rice',
    icon: '🌾',
    baseWaterDemand: 0.8,
    color: '#3b82f6',
    description: '主要粮食作物'
  },
  { 
    label: '玉米',
    value: 'corn',
    icon: '🌽',
    baseWaterDemand: 0.5,
    color: '#10b981',
    description: '耐旱作物'
  },
  { 
    label: '蔬菜',
    value: 'vegetables',
    icon: '🥦',
    baseWaterDemand: 0.6,
    color: '#22c55e',
    description: '多样蔬菜'
  },
  { 
    label: '小麦',
    value: 'wheat',
    icon: '🌾',
    baseWaterDemand: 0.7,
    color: '#eab308',
    description: '冬季作物'
  },
  { 
    label: '大豆',
    value: 'soybean',
    icon: '🫘',
    baseWaterDemand: 0.4,
    color: '#84cc16',
    description: '豆类作物'
  },
  { 
    label: '甘蔗',
    value: 'sugarcane',
    icon: '🍬',
    baseWaterDemand: 0.9,
    color: '#f472b6',
    description: '经济作物'
  },
  { 
    label: '棉花',
    value: 'cotton',
    icon: '☁️',
    baseWaterDemand: 0.5,
    color: '#e5e7eb',
    description: '纤维作物'
  },
  { 
    label: '果树',
    value: 'fruit',
    icon: '🍏',
    baseWaterDemand: 0.7,
    color: '#4ade80',
    description: '果木类'
  },
  { 
    label: '油菜',
    value: 'rapeseed',
    icon: '🌼',
    baseWaterDemand: 0.5,
    color: '#facc15',
    description: '油料作物'
  },
  { 
    label: '花卉',
    value: 'flowers',
    icon: '🌺',
    baseWaterDemand: 0.6,
    color: '#fb7185',
    description: '观赏作物'
  }
]

// 计算已选作物详情
const selectedCropDetails = computed(() => 
  selectedCrops.value.map(value => 
    availableCrops.find(crop => crop.value === value)
  )
)


// 增强版坐标转换（考虑地球曲率补偿）  经纬度 → 地图坐标
const convertCoord = ([lng, lat]) => {
  const dx = (lng - CENTER_LNG) * 111319.488 * Math.cos(CENTER_LAT * Math.PI/180)
  const dy = (lat - CENTER_LAT) * 111319.488
  return {
    x: dx / SCALE_FACTOR,
    y: dy / SCALE_FACTOR
  }
}

//反向：地图坐标 → 经纬度
const worldToLatLng = (position) => {
  const lng = CENTER_LNG + (position.x * SCALE_FACTOR) / (111319.488 * Math.cos(CENTER_LAT * Math.PI / 180))
  const lat = CENTER_LAT + (position.y * SCALE_FACTOR) / 111319.488
  return { lng, lat }
}

// 修改图表初始化函数
const initChart = () => {
  if (!chartContainer.value) return null
  
  const chartInstance = echarts.init(chartContainer.value)
  
  // 基础配置
  const option = {
    backgroundColor: 'transparent',
    grid: {
      top: 30,
      right: 20,
      bottom: 30,
      left: 50,
      containLabel: true
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      textStyle: { color: 'white' },
      formatter: (params) => {
        const data = params[0]
        return `${data.name}<br/>预计需水量: ${data.value.toLocaleString()}万m³/天`
      }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: [],
      axisLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.2)' } },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 10,
        margin: 12
      }
    },
    yAxis: {
      type: 'value',
      name: '需水量',
      nameTextStyle: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 10,
        padding: [0, 0, 0, -30]
      },
      axisLine: {
        show: true,
        lineStyle: { color: 'rgba(255, 255, 255, 0.2)' }
      },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 10,
        formatter: (value) => value.toLocaleString()
      },
      splitLine: {
        lineStyle: { color: 'rgba(255, 255, 255, 0.1)' }
      }
    },
    series: [{
      type: 'line',
      name: '需水量',
      data: [],
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: {
        width: 3,
        color: '#06b6d4'
      },
      itemStyle: {
        color: '#06b6d4',
        borderWidth: 2,
        borderColor: '#fff'
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(6, 182, 212, 0.3)' },
          { offset: 1, color: 'rgba(6, 182, 212, 0.05)' }
        ])
      }
    }]
  }
  
  chartInstance.setOption(option)
  
  // 监听窗口大小变化
  window.addEventListener('resize', () => {
    chartInstance.resize()
  })
  
  return chartInstance
}

// 修改预测数据生成函数
const generatePredictData = (baseValue) => {
  if (!baseValue || isNaN(baseValue)) return null
  
  // 生成未来7天的日期
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)
    return date.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })
  })
  
  // 生成预测值，第一天使用实际需水量
  const values = []
  values.push(baseValue) // 第一天使用当前需水量
  
  // 生成后续6天的预测数据，基于当前需水量进行波动
  const weatherFactors = [1, 1.1, 0.9, 1.05, 0.95, 1, 1.02] // 天气影响因子
  const seasonalTrend = Math.random() > 0.5 ? 1.05 : 0.95 // 随机季节趋势
  
  for (let i = 1; i < 7; i++) {
    const dayFactor = 1 + Math.sin((i / 6) * Math.PI) * 0.1 // 日变化
    const weatherFactor = weatherFactors[i] // 天气影响
    const trendFactor = Math.pow(seasonalTrend, i) // 累积趋势
    const randomFactor = 0.98 + Math.random() * 0.04 // 随机波动
    
    // 基于前一天的值计算，保持连续性
    const previousValue = values[i - 1]
    const nextValue = Math.round(previousValue * dayFactor * weatherFactor * trendFactor * randomFactor)
    values.push(nextValue)
  }
  
  return { days, values }
}

// 修改图表更新函数
const updateChart = (waterDemand) => {
  if (!waterDemand || isNaN(waterDemand)) {
    console.warn('Invalid water demand:', waterDemand)
    return
  }
  
  try {
    if (!chart) {
      chart = initChart()
    }
    
    const { days, values } = generatePredictData(waterDemand)
    if (!days || !values) return
    
    const color = getBlendedColor()
    
    // 更新配置
    const option = {
      xAxis: {
        data: days
      },
      series: [{
        type: 'line',
        name: '需水量',
        data: values,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: {
          width: 3,
          color: color
        },
        itemStyle: {
          color: color,
          borderWidth: 2,
          borderColor: '#fff'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: color.replace('rgb', 'rgba').replace(')', ', 0.3)') },
            { offset: 1, color: color.replace('rgb', 'rgba').replace(')', ', 0.05)') }
          ])
        }
      }]
    }
    
    nextTick(() => {
      if (chart) {
        chart.setOption(option, { notMerge: false })
      }
    })
  } catch (error) {
    console.error('Error updating chart:', error)
  }
}

// 修改选中乡镇的监听
watch(selectedTownship, (newValue) => {
  nextTick(() => {
    try {
      if (newValue?.waterDemand) {
        if (!chart || !chart.getDom()) {
          chart = initChart()
        }
        updateChart(newValue.waterDemand)
      } else if (chart) {
        chart.clear()
      }
    } catch (error) {
      console.error('Error in township watch:', error)
    }
  })
})

// 在组件卸载时清理图表
onBeforeUnmount(() => {
  if (chart) {
    chart.dispose()
    chart = null
  }
})

// 添加获取混合颜色的辅助函数
const getBlendedColor = () => {
  const blendedColor = new THREE.Color()
  let totalWeight = 0
  
  selectedCrops.value.forEach(cropValue => {
    const cropType = availableCrops.find(c => c.value === cropValue)
    const area = cropAreas.value[cropValue] || 0
    if (cropType && area > 0) {
      const weight = area / Object.values(cropAreas.value).reduce((a, b) => a + b, 0)
      const color = new THREE.Color(cropType.color)
      blendedColor.r += color.r * weight
      blendedColor.g += color.g * weight
      blendedColor.b += color.b * weight
      totalWeight += weight
    }
  })
  
  if (totalWeight === 0) {
    return 'rgb(6, 182, 212)' // 默认颜色
  }
  
  return `rgb(${Math.round(blendedColor.r * 255)}, ${Math.round(blendedColor.g * 255)}, ${Math.round(blendedColor.b * 255)})`
}

// 修改生成历史数据的函数
const generateHistoryData = (currentValue) => {
  const data = []
  const baseValue = currentValue * 0.8
  
  for (let i = 0; i < 12; i++) {
    // 添加季节性波动
    const seasonalFactor = 1 + Math.sin((i / 11) * Math.PI * 2) * 0.2
    const randomFactor = 0.9 + Math.random() * 0.2
    
    data.push({
      month: `${i + 1}月`,
      value: Math.round(baseValue * seasonalFactor * randomFactor)
    })
  }
  
  return data
}

// 添加默认需水量初始化函数
const initDefaultWaterDemand = () => {
  // 默认选择水稻
  selectedCrops.value = ['rice']
  cropAreas.value = {
    rice: 500 // 默认500亩
  }
  
  // 为每个乡镇设置随机的初始需水量
  scene.traverse((object) => {
    if (object.userData?.type === 'township') {
      const baseWaterDemand = availableCrops.find(c => c.value === 'rice').baseWaterDemand
      const seasonFactor = getSeasonFactor('rice')
      const soilFactor = getSoilFactor(object.userData.parentRegion)
      const randomFactor = 0.8 + Math.random() * 0.4
      
      const initialWaterDemand = baseWaterDemand * 500 * seasonFactor * soilFactor * randomFactor
      
      // 更新柱状图高度
      const height = (initialWaterDemand / 100) * object.userData.baseHeight
      const cylinder = object.children[0]
      const edges = object.children[1]
      const label = object.children[2]
      
      cylinder.scale.y = height / object.userData.baseHeight
      cylinder.position.y = height / 2
      label.position.y = height + 10
      
      // 更新用户数据
      object.userData.waterDemand = Math.round(initialWaterDemand)
      object.userData.historyData = generateHistoryData(initialWaterDemand)
    }
  })
}

// 初始化 Three.js 场景
const initThreeJS = async () => {
  try {
    // 创建场景
    scene = new THREE.Scene()
    scene.background = new THREE.Color(0x001B3D)
    
    // 修改相机参数
    camera = new THREE.PerspectiveCamera(
      25, // 缩小视角角度为30度，获得更好的俯视效果
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    
    // 调整相机位置和观察点
    camera.position.set(0, 150, 30) // 调整相机位置
    camera.lookAt(new THREE.Vector3(0, 0, 0))
    
    // 创建渲染器
    renderer = new THREE.WebGLRenderer({
      canvas: threeCanvas.value,
      antialias: true
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.shadowMap.enabled = true
    
    // 添加环境光
    const ambientLight = new THREE.AmbientLight(0x404040, 2)
    scene.add(ambientLight)
    
    // 添加平行光（模拟太阳光）
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
    directionalLight.position.set(50, 100, 50)
    directionalLight.castShadow = true
    scene.add(directionalLight)
    
    // 修改控制器参数
    controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05 // 保持阻尼效果
    controls.maxPolarAngle = Math.PI / 2.5 // 限制俯仰角
    controls.minPolarAngle = Math.PI / 6 // 限制最小俯仰角
    controls.minDistance = 120 // 增加最小距离
    controls.maxDistance = 300 // 限制最大距离
    
    // 设置初始旋转角度和速度
    controls.target.set(0, 0, 0)
    controls.rotateSpeed = 0.5 // 减慢旋转速度
    controls.zoomSpeed = 0.8 // 调整缩放速度
    controls.panSpeed = 0.8 // 调整平移速度
    
    // 禁用自动旋转
    controls.autoRotate = false
    controls.enablePan = true // 允许平移
    
    // 设置初始视角
    controls.update()
    
    // 开始动画循环
    animate()
    
  } catch (error) {
    console.error('初始化场景失败:', error)
  }
}

// 修改动画循环函数
const animate = () => {
  requestAnimationFrame(animate)
  
  // 平滑更新控制器
  controls.update()
  
  // 限制相机高度范围
  camera.position.y = Math.max(50, Math.min(150, camera.position.y))
  
  renderer.render(scene, camera)
  updateLabels()
}

// 添加相机位置重置函数
const resetCamera = () => {
  gsap.to(camera.position, {
    x: 40,
    y: 100,
    z: 100,
    duration: 1.5,
    ease: 'power2.inOut',
    onUpdate: () => {
      camera.lookAt(new THREE.Vector3(0, 0, 0))
      controls.update()
    }
  })
}

// 修改创建区域函数
const createRegion = (feature) => {
  try {
    const name = feature.properties.name
    const isHighlight = ['柯城区', '衢江区', '龙游县'].includes(name)
    
    // 获取样式配置
    const style = isHighlight ? REGION_STYLES[name] : {
      baseColor: 0x666666,
      glowColor: 0x888888,
      baseHeight: 0.5,
      opacity: 0.3
    }
    
    // 创建区域几何体
    const shape = new THREE.Shape()
    const coordinates = feature.geometry.coordinates[0][0]
    
    // 转换第一个点
    const firstPoint = convertCoord([coordinates[0][0], coordinates[0][1]])
    shape.moveTo(firstPoint.x, firstPoint.y)
    
    // 转换其余点
    for (let i = 1; i < coordinates.length; i++) {
      const point = convertCoord([coordinates[i][0], coordinates[i][1]])
      shape.lineTo(point.x, point.y)
    }
    
    // 创建拉伸几何体
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: style.baseHeight,
      bevelEnabled: true,
      bevelSegments: 1,
      steps: 1,
      bevelSize: 0.2,
      bevelThickness: 0.2
    })
    
    // 创建材质
    const material = new THREE.MeshPhongMaterial({
      color: style.baseColor,
      transparent: true,
      opacity: style.opacity,
      shininess: 90,
      specular: 0x444444,
      emissive: style.glowColor,
      emissiveIntensity: 0.3
    })
    
    // 创建网格
    const mesh = new THREE.Mesh(geometry, material)
    mesh.rotation.x = -Math.PI / 2 // 将区域平放
    mesh.name = name
    
    // 添加发光边缘
    const edges = new THREE.EdgesGeometry(geometry)
    const line = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({
        color: style.glowColor,
        transparent: true,
        opacity: 0.6
      })
    )
    mesh.add(line)
    
    // 如果是高亮区域，添加文字标签
    if (isHighlight) {
      // 创建更大的画布
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('2d')
      canvas.width = 512  // 增加画布大小
      canvas.height = 128
      
      // 设置更大更醒目的文字样式
      context.font = 'bold 100px Arial'  // 保持大字体
      context.fillStyle = '#ffffff'
      context.strokeStyle = '#000000'
      context.lineWidth = 28
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      
      // 添加更强的发光效果
      context.shadowColor = 'rgba(0, 157, 255, 0.9)'
      context.shadowBlur = 20
      context.shadowOffsetX = 0
      context.shadowOffsetY = 0
      
      // 绘制文字描边和填充
      context.strokeText(name, 256, 64)
      context.fillText(name, 256, 64)
      
      const texture = new THREE.CanvasTexture(canvas)
      const spriteMaterial = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 1,
        depthTest: false
      })
      
      const sprite = new THREE.Sprite(spriteMaterial)
      sprite.scale.set(15, 4, 1)  // 增大标签尺寸
      
      const center = new THREE.Vector3()
      geometry.computeBoundingBox()
      geometry.boundingBox.getCenter(center)
      
      // 将标签位置调高
      sprite.position.set(center.x, 8, center.z)  // y值从2增加到4，使文字更高
      
      mesh.add(sprite)
    }
    
    // 添加用户数据
    mesh.userData = {
      type: 'region',
      name: name,
      isHighlight
    }

    scene.add(mesh)
    return mesh

  } catch (error) {
    console.error('创建区域失败:', error)
    return null
  }
}

// 加载地图数据
const loadMap = async () => {
  try {
    isLoading.value = true
    
    // 清空现有的 townshipObjects
    townshipObjects.value = []
    
    // 加载 GeoJSON 数据
    const response = await fetch('/data/kecheng.json')
    const geoData = await response.json()
    
    // 创建地图组
    const mapGroup = new THREE.Group()
    
    // 添加区域
    geoData.features.forEach(feature => {
      const region = createRegion(feature)
      if (region) {
        mapGroup.add(region)
      }
    })
    
    // 添加乡镇标记
    Object.entries(TOWNSHIP_STYLES).forEach(([name, style]) => {
      const township = createTownshipMarker(name, style)
      mapGroup.add(township)
    })
    
    // 添加到场景
    scene.add(mapGroup)
    
    console.log('已创建的乡镇数量:', townshipObjects.value.length) // 调试用
    console.log('乡镇对象:', townshipObjects.value) // 调试用
    
    // 在地图加载完成后初始化需水量
    initDefaultWaterDemand()
    
    // 添加区域名称标签
    addRegionLabels()
    
  } catch (error) {
    console.error('加载地图失败:', error)
  } finally {
    isLoading.value = false
  }
}

// 修改需水量颜色分级配置，使用更美观的颜色和高度
const WATER_DEMAND_LEVELS = {
  low: {
    threshold: 100,
    color: 0x00a65a,    //  - 需水量较低
    emissive: 0x00a65a,
    opacity: 0.75,
    heightUnit: 3       // 增加基础高度
  },
  medium: {
    threshold: 200,
    color: 0x16a34a,    //  - 需水量适中
    emissive: 0x16a34a,
    opacity: 0.75,
    heightUnit: 5       // 适当增加高度差
  },
  high: {
    threshold: 300,
    color: 0xd97706,    //  - 需水量较高
    emissive: 0xd97706,
    opacity: 0.75,
    heightUnit: 7
  },
  critical: {
    threshold: Infinity,
    color: 0xdc2626,    //  - 需水量警戒
    emissive: 0xdc2626,
    opacity: 0.75,
    heightUnit: 9
  }
}

// 添加需水量计算方法
const calculateWaterDemand = (townshipData) => {
  if (!townshipData || !townshipData.weeklyDemand) return 0
  
  // 计算一周的总需水量（单位：万立方米）
  const totalDemand = townshipData.weeklyDemand.reduce((sum, day) => sum  + day.demand, 0)
  // 计算平均每日需水量
  return totalDemand / 7
}

// 修改需水量等级判断函数
const getWaterDemandLevel = (demand) => {
  let level, config
  
  if (demand <= 100) {
    level = 'low'
    config = WATER_DEMAND_LEVELS.low
  } else if (demand <= 200) {
    level = 'medium'
    config = WATER_DEMAND_LEVELS.medium
  } else if (demand <= 300) {
    level = 'high'
    config = WATER_DEMAND_LEVELS.high
  } else {
    level = 'critical'
    config = WATER_DEMAND_LEVELS.critical
  }
  
  // 返回等级和配置，包括固定高度单位
  return { level, config }
}

// 修改乡镇创建函数中的高度计算
const createTownshipMarker = (name, style) => {
  const group = new THREE.Group()
  
  // 计算需水量（单位：万立方米）
  const townshipData = MOCK_WATER_DEMAND_DATA.data[name]
  const waterDemand = calculateWaterDemand(townshipData)
  
  const { level, config: levelConfig } = getWaterDemandLevel(waterDemand)
  
  const height = levelConfig.heightUnit
  
  // 创建水柱主体 - 使用更细的圆柱体
  const geometry = new THREE.CylinderGeometry(0.8, 0.8, height, 32, 1, false)
  const material = new THREE.MeshPhongMaterial({
    color: levelConfig.color,
    transparent: true,
    opacity: levelConfig.opacity,
    shininess: 100,     // 增加光泽度
    emissive: levelConfig.color,
    emissiveIntensity: 0.3,
    side: THREE.FrontSide,
    depthWrite: true,
    wireframe: false
  })
  
  const cylinder = new THREE.Mesh(geometry, material)
  cylinder.position.y = height / 2
  group.add(cylinder)
  
  // 创建水柱边缘 - 使用更细的线条
  const edgesGeometry = new THREE.EdgesGeometry(geometry)
  const edgesMaterial = new THREE.LineBasicMaterial({
    color: levelConfig.color,
    transparent: true,
    opacity: 0.5,       // 降低边缘线透明度
    linewidth: 1
  })
  const edges = new THREE.LineSegments(edgesGeometry, edgesMaterial)
  edges.position.y = height / 2
  group.add(edges)
  
  // 创建底部圆环效果
  const ringGeometry = new THREE.RingGeometry(0.7, 0.9, 32)
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: levelConfig.color,
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide
  })
  const ring = new THREE.Mesh(ringGeometry, ringMaterial)
  ring.rotation.x = -Math.PI / 2
  ring.position.y = 0.01  // 略微抬高以避免z-fighting
  group.add(ring)
  
  // 优化标签显示
  const labelCanvas = document.createElement('canvas')
  const ctx = labelCanvas.getContext('2d')
  labelCanvas.width = 256
  labelCanvas.height = 64
  
  // 添加渐变背景
  const gradient = ctx.createLinearGradient(0, 0, 0, 64)
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0.8)')
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0.6)')
  ctx.fillStyle = gradient
  ctx.roundRect(0, 0, 256, 64, 8)
  ctx.fill()
  
  // 添加文字阴影
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
  ctx.shadowBlur = 4
  ctx.shadowOffsetX = 0
  ctx.shadowOffsetY = 2
  
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 32px Arial'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(name, 128, 32)
  
  const labelTexture = new THREE.CanvasTexture(labelCanvas)
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 1.5),
    new THREE.MeshBasicMaterial({
      map: labelTexture,
      transparent: true,
      depthTest: false,
      opacity: 0.9
    })
  )
  
  label.position.y = height + 10
  label.rotation.x = -Math.PI / 2
  group.add(label)
  
  // 添加历史数据
  const historyData = generateHistoryData(waterDemand)
  
  // 更新用户数据
  group.userData = {
    type: 'township',
    name: name,
    waterDemand: waterDemand,
    parentRegion: style.parentRegion,
    baseHeight: style.baseHeight,
    historyData: historyData,
    demandLevel: level
  }
  
  // 转换坐标
  const coords = convertCoord(style.center)
  group.position.set(coords.x, 0, coords.y)
  
  // 将对象添加到 townshipObjects 数组
  townshipObjects.value.push(group)
  
  return group
}

// 添加鼠标悬浮事件处理
const handleMouseMove = (event) => {
  if (!camera || !scene) return
  
  const mouse = new THREE.Vector2()
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1
  
  const raycaster = new THREE.Raycaster()
  raycaster.setFromCamera(mouse, camera)
  
  const intersects = raycaster.intersectObjects(scene.children, true)
  
  // 重置所有高亮效果
  scene.traverse((object) => {
    if (object.userData?.type === 'township') {
      const cylinder = object.children[0]
      const edges = object.children[1]
      
      // 恢复默认状态
      cylinder.material.emissiveIntensity = 0.3
      edges.material.opacity = 0.6
      
      // 如果是选中的乡镇，保持高亮
      if (selectedTownship.value?.name === object.userData.name) {
        cylinder.material.emissiveIntensity = 0.8
        edges.material.opacity = 1
      }
    }
  })
  
  if (intersects.length > 0) {

    // console.log('鼠标悬浮事件：',intersects)

    let targetObject = intersects[0].object
    while (targetObject && !targetObject.userData?.type) {
      targetObject = targetObject.parent
    }
    
    if (targetObject?.userData?.type === 'township') {
      // 不是当前选中的乡镇才显示悬浮效果
      if (selectedTownship.value?.name !== targetObject.userData.name) {
        // 高亮效果
        const cylinder = targetObject.children[0]
        const edges = targetObject.children[1]
        
        cylinder.material.emissiveIntensity = 0.6
        edges.material.opacity = 0.8
        
        // 更新悬停信息
        hoveredTownship.value = {
          name: targetObject.userData.name,
          waterDemand: targetObject.userData.waterDemand * 500 ,
          parentRegion: targetObject.userData.parentRegion,
          isWarning: targetObject.userData.waterDemand * 500 > 150 // 示例阈值
        }
        
        // 更新提示框位置
        hoverPos.value = {
          x: event.clientX + 10,
          y: event.clientY + 10
        }
        
        // 预加载历史数据到图表
        if (chart && !selectedTownship.value) {
          const historyData = targetObject.userData.historyData
          chart.setOption({
            series: [{
              data: historyData.map(item => item.value),
              itemStyle: {
                color: new THREE.Color(TOWNSHIP_STYLES[targetObject.userData.name].baseColor).getHexString()
              }
            }]
          }, true) // 使用 true 参数避免完全重绘
        }
      }
    }
  } else {
    hoveredTownship.value = null
  }
}

// 添加获取射线相交对象的辅助函数
const getIntersects = (event) => {
  if (!camera || !scene) return []
  
  const mouse = new THREE.Vector2()
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1
  
  const raycaster = new THREE.Raycaster()
  raycaster.setFromCamera(mouse, camera)
  
  return raycaster.intersectObjects(scene.children, true)
}

// 添加获取点击对象的辅助函数
const getClickedObject = (intersects) => {
  if (!intersects.length) return null
  
  let targetObject = intersects[0].object
  while (targetObject && !targetObject.userData?.type) {
    targetObject = targetObject.parent
  }
  
  return targetObject
}


// 优化需水量更新函数
const updateWaterDemand = async () => {
  if (!scene) return
  
  isLoading.value = true
  
  try {
    scene.traverse((object) => {
      if (object.userData?.type === 'township') {
        // 计算总需水量
        const totalWaterDemand = calculateTotalWaterDemand(object)
        
        // 获取需水量等级和对应的固定高度
        const { level, config: levelConfig } = getWaterDemandLevel(totalWaterDemand)
        const height = levelConfig.heightUnit * object.userData.baseHeight
        
        const cylinder = object.children[0]
        const edges = object.children[1]
        const label = object.children[2]
        
        // 更新柱状图高度和颜色
        gsap.to(cylinder.material.color, {
          r: new THREE.Color(levelConfig.color).r,
          g: new THREE.Color(levelConfig.color).g,
          b: new THREE.Color(levelConfig.color).b,
          duration: 0.5
        })
        
        gsap.to(cylinder.material.emissive, {
          r: new THREE.Color(levelConfig.emissive).r,
          g: new THREE.Color(levelConfig.emissive).g,
          b: new THREE.Color(levelConfig.emissive).b,
          duration: 0.5
        })
        
        // 更新柱状图高度
        gsap.to(cylinder.scale, {
          y: height / object.userData.baseHeight,
          duration: 0.5,
          ease: 'power2.out'
        })
        
        // 更新边缘线
        gsap.to(edges.material.color, {
          r: new THREE.Color(levelConfig.emissive).r,
          g: new THREE.Color(levelConfig.emissive).g,
          b: new THREE.Color(levelConfig.emissive).b,
          duration: 0.5
        })
        
        gsap.to(edges.scale, {
          y: height / object.userData.baseHeight,
          duration: 0.5,
          ease: 'power2.out'
        })
        
        // 更新标签位置
        gsap.to(label.position, {
          y: height + 5,
          duration: 0.5,
          ease: 'power2.out'
        })
        
        // 更新用户数据
        object.userData.waterDemand = totalWaterDemand
        object.userData.demandLevel = level
        object.userData.historyData = generateHistoryData(totalWaterDemand)
        
        // 如果是当前选中的乡镇，更新数据面板
        if (selectedTownship.value?.name === object.userData.name) {
          selectedTownship.value = {
            ...selectedTownship.value,
            waterDemand: totalWaterDemand
          }
        }
      }
    })
    
    // 更新区域统计数据
    updateRegionStats()
    
  } finally {
    isLoading.value = false
  }
}

// 修改作物面积变化处理函数
const handleAreaChange = (cropValue, area) => {
  cropAreas.value[cropValue] = area
  // 不需要在这里直接调用 updateWaterDemand，因为 watch 会处理
}

// 修改作物选择处理函数
const handleCropSelect = (crop) => {
  if (selectedCrops.value.includes(crop.value)) {
    // 移除作物
    selectedCrops.value = selectedCrops.value.filter(value => value !== crop.value)
    delete cropAreas.value[crop.value]
  } else {
    // 添加作物
    if (selectedCrops.value.length < 10) {
      selectedCrops.value.push(crop.value)
      cropAreas.value[crop.value] = 0 // 初始面积为0
    }
  }
  // 不需要在这里直接调用 updateWaterDemand，因为 watch 会处理
}

// 添加季节因子计算
const getSeasonFactor = (cropType) => {
  const month = new Date().getMonth()
  switch (cropType) {
    case 'rice':
      return month >= 4 && month <= 8 ? 1.2 : 0.8 // 夏季需水量增加
    case 'corn':
      return month >= 5 && month <= 7 ? 1.1 : 0.9 // 生长期需水量增加
    case 'wheat':
      return month >= 2 && month <= 5 ? 1.1 : 0.9 // 春季需水量增加
    default:
      return 1
  }
}

// 添加土壤因子计算
const getSoilFactor = (region) => {
  switch (region) {
    case '柯城区':
      return 1.1 // 土壤保水性较好
    case '衢江区':
      return 0.9 // 土壤偏砂质
    case '龙游县':
      return 1.0 // 土壤适中
    default:
      return 1
  }
}

// 切换作物选择
const toggleCrop = (crop) => {
  const index = selectedCrops.value.indexOf(crop.value)
  if (index === -1) {
    if (selectedCrops.value.length < 10) {
      selectedCrops.value.push(crop.value)
      cropAreas.value[crop.value] = 0
    }
  } else {
    removeCrop(crop)
  }
}

// 移除作物
const removeCrop = (crop) => {
  const index = selectedCrops.value.indexOf(crop.value)
  if (index > -1) {
    selectedCrops.value.splice(index, 1)
    delete cropAreas.value[crop.value]
    updateWaterDemand()
  }
}

// 应用更改方法
const applyChanges = () => {
  updateWaterDemand()
  showPanel.value = false
}

// 添加乡镇分组数据
const TOWNSHIP_DATA = {
  '柯城区': [
    { name: '九华乡', waterDemand: 4500 },
    { name: '万田乡', waterDemand: 5200 }
  ],
  '衢江区': [
    { name: '周家乡', waterDemand: 5100 },
    { name: '云溪乡', waterDemand: 4700 },
    { name: '浮石街道', waterDemand: 4300 },
    { name: '杜泽镇', waterDemand: 5500 },
    { name: '浮石街道', waterDemand: 4300 },
    { name: '莲花镇', waterDemand: 5900 },
    { name: '高家镇', waterDemand: 4400 },
    { name: '峡川镇', waterDemand: 4900 }
  ],
  '龙游县': [
    { name: '横山镇', waterDemand: 5300 },
    { name: '塔石镇', waterDemand: 4600 },
    { name: '石佛乡', waterDemand: 5000 },
    { name: '小南海镇', waterDemand: 5000 },
    { name: '模环乡', waterDemand: 4200 }
  ]
}

// 计算分组后的乡镇列表
const groupedTownships = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()
  const grouped = {}
  
  Object.entries(TOWNSHIP_DATA).forEach(([region, townships]) => {
    const filtered = townships.filter(township => 
      !query || township.name.toLowerCase().includes(query)
    )
    if (filtered.length > 0) {
      grouped[region] = filtered
    }
  })
  
  return grouped
})

// 优化选择乡镇函数
const selectTownship = (township) => {
  // 使用射线检测优化选中
  const raycaster = new THREE.Raycaster()
  const townshipObjects = scene.children.filter(obj => 
    obj.userData?.type === 'township'
  )
  
  const targetObject = townshipObjects.find(obj => 
    obj.userData.name === township.name
  )
  
  if (targetObject) {
    // 更新选中状态
    selectedTownship.value = {
      ...township,
      ...targetObject.userData
    }
    
    // 相机动画
    const targetPos = targetObject.position.clone()
    const cameraOffset = new THREE.Vector3(15, 15, 15)
    const targetCameraPos = targetPos.clone().add(cameraOffset)
    
    gsap.to(camera.position, {
      x: targetCameraPos.x,
      y: targetCameraPos.y,
      z: targetCameraPos.z,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(targetPos)
        controls.target.copy(targetPos)
      }
    })
    
    // 高亮动画
    townshipObjects.forEach(obj => {
      const isTarget = obj === targetObject
      const cylinder = obj.children[0]
      const edges = obj.children[1]
      
      gsap.to(cylinder.scale, {
        x: isTarget ? 1.2 : 1,
        y: 1,
        z: isTarget ? 1.2 : 1,
        duration: 0.3,
        ease: 'back.out'
      })
      
      gsap.to(cylinder.material, {
        opacity: isTarget ? 1 : 0.3,
        duration: 0.3
      })
      
      gsap.to(edges.material, {
        opacity: isTarget ? 1 : 0.1,
        duration: 0.3
      })
    })
    
    // 显示数据面板
    nextTick(() => {
      updateChart(township.waterDemand)
    })
  }
}

// 添加标签管理
const townshipLabels = ref([])

// 更新标签位置
const updateLabels = () => {
  const labels = Object.values(TOWNSHIP_DATA).flat().map(township => {
    const obj = scene.children.find(obj => 
      obj.userData?.type === 'township' && obj.userData.name === township.name
    )
    
    if (!obj) return null
    
    const position = obj.position.clone()
    position.project(camera)
    
    const widthHalf = window.innerWidth / 2
    const heightHalf = window.innerHeight / 2
    const x = (position.x * widthHalf) + widthHalf
    const y = -(position.y * heightHalf) + heightHalf
    
    return {
      name: township.name,
      waterDemand: township.waterDemand,
      township,
      position: { x, y },
      style: {
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        transform: 'translate(-50%, -100%) translateY(-20px)',
        zIndex: Math.floor((-position.z + 1) * 1000)
      }
    }
  }).filter(Boolean)
  
  // 避免标签重叠
  const spacing = 40
  labels.sort((a, b) => a.position.y - b.position.y)
  
  for (let i = 1; i < labels.length; i++) {
    const current = labels[i]
    const prev = labels[i - 1]
    
    if (Math.abs(current.position.y - prev.position.y) < spacing) {
      const offset = spacing - Math.abs(current.position.y - prev.position.y)
      current.style.top = `${current.position.y + offset}px`
    }
  }
  
  townshipLabels.value = labels
}

// 处理标签悬停
const handleLabelHover = (label, isHover) => {
  const obj = scene.children.find(obj => 
    obj.userData?.type === 'township' && obj.userData.name === label.name
  )
  
  if (obj && obj !== selectedTownship.value) {
    const cylinder = obj.children[0]
    const edges = obj.children[1]
    
    gsap.to(cylinder.scale, {
      x: isHover ? 1.1 : 1,
      z: isHover ? 1.1 : 1,
      duration: 0.3,
      ease: 'back.out'
    })
    
    gsap.to(cylinder.material, {
      opacity: isHover ? 0.8 : 0.6,
      duration: 0.3
    })
    
    gsap.to(edges.material, {
      opacity: isHover ? 0.8 : 0.4,
      duration: 0.3
    })
  }
}

// 添加区域名称标签显示
const addRegionLabels = () => {
  townshipObjects.value.forEach(obj => {
    // 创建文字精灵
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    canvas.width = 256
    canvas.height = 64
    
    // 设置文字样式
    // context.font = 'bold 32px Arial'
    context.fillStyle = 'white'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    
    // 绘制文字
    context.fillText(obj.userData.name, 128, 32)
    
    // 创建纹理
    const texture = new THREE.CanvasTexture(canvas)
    const spriteMaterial = new THREE.SpriteMaterial({ 
      map: texture,
      transparent: true,
      opacity: 0.8
    })
    
    // 创建精灵
    const sprite = new THREE.Sprite(spriteMaterial)
    sprite.scale.set(5, 1.25, 1) // 调整大小
    
    // 设置位置(略微上移以避免遮挡)
    sprite.position.copy(obj.position)
    sprite.position.y += 2
    
    scene.add(sprite)
  })
}

// 生命周期钩子
onMounted(async () => {
  await initThreeJS()
  await loadMap()
  chart = initChart()
  window.addEventListener('mousemove', handleMouseMove)
  window.addEventListener('click', handleMapClick)

  if (!checkGuestPermission()) {
    ElMessage({
      type: 'warning',
      message: GUEST_MESSAGES.gisView,
      duration: 3000
    })
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('click', handleMapClick)
  if (chart) {
    chart.dispose()
  }
  if (renderer) {
    renderer.dispose()
  }
})


// 计算区域统计数据
// 添加响应式状态
const regionStatsData = ref([])

const regionStats = computed(() => {


  console.log('计算统计时的乡镇数量:', townshipObjects.value.length) // 调试用
  if (!townshipObjects.value.length) return []

  const calculateRegionDemand = (regionName) => {
    const townships = townshipObjects.value.filter(t => t.userData.parentRegion === regionName)
    console.log(`${regionName} 的乡镇:`, townships.length) // 调试用
    return townships.reduce((sum, t) => sum + t.userData.waterDemand, 0) / 10000
  }

  // 计算各区域一周需水量
  const kechengDemand = calculateRegionDemand('柯城区');
  const qujiangDemand = calculateRegionDemand('衢江区');
  const longyouDemand = calculateRegionDemand('龙游县');
  const totalDemand = kechengDemand + qujiangDemand + longyouDemand;

  return [
    {
      name: '柯城区',
      weeklyDemand: kechengDemand.toFixed(2),
      percentage: ((kechengDemand / totalDemand) * 100).toFixed(1),
      iconBg: `bg-[#${getWaterDemandLevel(kechengDemand * 10000).config.color.toString(16)}]/20`,
      trendColor: `text-[#${getWaterDemandLevel(kechengDemand * 10000).config.color.toString(16)}]`
    },
    {
      name: '衢江区',
      weeklyDemand: qujiangDemand.toFixed(2),
      percentage: ((qujiangDemand / totalDemand) * 100).toFixed(1),
      iconBg: `bg-[#${getWaterDemandLevel(qujiangDemand * 10000).config.color.toString(16)}]/20`,
      trendColor: `text-[#${getWaterDemandLevel(qujiangDemand * 10000).config.color.toString(16)}]`
    },
    {
      name: '龙游县',
      weeklyDemand: longyouDemand.toFixed(2),
      percentage: ((longyouDemand / totalDemand) * 100).toFixed(1),
      iconBg: `bg-[#${getWaterDemandLevel(longyouDemand * 10000).config.color.toString(16)}]/20`,
      trendColor: `text-[#${getWaterDemandLevel(longyouDemand * 10000).config.color.toString(16)}]`
    }
  ];
});

const totalWeeklyDemandData = ref('0.00')

// 计算总需水量
const totalWeeklyDemand = computed(() => {
  if (!regionStats.value.length) return '0.00' // 添加空值检查
  return regionStats.value.reduce((sum, region) => sum + parseFloat(region.weeklyDemand), 0).toFixed(2);
});

// 在组件挂载时初始化 Three.js
onMounted(() => {
  initThreeJS()
})

// 添加计算总需水量的函数
const calculateTotalWaterDemand = (object) => {

  let totalWaterDemand = 0

  // 获取乡镇的需水量数据
  let townshipData = MOCK_WATER_DEMAND_DATA.data[object.userData.name]

  // 计算所有选中作物的需水量总和
  selectedCrops.value.forEach(cropValue => {
    const cropType = availableCrops.find(c => c.value === cropValue)
    const area = cropAreas.value[cropValue] || 0
    
    if (cropType && area > 0) {
      // const baseWaterDemand = cropType.baseWaterDemand
      const baseWaterDemand = townshipData.weeklyDemand[0].demand
      const seasonFactor = getSeasonFactor(cropType.value)
      const soilFactor = getSoilFactor(object.userData.parentRegion)
      // const randomFactor = 0.8 + Math.random() * 0.4
      const randomFactor = 1 
      totalWaterDemand += baseWaterDemand * area * seasonFactor * soilFactor * randomFactor
      // console.log("乡镇数据111",baseWaterDemand,area,seasonFactor,soilFactor,randomFactor,totalWaterDemand);
    }
  })
  
  return Math.round(totalWaterDemand)
}


// 添加计算总需水量的函数
const calculateTotalWaterDemand1 = (parentRegion,baseWaterDemand) => {
  let totalWaterDemand = 0
  
  // 计算所有选中作物的需水量总和
  selectedCrops.value.forEach(cropValue => {
    const cropType = availableCrops.find(c => c.value === cropValue)
    const area = cropAreas.value[cropValue] || 0
    
    if (cropType && area > 0) {
      const seasonFactor = getSeasonFactor(cropType.value)
      const soilFactor = getSoilFactor(parentRegion)
      // const randomFactor = 0.8 + Math.random() * 0.4
      const randomFactor = 1 
      totalWaterDemand += baseWaterDemand * area * seasonFactor * soilFactor * randomFactor
      // console.log("乡镇数据222",baseWaterDemand,area,seasonFactor,soilFactor,randomFactor,totalWaterDemand);

    }
  })
  
  return Math.round(totalWaterDemand)
}

// 添加对作物面积和选择的监听
watch([cropAreas, selectedCrops], () => {
  // 当作物面积或选择发生变化时，更新需水量
  updateWaterDemand()
}, { deep: true })

// 更新区域统计数据
const updateRegionStats = () => {
  // 在这里添加更新区域统计数据的逻辑
  calculateRegionStats()
  console.log('区域统计数据已更新')
}

// 修改计算区域统计数据的函数
const calculateRegionStats = () => {
  const regions = {
    '柯城区': { weeklyDemand: 0, iconBg: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20', townships: [] },
    '衢江区': { weeklyDemand: 0, iconBg: 'bg-gradient-to-br from-green-500/20 to-emerald-500/20', townships: [] },
    '龙游县': { weeklyDemand: 0, iconBg: 'bg-gradient-to-br from-orange-500/20 to-amber-500/20', townships: [] }
  }

  // 遍历场景中的乡镇对象，累计各区域的需水量
  scene.traverse((object) => {
    if (object.userData?.type === 'township') {
      const parentRegion = object.userData.parentRegion
      const waterDemand = object.userData.waterDemand || 0
      
      if (regions[parentRegion]) {
        const actualDemand = waterDemand * 500
        regions[parentRegion].weeklyDemand += actualDemand
        regions[parentRegion].townships.push({
          name: object.userData.name,
          waterDemand: actualDemand
        })
      }
    }
  })

  // 计算三个区的总需水量
  const subRegionsTotalDemand = Object.values(regions).reduce((sum, region) => sum + region.weeklyDemand, 0)

  // 添加灌区数据（作为三个区的汇总）
  regions['灌区'] = {
    weeklyDemand: subRegionsTotalDemand,
    iconBg: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20',
    townships: Object.values(regions).flatMap(region => region.townships)
  }

  // 计算百分比并格式化数据
  const stats = Object.entries(regions).map(([name, data]) => ({
    name,
    weeklyDemand: Math.round(data.weeklyDemand).toString(),
    percentage: ((data.weeklyDemand / (subRegionsTotalDemand || 1)) * 100).toFixed(1),
    iconBg: data.iconBg,
    townships: data.townships.map(t => ({
      ...t,
      waterDemand: Math.round(t.waterDemand)
    }))
  }))

  // 更新响应式数据
  console.log("更新响应式统计数据",stats);
  regionStats.value = stats
  totalWeeklyDemand.value = Math.round(subRegionsTotalDemand).toString()

  const filteredStats = stats.filter(stat => stat.name !== '灌区');

  regionStatsData.value = filteredStats
  totalWeeklyDemandData.value = Math.round(subRegionsTotalDemand).toString()


  return {
    stats,
    totalWeeklyDemand: Math.round(subRegionsTotalDemand).toString()
  }
}

// 修改初始化函数
const initData = async () => {
  try {
    isLoading.value = true
    const response = await fetchWaterDemandData()
    
    if (response.code === 200) {
      // 先更新水柱
      updateWaterColumns()
      
      // 水柱更新后会自动更新区域统计数据
      const { stats, totalWeeklyDemand: total } = calculateRegionStats()
      regionStats.value = stats
      totalWeeklyDemand.value = total
    }
  } catch (error) {
    console.error('获取需水量数据失败:', error)
  } finally {
    isLoading.value = false
  }
}

// 在组件挂载时初始化数据
onMounted(() => {
  initData()
})

// 模拟API调用
const fetchWaterDemandData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_WATER_DEMAND_DATA)
    }, 500)
  })
}

// 修改更新水柱显示函数
const updateWaterColumns = () => {
  if (!scene) return
  
  const totalArea = Object.values(cropAreas.value).reduce((sum, area) => sum + area, 0)
  
  scene.traverse((object) => {
    if (object.userData?.type === 'township') {
      const townshipData = MOCK_WATER_DEMAND_DATA.data[object.userData.name]
      if (!townshipData) return

      let waterDemand = calculateWaterDemand(townshipData)
      
      if (totalArea === 0) {
        waterDemand = 0
      }
      
      const { level, config: levelConfig } = getWaterDemandLevel(waterDemand)
      
      const cylinder = object.children[0]
      const edges = object.children[1]
      const label = object.children[2]
      
      // 更新水柱颜色和材质
      cylinder.material.color.setHex(levelConfig.color)
      cylinder.material.emissive.setHex(levelConfig.color)
      cylinder.material.opacity = levelConfig.opacity
      cylinder.material.needsUpdate = true
      
      // 更新边缘线颜色
      edges.material.color.setHex(levelConfig.color)
      edges.material.needsUpdate = true
      
      // 计算水柱高度，当总面积为0时使用最小高度
      const height = totalArea === 0 ? 
        WATER_DEMAND_LEVELS.low.heightUnit : 
        levelConfig.heightUnit * object.userData.baseHeight
      
      // 更新水柱高度和位置
      gsap.to(cylinder.scale, {
        y: height / object.userData.baseHeight,
        duration: 0.5,
        ease: 'power2.out'
      })
      
      gsap.to(cylinder.position, {
        y: height / 2,  // 从地面开始
        duration: 0.5,
        ease: 'power2.out'
      })
      
      // 更新边缘线
      gsap.to(edges.position, {
        y: height / 2,
        duration: 0.5,
        ease: 'power2.out'
      })
      
      gsap.to(edges.scale, {
        y: height / object.userData.baseHeight,
        duration: 0.5,
        ease: 'power2.out'
      })
      
      // 更新用户数据
      object.userData.waterDemand = waterDemand
      object.userData.demandLevel = level
    }
  })
  
  // 直接调用 calculateRegionStats 更新统计数据
  calculateRegionStats()
}

// 监听作物面积变化
watch(cropAreas, () => {
  updateWaterColumns() // 这会同时更新水柱和区域统计数据
}, { deep: true })

// 过滤乡镇列表
const filteredTownships = computed(() => {
  if (!searchQuery.value) return []
  
  const query = searchQuery.value.toLowerCase()
  return Object.entries(TOWNSHIP_STYLES)
    .map(([name, style]) => ({
      name,
      parentRegion: style.parentRegion,
      ...style
    }))
    .filter(township => 
      township.name.toLowerCase().includes(query) ||
      township.parentRegion.toLowerCase().includes(query)
    )
})

// 修改处理乡镇选择的函数
const handleTownshipSelect = (township) => {
  // 如果是同一个乡镇被重复点击，直接返回
  if (selectedTownship.value?.name === township.name) {
    showSearchResults.value = false
    return
  }

  // 先清除现有图表
  if (chart) {
    chart.dispose();
    chart = null;
  }

  // 获取乡镇的需水量数据
  let townshipData = MOCK_WATER_DEMAND_DATA.data[township.name]
  
  // 创建新的周需水量数组，避免修改原始数据
  const weeklyDemand = townshipData.weeklyDemand.map(day => ({
    ...day,
    // 使用原始需水量计算，而不是在原有基础上累加
    demand: calculateTotalWaterDemand1(townshipData.parentRegion, day.originalDemand || day.demand)
  }))

  // 构建完整的乡镇数据对象
  selectedTownship.value = {
    ...township,
    waterDemand: weeklyDemand[0].demand,
    yearDemand: townshipData?.yearDemand || 0,
    weeklyDemand: weeklyDemand,
    trend: calculateTrend(weeklyDemand)
  }

  highlightTownship(township.name)
  updateTrendChart(selectedTownship.value)
  showSearchResults.value = false
}

// 计算趋势
const calculateTrend = (weeklyData) => {
  if (!weeklyData || weeklyData.length < 2) return 0
  const first = weeklyData[0].demand
  const last = weeklyData[weeklyData.length - 1].demand
  return Number((((last - first) / first) * 100).toFixed(1))
}

// 获取趋势样式类
const getTrendClass = (trend) => {
  if (trend > 0) return 'text-red-400'
  if (trend < 0) return 'text-green-400'
  return 'text-white'
}

// 修改高亮效果
const highlightTownship = (townshipName) => {
  scene.traverse((object) => {
    if (object.userData?.type === 'township') {
      const material = object.children[0].material
      if (object.userData.name === townshipName) {
        // 高亮效果
        material.emissiveIntensity = 1.0
        material.emissive = new THREE.Color('#0ea5e9')
        
        // 水柱动画效果
        if (object.children[0]) {
          const waterColumn = object.children[0]
          // 保存原始状态
          object.userData.originalColor = waterColumn.material.color.clone()
          object.userData.originalOpacity = waterColumn.material.opacity
          
          // 设置发光效果
          waterColumn.material.opacity = 0.9
          waterColumn.material.color.setHex(0x00a5ff)
          
          // 添加呼吸动画
          gsap.to(waterColumn.material, {
            opacity: 0.7,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
          })
        }
        
        // 添加上浮动画
        gsap.to(object.position, {
          y: 0.5,
          duration: 0.5,
          ease: 'power2.out'
        })
        
        // 添加缩放动画
        gsap.to(object.scale, {
          x: 1.1,
          y: 1.1,
          z: 1.1,
          duration: 0.5,
          ease: 'back.out(1.7)'
        })
      } else {
        // 非高亮效果
        material.emissiveIntensity = 0.2
        material.emissive = new THREE.Color('#666666')
        
        if (object.children[0]) {
          const waterColumn = object.children[0]
          waterColumn.material.opacity = 0.4
          waterColumn.material.color.setHex(0x666666)
        }
        
        // 重置位置和缩放
        gsap.to(object.position, {
          y: 0,
          duration: 0.5,
          ease: 'power2.out'
        })
        
        gsap.to(object.scale, {
          x: 0.95,
          y: 0.95,
          z: 0.95,
          duration: 0.5,
          ease: 'power2.out'
        })
      }
    }
  })
}

// 清除高亮效果
const clearTownshipHighlight = () => {
  scene.traverse((object) => {
    if (object.userData?.type === 'township') {
      const material = object.children[0].material
      material.emissiveIntensity = 0.3
      material.emissive = new THREE.Color('#ffffff')
      
      // 重置所有动画效果
      gsap.to(object.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
      gsap.to(object.position, {
        y: 0,
        duration: 0.5,
        ease: 'power2.out'
      })
      
      if (object.children[0]) {
        const waterColumn = object.children[0]
        gsap.killTweensOf(waterColumn.material)
        gsap.killTweensOf(waterColumn.material.color)
        
        // 恢复到原始状态
        if (object.userData.originalColor) {
          gsap.to(waterColumn.material.color, {
            r: object.userData.originalColor.r,
            g: object.userData.originalColor.g,
            b: object.userData.originalColor.b,
            duration: 0.5,
            ease: 'power2.out'
          })
          delete object.userData.originalColor
        }
        if (object.userData.originalOpacity !== undefined) {
          waterColumn.material.opacity = object.userData.originalOpacity
          delete object.userData.originalOpacity
        }
      }
    }
  })
}

// 修改趋势图配置
const updateTrendChart = (township) => {
  if (!township || !township.weeklyDemand || !chartContainer.value) return
  
  // 清除旧图表
  if (chart) {
    chart.dispose()
  }
  
  chart = echarts.init(chartContainer.value)
  const option = {
    grid: {
      top: 8,
      right: 8,
      bottom: 24,
      left: 40,
      containLabel: true
    },
    tooltip: {
      trigger: 'axis',
      formatter: '{b}<br/>需水量: {c} 万m³',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      borderColor: '#0ea5e9',
      borderWidth: 1,
      textStyle: {
        color: '#fff'
      },
      extraCssText: 'backdrop-filter: blur(4px);'
    },
    xAxis: {
      type: 'category',
      data: township.weeklyDemand.map((_, index) => `Day ${index + 1}`),
      axisLine: {
        lineStyle: { color: 'rgba(255,255,255,0.2)' }
      },
      axisLabel: { color: 'rgba(255,255,255,0.6)' }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: { color: 'rgba(255,255,255,0.2)' }
      },
      splitLine: {
        lineStyle: { color: 'rgba(255,255,255,0.1)' }
      },
      axisLabel: { color: 'rgba(255,255,255,0.6)' }
    },
    series: [{
      data: township.weeklyDemand.map(day => day.demand),
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: {
        width: 3,
        color: '#0ea5e9',
        shadowColor: 'rgba(14, 165, 233, 0.5)',
        shadowBlur: 10
      },
      itemStyle: {
        color: '#0ea5e9',
        borderWidth: 2,
        borderColor: '#fff',
        shadowColor: 'rgba(14, 165, 233, 0.5)',
        shadowBlur: 10
      },
      areaStyle: {
        opacity: 0.2,
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#0ea5e9' },
          { offset: 1, color: 'rgba(14, 165, 233, 0.1)' }
        ])
      },
      emphasis: {
        scale: true,
        focus: 'series'
      },
      animation: true,
      animationDuration: 1000,
      animationEasing: 'cubicOut'
    }]
  }
  
  chart.setOption(option)
}

// 在组件卸载时销毁图表
onBeforeUnmount(() => {
  if (chart) {
    chart.dispose()
    chart = null
  }
})

// 监听窗口大小变化
window.addEventListener('resize', () => {
  if (chart) {
    chart.resize()
  }
})

// 添加搜索相关的处理函数
const handleSearchInput = () => {
  showSearchResults.value = searchQuery.value.length > 0
}

// 2. 添加恢复样式函数
const restoreAllTownshipsStyle = () => {
  scene.traverse((object) => {
    if (object.userData?.type === 'township') {
      const material = object.children[0].material
      material.emissiveIntensity = 0.5
      material.emissive = new THREE.Color('#ffffff')
      
      if (object.children[0]) {
        const waterColumn = object.children[0]
        // 清除所有动画
        gsap.killTweensOf(waterColumn.material)
        
        // 恢复原始状态
        if (object.userData.originalColor) {
          waterColumn.material.color.copy(object.userData.originalColor)
          delete object.userData.originalColor
        } else {
          waterColumn.material.color.setHex(0x0ea5e9)
        }
        
        if (object.userData.originalOpacity !== undefined) {
          waterColumn.material.opacity = object.userData.originalOpacity
          delete object.userData.originalOpacity
        } else {
          waterColumn.material.opacity = 0.6
        }
      }
      
      // 重置位置和缩放
      gsap.to(object.position, {
        y: 0,
        duration: 0.5,
        ease: 'power2.out'
      })
      
      gsap.to(object.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.5,
        ease: 'power2.out'
      })
    }
  })
}

// 3. 修改关闭趋势图的处理
const closeTrendPanel = () => {
  // 清除选中状态
  selectedTownship.value = null
  
  // 重置搜索框和搜索状态
  searchQuery.value = ''
  showSearchResults.value = false
  filteredTownships.value = []
  
  // 恢复所有水柱的初始状态
  scene.traverse((object) => {
    if (object.userData?.type === 'township') {
      // 清除所有动画
      if (object.children[0]) {
        const waterColumn = object.children[0]
        gsap.killTweensOf(waterColumn.material)
        gsap.killTweensOf(waterColumn.material.color)
      }
      
      // 重置位置和缩放
      gsap.to(object.position, {
        y: 0,
        duration: 0.3,
        ease: 'power2.out'
      })
      
      gsap.to(object.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
    }
  })
  
  // 调用水柱更新方法恢复颜色
  updateWaterColumns()
  
  // 清除图表
  if (chart) {
    chart.clear()
  }
}

// 修改清除选择的处理函数
const clearSelection = () => {
  closeTrendPanel()
}

// 修改搜索清除的处理函数
const handleSearchClear = () => {
  searchQuery.value = ''
  showSearchResults.value = false
  filteredTownships.value = []
  
  // 如果没有选中的乡镇，恢复所有水柱样式
  if (!selectedTownship.value) {
    // 清除动画后调用更新方法
    scene.traverse((object) => {
      if (object.userData?.type === 'township' && object.children[0]) {
        const waterColumn = object.children[0]
        gsap.killTweensOf(waterColumn.material)
        gsap.killTweensOf(waterColumn.material.color)
      }
    })
    updateWaterColumns()
  }
}
//IDW 反距离插值逻辑实现
// 1. 添加新的响应式状态
const longitude = ref(null)
const latitude = ref(null)
const selectedPoint = ref({ lng: 0, lat: 0 })
const showPointDemandPanel = ref(false)
const pointChartContainer = ref(null)
let pointChart = null

// 2. 计算属性：验证坐标是否有效
// 更新坐标验证逻辑
const isValidCoordinates = computed(() => {
  return longitude.value >= 118.50 && 
         longitude.value <= 119.21 && 
         latitude.value >= 28.50 && 
         latitude.value <= 29.19
})

// 3. 反距离加权插值计算
const calculateIDWcalculateIDW = (point, townshipData) => {
  const townsWithDistance = townshipData
    .filter(township => township.coordinates)
    .map(township => {
      const distance = Math.sqrt(
        Math.pow(point.lng - township.coordinates.lng, 2) +
        Math.pow(point.lat - township.coordinates.lat, 2)
      ) * 111 // 转换为大致公里数

      return {
        name: township.name,
        waterDemand: township.waterDemand,
        distance: distance,
        weight: 1 / Math.pow(distance, 2)
      }
    })
    .sort((a, b) => a.distance - b.distance)
     

  // 计算总权重
  const totalWeight = townsWithDistance.reduce((sum, point) => sum + point.weight, 0)

  // 添加归一化权重
  nearestPoints.value = townsWithDistance.map(point => ({
    ...point,
    normalizedWeight: point.weight / totalWeight
  }))
}

// 4. 处理地图点击事件
const handleMapClick = (e) => {

  if (activePanel.value !== 'coordinate') return;

  // if (longitude.value || latitude.value) return;

  let latLng = null

  if (!camera || !scene) return
  const mouse = new THREE.Vector2()
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
  
  const raycaster = new THREE.Raycaster()
  raycaster.setFromCamera(mouse, camera)
  
  const intersects = raycaster.intersectObjects(scene.children, true)

  if (intersects.length > 0) {

    // console.log('鼠标点击事件：',intersects)

    const intersection = intersects[0]

    // console.log('intersection1111',intersection)
    const worldPosition = intersection.point // 获取世界坐标

    // **转换为经纬度**
    latLng = worldToLatLng(worldPosition)
    console.log('点击的经纬度:', latLng)
  }

  if (!latLng) return


  const lng = Number(latLng.lng.toFixed(6));
  const lat = Number(latLng.lat.toFixed(6));
  // console.log('点击事件',lng,lat)

  // 检查点击位置是否在有效范围内
  if (lng >= 118.50 && lng <= 119.21 && lat >= 28.50 && lat <= 29.19) {
    // 更新经纬度输入值
    longitude.value = lng;
    latitude.value = lat;
    
    // 更新选中点位
    selectedPoint.value = { lng, lat };
    
    // 触发需水量计算
    // calculatePointDemand();
  } else {
    // 可以添加提示：点击位置超出范围
    ElMessage({
      message: '请在灌区范围内选择点位',
      type: 'warning'
    });
  }
};

// 5. 计算点位需水量

// 添加状态变量 IDW 自动思考动画实现 xaiojuzi
const showIDWProcess = ref(false)
const currentStep = ref(1)
const nearestPoints = ref([])
const interpolatedValue = ref(0)
const isThinking = ref(false)

// 修改计算点位需水量的函数
const calculatePointDemand = async () => {


  showPointDemandPanel.value = false
  
  const point = {
    lng: longitude.value || selectedPoint.value.lng,
    lat: latitude.value || selectedPoint.value.lat
  }

  // 显示计算过程面板
  showIDWProcess.value = true
  currentStep.value = 1
  isThinking.value = true

  //   // console.log('从 regionStatsData 获取需水量数据',regionStatsData.value)
//   // 从 regionStatsData 获取需水量数据
  // 处理转换数据
  const townshipData = regionStatsData.value.flatMap(region =>
    region.townships.map(township => ({
      name: township.name,
      waterDemand: township.waterDemand,
      coordinates: TOWNSHIP_STYLES[township.name]
        ? { lat: TOWNSHIP_STYLES[township.name].center[1], lng: TOWNSHIP_STYLES[township.name].center[0] }
        : null
    }))
  )

  console.log('乡镇数据',townshipData)

  // 计算距离和权重  // 3. 反距离加权插值计算
  calculateIDWcalculateIDW(point, townshipData)

  // 自动过渡步骤1
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // 进入步骤2
  currentStep.value = 2
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // 计算插值结果
  interpolatedValue.value = nearestPoints.value.reduce((sum, point) => {
    return sum + point.waterDemand * point.normalizedWeight
  }, 0)
  
  // console.log('插值结果', interpolatedValue.value)

  // 进入步骤3
  currentStep.value = 3
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // 自动完成过程
  isThinking.value = false
  showIDWProcess.value = false
  
  // 更新图表并显示结果面板
  updatePointDemandChart(interpolatedValue.value)
  showPointDemandPanel.value = true
  

}

// 6. 更新点位需水量趋势图
const updatePointDemandChart = (demand) => {
  // 先显示面板
  showPointDemandPanel.value = true

  // 等待 DOM 更新完成后再初始化图表
  nextTick(() => {
    if (!pointChartContainer.value) {
      console.error('Chart container not found')
      return
    }

    // 销毁旧的图表实例
    if (pointChart) {
      pointChart.dispose()
    }

    // 创建新的图表实例
    pointChart = echarts.init(pointChartContainer.value)
    console.log('Chart initialized:', pointChart)

    // 生成数据
    const dates = []
    const trendData = []
    const baseDate = new Date()

    for (let i = 0; i < 7; i++) {
      const date = new Date(baseDate)
      date.setDate(baseDate.getDate() + i)
      dates.push(date.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }))
      
      const dayFactor = Math.sin(i * 0.5) * 0.1
      trendData.push(Math.round(demand * (1 + dayFactor)))
    }

    console.log('Chart data:', { dates, trendData })

    const option = {
      backgroundColor: 'transparent',
      grid: {
        top: 40,
        right: 20,
        bottom: 40,
        left: 50,
        containLabel: true
      },

      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        textStyle: { color: '#fff' },
        formatter: (params) => {
        const data = params[0]
        return `${data.name}<br/>预计需水量: ${data.value.toLocaleString()}万m³/天`
      }
      },
      xAxis: {
        type: 'category',
        data: dates,
        boundaryGap: false,
        axisLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.3)' } },
        axisLabel: { color: 'rgba(255, 255, 255, 0.6)' }
      },
      yAxis: {
        type: 'value',
        name: '需水量 (万m³/天)',
        nameTextStyle: { color: 'rgba(255, 255, 255, 0.6)' },
        axisLine: { show: true, lineStyle: { color: 'rgba(255, 255, 255, 0.3)' } },
        axisLabel: { color: 'rgba(255, 255, 255, 0.6)' },
        splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.1)' } }
      },
      series: [{
        name: '预测需水量',
        type: 'line',
        data: trendData,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: {
          color: '#0ea5e9',
          borderColor: '#fff',
          borderWidth: 2
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(14, 165, 233, 0.3)' },
            { offset: 1, color: 'rgba(14, 165, 233, 0)' }
          ])
        }
      }]
    }

    // 设置配置并重绘
    try {
      pointChart.setOption(option)
      console.log('Chart option set successfully')
    } catch (error) {
      console.error('Error setting chart option:', error)
    }
  })
}

// 7. 关闭面板
const closePointDemandPanel = () => {
  showPointDemandPanel.value = false
  if (pointChart) {
    pointChart.dispose()
    pointChart = null
  }
}




// 监听容器大小变化
watch(() => showPointDemandPanel.value, (newVal) => {
  if (newVal && pointChart) {
    nextTick(() => {
      pointChart.resize()
    })
  }
})

// 在组件卸载时销毁图表
onUnmounted(() => {
  if (pointChart) {
    pointChart.dispose()
  }
})

// 添加窗口大小变化监听
onMounted(() => {
  window.addEventListener('resize', () => {
    if (pointChart) {
      pointChart.resize()
    }
  })
})

// 在组件卸载时移除监听
onUnmounted(() => {
  window.removeEventListener('resize', () => {
    if (pointChart) {
      pointChart.resize()
    }
  })
  if (pointChart) {
    pointChart.dispose()
  }
})



// 添加自定义样式
const style = document.createElement('style')
style.textContent = `
  .el-input-number.is-controls-right .el-input__wrapper {
    background: transparent !important;
    border-color: rgba(255, 255, 255, 0.3) !important;
  }
  
  .el-input-number.is-controls-right .el-input__wrapper:hover {
    border-color: rgba(255, 255, 255, 0.5) !important;
  }
  
  .el-input-number.is-controls-right .el-input__wrapper.is-focus {
    border-color: rgb(14, 165, 233) !important;
    box-shadow: 0 0 0 2px rgba(14, 165, 233, 0.2) !important;
  }
  
  .el-input-number.is-controls-right .el-input__inner {
    color: white !important;
  }
  
  .el-input-number.is-controls-right .el-input-number__decrease,
  .el-input-number.is-controls-right .el-input-number__increase {
    background: rgba(255, 255, 255, 0.1) !important;
    border-color: rgba(255, 255, 255, 0.3) !important;
    color: white !important;
  }
  
  .el-input-number.is-controls-right .el-input-number__decrease:hover,
  .el-input-number.is-controls-right .el-input-number__increase:hover {
    background: rgba(255, 255, 255, 0.2) !important;
  }
`
document.head.appendChild(style)

// 重置坐标
const resetCoordinates = () => {
  longitude.value = null
  latitude.value = null
  closePointDemandPanel()
}


// 添加切换面板变量
const activePanel = ref('search')

// 切换面板函数
const switchPanel = (panel) => {
  if (panel === 'crop') {
    showPanel.value = true
    resetCoordinates()
    clearSelection()
  }else if (panel === 'search') {
    showPanel.value = false
    resetCoordinates()
  }else if (panel === 'coordinate') {
    showPanel.value = false
    clearSelection()
  }
  activePanel.value = panel
  
}


// 在 setup 中添加
const processContent = ref(null)

// 监听 currentStep 变化自动滚动到底部
watch(currentStep, async (newStep) => {
  if (!processContent.value) return
  
  // 等待 DOM 更新完成
  await nextTick()
  
  // 滚动到底部
  processContent.value.scrollTo({
    top: processContent.value.scrollHeight,
    behavior: 'smooth'
  })
})


</script> 

<style scoped>
/* 添加全局滚动限制 */
:deep(body) {
  overflow: hidden;
  overscroll-behavior: none;
  position: fixed;
  width: 100%;
  height: 100%;
}

/* 自定义滚动条样式 */
.scrollbar-thin::-webkit-scrollbar {
  width: 4px;
}

.scrollbar-thin::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 2px;
}

.scrollbar-thin::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
}

.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* 输入框样式优化 */
:deep(.el-input-number) {
  width: 100% !important;
}

:deep(.el-input-number .el-input__wrapper) {
  background-color: rgba(255, 255, 255, 0.05);
  box-shadow: none !important;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

:deep(.el-input-number .el-input__wrapper:hover) {
  border-color: #06b6d4;
}

:deep(.el-input-number .el-input__inner) {
  color: white !important;
  text-align: center;
}

/* 添加乡镇标签组件 */
.township-label {
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  pointer-events: auto;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transform-origin: center bottom;
}

.township-label:hover {
  transform: translate(-50%, -100%) translateY(-20px) scale(1.05);
  background: rgba(0, 0, 0, 0.8);
  border-color: rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.2),
              0 0 20px rgba(6, 182, 212, 0.3);
}

.township-label.is-selected {
  background: linear-gradient(45deg, rgba(6, 182, 212, 0.8), rgba(59, 130, 246, 0.8));
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 16px rgba(6, 182, 212, 0.3);
  animation: pulse 2s infinite;
}

.label-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
}

.label-text {
  font-weight: 500;
}

.label-value {
  font-size: 10px;
  opacity: 0.8;
}

.label-arrow {
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid rgba(0, 0, 0, 0.6);
}

@keyframes pulse {
  0% { transform: translate(-50%, -100%) translateY(-20px) scale(1); }
  50% { transform: translate(-50%, -100%) translateY(-20px) scale(1.05); }
  100% { transform: translate(-50%, -100%) translateY(-20px) scale(1); }
}

/* 修改面板位置和样式 */
.region-stats-panel {
  position: fixed;
  bottom: 24px; /* 改为固定在底部 */
  left: 56%;
  transform: translateX(-50%);
  display: flex;
  flex-wrap: nowrap; /* 防止换行 */
  gap: 16px;
  padding: 0 24px;
  width: fit-content;
  max-width: calc(100vw - 48px); /* 防止溢出屏幕 */
  overflow-x: auto; /* 允许横向滚动 */
  z-index: 40;
  
  /* 隐藏滚动条但保持功能 */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
  
  /* 添加渐变背景 */
  /* background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 16px; */
}

/* 优化卡片样式 */
.stat-card {
  flex: 0 0 auto;
  width: 260px;
  background: rgba(15, 23, 42, 0.85); /* 稍微加深卡片背景 */
  backdrop-filter: blur(12px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 16px;
  transition: all 0.3s ease;
  
  @media (max-width: 1440px) {
    width: 240px;
    padding: 14px;
  }
  
  @media (max-width: 1280px) {
    width: 220px;
    padding: 12px;
  }
}

/* 总量卡片特殊样式 */
.total-card {
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(13, 25, 48, 0.8));
  border: 1px solid rgba(6, 182, 212, 0.2);
}

.stat-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.08);
}

/* 调整文字大小 */
.region-name {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stat-value .number {
  font-size: 1.5rem;
  font-weight: 600;
  color: #06b6d4;
  
  @media (max-width: 1280px) {
    font-size: 1.25rem;
  }
}

.stat-value .unit {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  margin-left: 4px;
  
  @media (min-width: 1920px) {
    font-size: 0.875rem;
  }
}

.stat-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  
  @media (min-width: 1920px) {
    font-size: 0.875rem;
  }
}


.panel-header {
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.panel-header h3 {
  font-size: 18px;
  font-weight: 500;
}

.close-btn {
  padding: 4px;
  border-radius: 6px;
  transition: all 0.3s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.panel-content {
  padding: 16px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-item .label {
  opacity: 0.6;
}

.detail-item .value {
  font-weight: 500;
}

/* 添加需水量等级的指示器样式 */
.demand-level-indicator {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.demand-level-low {
  background-color: #00ff00;
  box-shadow: 0 0 8px rgba(0, 255, 0, 0.5);
}

.demand-level-medium {
  background-color: #00bcd4;
  box-shadow: 0 0 8px rgba(0, 188, 212, 0.5);
}

.demand-level-high {
  background-color: #ffa726;
  box-shadow: 0 0 8px rgba(255, 167, 38, 0.5);
}

.demand-level-critical {
  background-color: #ff5252;
  box-shadow: 0 0 8px rgba(255, 82, 82, 0.5);
}

.township-search-panel {
  position: fixed;
  top: 20px;
  left: 20px;
  width: 300px;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  padding: 12px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.search-box {
  position: relative;
}

/* 修改搜索结果列表样式 */
.search-results {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  border: 1px solid rgba(14, 165, 233, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  z-index: 1500;  /* 与搜索容器保持同级 */
}

.search-result-item {
  padding: 10px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
}

.search-result-item:hover,
.search-result-item.active {
  background: #f0f9ff;
  color: #0ea5e9;
}

.township-region {
  font-size: 0.875rem;
  color: #666;
}

/* 修改趋势图面板样式 */
.trend-chart-panel {
  position: fixed;
  top: 20px;
  right: 20px;
  width: 400px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 16px;
  transform: translateX(120%);
  transition: transform 0.3s;
  z-index: 1000;
}

.trend-chart-panel.panel-visible {
  transform: translateX(0);
}

.trend-chart {
  height: 300px;
}

/* 添加输入框样式 */
:deep(.el-input__wrapper) {
  background: white !important;
  box-shadow: 0 0 0 1px #e5e7eb !important;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #0ea5e9 !important;
}

:deep(.el-input__inner) {
  height: 40px;
}

:deep(.el-input__prefix) {
  color: #9ca3af;
}



.search-container {
  position: relative;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  padding: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1500;  /* 提高搜索容器的层级 */
}

/* 搜索框样式 */
:deep(.el-input__wrapper) {
  background: transparent !important;
  box-shadow: none !important;
  border-radius: 8px;
  transition: all 0.3s;
}

:deep(.el-input__wrapper:hover) {
  background: rgba(255, 255, 255, 0.1) !important;
}

.search-icon {
  color: #64748b;
  font-size: 16px;
}

/* 搜索结果列表样式 */
.search-results {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  z-index: 1500;  /* 确保搜索结果列表在最上层 */
}

.search-results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  font-size: 14px;
  color: #64748b;
}

.reset-btn {
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12px;
  color: #0ea5e9;
  transition: all 0.3s;
}

.reset-btn:hover {
  background: rgba(14, 165, 233, 0.1);
}

.results-list {
  max-height: 300px;
  overflow-y: auto;
}

.result-item {
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.3s;
}

.result-item:hover,
.result-item.active {
  background: rgba(14, 165, 233, 0.1);
}

.item-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.item-name {
  font-weight: 500;
  color: #1e293b;
}

.item-region {
  font-size: 12px;
  color: #64748b;
}

/* 作物配置按钮样式 */
.crop-config-btn {
  position: relative;
  overflow: hidden;
}

.crop-config-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0));
  transform: translateX(-100%);
  transition: transform 0.6s;
}

.crop-config-btn:hover::before {
  transform: translateX(100%);
}

/* 选中指示器动画 */
@keyframes pulse {
  0% { transform: scale(0.95); opacity: 0.5; }
  50% { transform: scale(1.05); opacity: 0.8; }
  100% { transform: scale(0.95); opacity: 0.5; }
}

.crop-config-btn .indicator {
  animation: pulse 2s infinite;
}

/* 经纬度输入面板 */
.coordinate-input-panel {
  position: fixed;
  top: calc(9.5rem); /* 搜索面板下方固定距离 */
  left: 30.5em; /* 与搜索面板对齐 */
  /* width: 320px; */
  transform: translateX(-50%);
  width: 20rem;
  z-index: 1000;


  /* 
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(12px);
  border-radius: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.75rem; */

  
  /* 响应式布局 */
  @media (max-width: 64rem) {
    width: 18rem;
  }
  
  @media (max-width: 48rem) {
    width: 16rem;
  }
  
  @media (max-width: 40rem) {
    width: 90%;
    left: 50%;
    transform: translateX(-50%);
    top: auto;
    bottom: 10rem; /* 在移动端时，保持在搜索面板和数据面板之间 */
  }
}

/* .input-container {
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.input-group label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
} */

/* 点位需水量面板 */
.point-demand-panel {
  position: fixed;
  top: 370px;
  left: 300px;
  width: 470px;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  z-index: 1200;
}

.panel-header {
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.coordinates {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.trend-chart {
  height: 300px;
  padding: 16px;
}

/* 点位标记动画 */
@keyframes pulse {
  0% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.5); opacity: 0.3; }
  100% { transform: scale(1); opacity: 0.6; }
}

.point-marker {
  animation: pulse 2s infinite;
}

/* 输入框样式 */
.coordinate-input .el-input__wrapper {
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(6, 182, 212, 0.2) !important;
  border-radius: 8px !important;
  transition: all 0.3s ease;
}

.coordinate-input .el-input__wrapper:hover {
  border-color: rgba(6, 182, 212, 0.4) !important;
  background: rgba(255, 255, 255, 0.08) !important;
}

.coordinate-input .el-input__wrapper.is-focus {
  border-color: rgba(6, 182, 212, 0.6) !important;
  box-shadow: 0 0 0 2px rgba(6, 182, 212, 0.1) !important;
}

.coordinate-input .el-input__inner {
  color: rgba(255, 255, 255, 0.9) !important;
  height: 36px !important;
  font-size: 0.875rem !important;
}

.coordinate-input .el-input__prefix {
  margin-right: 8px;
}

.coordinate-input .el-input-number__decrease,
.coordinate-input .el-input-number__increase {
  background: transparent !important;
  border-color: rgba(6, 182, 212, 0.2) !important;
  color: rgba(255, 255, 255, 0.6) !important;
  transition: all 0.3s ease;
}

.coordinate-input .el-input-number__decrease:hover,
.coordinate-input .el-input-number__increase:hover {
  background: rgba(6, 182, 212, 0.1) !important;
  color: rgba(255, 255, 255, 0.9) !important;
}

/* 错误状态 */
.coordinate-input.is-error .el-input__wrapper {
  border-color: rgba(239, 68, 68, 0.4) !important;
}

/* 禁用状态 */
.coordinate-input.is-disabled .el-input__wrapper {
  opacity: 0.5;
  cursor: not-allowed;
}



/* 其他样式保持不变 */

.idw-process-panel {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 480px;
  max-height: calc(100vh - 200px);
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  border: 1px solid rgba(6, 182, 212, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  z-index: 1100; /* 确保高于 region-stats-panel */
}


.process-step {
  animation: fadeIn 0.3s ease;
}

.point-item, .weight-item {
  background: rgba(255, 255, 255, 0.05);
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 8px;
}

.panel-footer {
  padding: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: flex-end;
}

.next-btn, .complete-btn {
  padding: 8px 16px;
  border-radius: 8px;
  background: linear-gradient(to right, #0ea5e9, #2563eb);
  color: white;
  font-weight: 500;
  transition: all 0.3s;
}

.next-btn:hover, .complete-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}


.process-content {
  height: 500px;
  max-height: calc(100vh - 300px); /* 留出底部空间给区域统计卡片 */
  overflow-y: auto;
  scroll-behavior: smooth;
  padding: 20px;
}

/* 优化滚动条样式 */
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: rgba(6, 182, 212, 0.3) transparent;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: rgba(6, 182, 212, 0.3);
  border-radius: 2px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: rgba(6, 182, 212, 0.5);
}

/* 区域统计卡片容器 */
.stats-container {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 40;
  display: flex;
  gap: 12px; /* 减小间距 */
  padding: 0 24px;
  width: fit-content; /* 修改为自适应宽度 */
  justify-content: center;
  flex-wrap: nowrap; /* 强制不换行 */
}

.stat-card {
  flex: 0 0 auto;
  width: 220px; /* 减小默认宽度 */
  min-width: 200px; /* 设置最小宽度 */
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 12px; /* 减小内边距 */
  transition: all 0.3s ease;
  
  /* 适应不同屏幕 */
  @media (min-width: 1920px) {
    width: 280px;
    padding: 16px;
  }
  
  @media (max-width: 1440px) {
    width: 200px;
    padding: 10px;
  }
}

.stat-card:hover {
  transform: translateY(-8px);
  background: rgba(15, 23, 42, 0.85);
  border-color: rgba(6, 182, 212, 0.3);
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.region-name {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.9);
  
  @media (min-width: 1920px) {
    font-size: 1rem;
  }
}

.stat-value {
  margin-bottom: 8px;
}

.stat-value .number {
  font-size: 1.25rem;
  font-weight: 600;
  color: #06b6d4;
  
  @media (min-width: 1920px) {
    font-size: 1.5rem;
  }
}

.stat-value .unit {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  margin-left: 4px;
  
  @media (min-width: 1920px) {
    font-size: 0.875rem;
  }
}

.stat-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  
  @media (min-width: 1920px) {
    font-size: 0.875rem;
  }
}

/* 添加父容器样式 */
.gis-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

/* 地图容器样式 */
.map-container {
  width: 100%;
  height: 100%;
}



/* 区域统计面板样式 */
.stats-container {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 40;
  display: flex;
  gap: 12px;
  padding: 0 24px;
  width: fit-content;
  max-width: calc(100vw - 48px);
  overflow-x: auto;
  
  /* 隐藏滚动条但保持功能 */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

/* 统计卡片样式 */
.stat-card {
  flex: 0 0 auto;
  width: 220px;
  min-width: 200px;
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 12px;
  transition: all 0.3s ease;
  
  /* 响应式调整 */
  @media (min-width: 1920px) {
    width: 280px;
    padding: 16px;
  }
  
  @media (max-width: 1440px) {
    width: 200px;
    padding: 10px;
  }
  
  @media (max-width: 640px) {
    width: 180px;
    padding: 8px;
  }
}

/* 切换按钮组样式 */
/* 切换按钮组 */
.toggle-button-group {
  position: absolute;
  top: 5rem;
  right: 50%;
  transform: translateX(50%);
  z-index: 1000;
  display: flex;
  gap: 0.5rem;
  padding: 0.25rem;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(0.75rem);
  border-radius: 0.5rem;
  
  @media (max-width: 40rem) {
    width: 90%;
    justify-content: center;
    top: auto;
    bottom: 22rem;
  }
} 

/* 趋势图面板样式 */
.trend-panel {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90%;
  max-width: 480px;
  max-height: calc(100vh - 200px);
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  border: 1px solid rgba(6, 182, 212, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  z-index: 1100;
  overflow-y: auto;
  
  @media (max-width: 640px) {
    width: calc(100% - 32px);
    max-height: calc(100vh - 160px);
  }
}

/* 搜索面板样式 - 放在切换按钮组下方 */
.search-panel {
  position: fixed;
  top: 10rem;
  left: 30.5em;
  transform: translateX(-50%);
  width: 20rem;
  max-width: 90%;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(12px);
  border-radius: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  z-index: 1600;  /* 确保在详情面板之上 */
  
  @media (max-width: 64rem) {
    width: 18rem;
  }
  
  @media (max-width: 48rem) {
    width: 16rem;
  }
  
  @media (max-width: 40rem) {
    width: 90%;
    left: 50%;
    transform: translateX(-50%);
    top: auto;
    bottom: 8rem;
  }
}

/* 区域统计面板样式 */
.stats-container {
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 40;
  display: flex;
  gap: 0.75rem;
  padding: 0 1.5rem;
  width: fit-content;
  max-width: 90%;
  overflow-x: auto;
}

/* 数据面板样式 */
.township-detail-panel {
  position: fixed;
  top: calc(10rem + 6rem); /* 搜索面板下方固定距离 */
  left: 30.5em; /* 与搜索面板对齐 */
  transform: translateX(-50%);
  width: 22.5rem;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(12px);
  border-radius: 0.75rem;
  border: 1px solid rgba(6, 182, 212, 0.3);
  box-shadow: 0 0.5rem 2rem rgba(0, 0, 0, 0.2);
  z-index: 1300;  /* 保持详情面板在较低层级 */
  color: white;
  overflow-y: auto;
  transition: all 0.3s ease;
  
  /* 响应式布局 */
  @media (max-width: 64rem) {
    width: 20rem;
  }
  
  @media (max-width: 48rem) {
    width: 18rem;
  }
  
  @media (max-width: 40rem) {
    width: 90%;
    left: 50%;
    top: auto;
    bottom: 15rem; /* 在移动端时，保持在搜索面板上方 */
    max-height: 40vh;
  }
}

/* 趋势图面板样式 */
.trend-panel {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90%;
  max-width: 30rem;
  max-height: calc(100vh - 12.5rem);
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(12px);
  border-radius: 0.75rem;
  border: 1px solid rgba(6, 182, 212, 0.2);
  box-shadow: 0 0.5rem 2rem rgba(0, 0, 0, 0.3);
  z-index: 1100;
  overflow-y: auto;
  
  @media (max-width: 40rem) {
    width: calc(100% - 2rem);
    max-height: calc(100vh - 10rem);
  }
}

/* 统一的父容器 */
.gis-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

/* 地图容器 */
.map-container {
  width: 100%;
  height: 100%;
}

/* 地图标题 */
.page-title {
  position: fixed;
  top: 5.25rem;
  left: 55%;
  transform: translateX(-50%);
  z-index: 1000;
  padding: 1rem 2rem;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(12px);
  border-radius: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 0.5rem 2rem rgba(0, 0, 0, 0.2);
  text-align: center;
  width: fit-content;
  max-width: calc(100% - 3rem);
  
  h1 {
    font-size: 1.5rem;
    font-weight: 600;
    
    @media (max-width: 64rem) {
      font-size: 1.25rem;
    }
  }
  
  /* 响应式布局 */
  @media (max-width: 64rem) {
    padding: 0.75rem 1.5rem;
  }
  
  @media (max-width: 48rem) {
    padding: 0.75rem 1.25rem;
    top: 1rem;
  }
  
  @media (max-width: 40rem) {
    width: calc(100% - 2rem);
    padding: 0.5rem 1rem;
    
    h1 {
      font-size: 1.125rem;
    }
  }
}

/* 作物筛选面板 */
.crop-panel {
  position: fixed;
  top: 6rem;
  right: 1.5rem;
  width: 22.5rem;
  height: calc(100vh - 12rem);
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(12px);
  border-radius: 0.75rem;
  border: 1px solid rgba(6, 182, 212, 0.3);
  box-shadow: 0 0.5rem 2rem rgba(0, 0, 0, 0.2);
  z-index: 1100;
  display: flex;
  flex-direction: column;
  overflow: hidden; /* 修改为 hidden */

  /* 响应式布局部分保持不变... */
}

/* 作物面板内容区域 */
.crop-panel-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  gap: 1rem;
  overflow: hidden; /* 修改为 hidden */
}

/* 作物选择区域 - 固定高度 */
.crop-selection {
  flex: 0 0 auto;
  max-height: 12rem; /* 限制作物选择区域高度 */
  overflow-y: auto;
  padding-right: 0.5rem;
  
  /* 滚动条样式保持不变... */
}

/* 已选作物区域 - 可滚动区域 */
.selected-crops {
  flex: 1;
  overflow-y: auto;
  padding-right: 0.5rem;
  
  /* 限制显示高度为两个项目 */
  max-height: calc(5.5rem * 2 + 1rem); /* 每个项目高度5.5rem + 间距1rem */
  
  /* 滚动条样式保持不变... */
}

/* 作物项样式 */
.crop-item {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.75rem;
  padding: 1rem;
  margin-bottom: 1rem;
  height: 5.5rem; /* 固定每个项目的高度 */
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
}


/* 区域统计面板 */
.stats-container {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 900;
  display: flex;
  gap: 0.75rem;
  padding: 0 1.5rem;
  width: fit-content;
  max-width: 90%;
  overflow-x: auto;
  
  @media (max-width: 40rem) {
    bottom: 1rem;
  }
}


</style>

