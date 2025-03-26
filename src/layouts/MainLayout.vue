<template>
  <div class="min-h-screen bg-gray-100">
    <!-- 侧边栏 -->
    <aside class="w-64 bg-gray-800 text-white flex flex-col fixed h-full">
      <div class="p-4 border-b border-gray-700">
        <h1 class="text-xl font-bold">智能灌溉管理系统</h1>
      </div>
      
      <nav class="flex-1 overflow-y-auto py-4">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-700"
          :class="{ 'bg-gray-700 text-white': isCurrentRoute(item.path) }"
        >
          <component :is="item.icon" class="w-5 h-5 mr-3" />
          {{ item.name }}
        </router-link>
      </nav>

      <div class="p-4 border-t border-gray-700">
        <div class="flex items-center">
          <img
            :src="userAvatar"
            class="w-8 h-8 rounded-full mr-3"
            alt="用户头像"
          />
          <div class="flex-1">
            <p class="text-sm font-medium">{{ userName || '游客' }}</p>
            <button 
              @click="handleLoginOrLogout" 
              class="text-xs text-gray-400 hover:text-white"
            >
              {{ userName ? '退出登录' : '点击登录' }}
            </button>
          </div>
        </div>
      </div>
    </aside>

    <!-- 主内容区 -->
    <main class="flex-1 ml-64">
      <!-- 顶部导航栏 -->
      <header class="h-16 bg-white shadow-sm flex items-center px-6 fixed w-[calc(100%-16rem)] z-10">
        <div class="flex-1 flex items-center">
          <h2 class="text-xl font-semibold text-gray-800 mr-6">
            {{ currentPageTitle }}
          </h2>
          <breadcrumb-nav />
        </div>
        <div class="flex items-center space-x-4">
          <button class="p-2 rounded-full hover:bg-gray-100">
            <bell-icon class="w-6 h-6 text-gray-600" />
          </button>
          <button class="p-2 rounded-full hover:bg-gray-100">
            <cog-icon class="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </header>

      <!-- 页面内容 -->
      <div class="pt-16 p-6">
        <router-view></router-view>
      </div>
    </main>
  </div>

  <!-- 添加全局加载状态 -->
  <loading-spinner :loading="isLoading" />
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  HomeIcon,
  ChartBarIcon,
  CloudIcon,
  BeakerIcon,
  BellIcon,
  CogIcon,
  LightningBoltIcon,
  AdjustmentsIcon,
  ChartPieIcon,
  LightBulbIcon,
  GlobeIcon
} from '@heroicons/vue/outline'  // 使用 outline 风格的图标
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import { logout } from '@/api/auth'
import { useLoading } from '@/composables/useLoading'

const route = useRoute()
const router = useRouter()

const menuItems = [
  {
    name: '首页',
    path: '/',
    icon: HomeIcon
  },
  {
    name: '来水预报',
    path: '/water-inflow',
    icon: CloudIcon
  },
  {
    name: '需水量预报',
    path: '/water-demand',
    icon: ChartBarIcon
  },
  {
    name: '实时灌溉预报',
    path: '/irrigation',
    icon: BeakerIcon
  },
  {
    name: '智能灌溉决策',
    path: '/irrigation-decision',
    icon: LightningBoltIcon
  },
  {
    name: '水量调配',
    path: '/water-distribution',
    icon: BeakerIcon
  },
  {
    name: '水资源智能可视化',
    path: '/water-resource',
    icon: GlobeIcon
  }
]

const currentPageTitle = computed(() => {
  return menuItems.find(item => isCurrentRoute(item.path))?.name || '仪表盘'
})

const isCurrentRoute = (path) => {
  return route.path === path
}

// 获取用户信息
const userInfo = computed(() => {
  try {
    const user = localStorage.getItem('user')
    const userRole = localStorage.getItem('userRole')
    return user ? JSON.parse(user) : (userRole === 'guest' ? { username: '游客' } : null)
  } catch (err) {
    console.error('Parse user info error:', err)
    return null
  }
})

const userName = computed(() => {
  return userInfo.value?.username || ''
})

const userAvatar = computed(() => {
  // 使用可爱动物头像
  const seed = userInfo.value?.username || 'guest'
  return `https://api.dicebear.com/7.x/bottts/svg?seed=${seed}`
})

const { withLoading } = useLoading()

const handleLogout = async () => {
  try {
    const userRole = localStorage.getItem('userRole')
    
    if (userRole === 'guest') {
      // 游客登出，直接清除本地存储
      localStorage.removeItem('access_token')
      localStorage.removeItem('userRole')
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('user')
      
      ElMessage.success('游客已退出')
      router.push('/login')
    } else {
      // 普通用户登出，调用登出接口
      const response = await logout()
      if (response.code === 200) {
        // 清除本地存储
        localStorage.removeItem('access_token')
        localStorage.removeItem('userRole')
        localStorage.removeItem('isLoggedIn')
        localStorage.removeItem('user')
        
        ElMessage.success('退出成功')
        router.push('/login')
      }
    }
  } catch (error) {
    ElMessage.error(error.message || '退出失败')
  }
}

const handleLoginOrLogout = async () => {
  if (userName.value) {
    // 使用新的 handleLogout 函数处理登出
    await handleLogout()
  } else {
    // 跳转到登录页，带上当前路由作为重定向地址
    router.push({
      path: '/login',
      query: { redirect: route.fullPath }
    })
  }
}

const isLoading = ref(false)
</script>

<style>
/* 页面过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style> 