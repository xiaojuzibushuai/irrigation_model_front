<template>
  <div class="min-h-screen relative flex flex-col justify-center py-12 sm:px-6 lg:px-8">
    <!-- 3D背景容器 -->
    <template v-if="is3DEnabled">
      <div ref="threeContainer" class="absolute inset-0 bg-gradient-to-br from-[#001B3D] via-[#002B5C] to-[#003A7C]">
        <canvas ref="threeCanvas" class="w-full h-full"></canvas>
        <!-- 科技感渐变遮罩 -->
        <div class="absolute inset-0 bg-gradient-radial"></div>
      </div>
    </template>

    <div class="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
      <!-- 新的智慧灌溉大脑Logo -->
      <div class="flex justify-center">
        <div class="w-32 h-32 rounded-full bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] p-[2px]">
          <div class="w-full h-full rounded-full bg-[#001B3D] flex items-center justify-center relative overflow-hidden">
            <!-- 大脑+水滴组合图标 -->
            <div class="relative">
              <!-- 大脑图标 -->
              <svg class="w-16 h-16 text-[#00A3FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M12 4c4.97 0 9 4.03 9 9s-4.03 9-9 9-9-4.03-9-9 4.03-9 9-9z"
                />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M12 7c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5 2.24-5 5-5z"
                />
                <!-- 添加神经网络连接线 -->
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1"
                  d="M12 7v-3M12 20v-3M7 12h-3M20 12h-3"
                  class="animate-pulse"
                />
                <!-- 添加水滴元素 -->
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M12 15c1.5-1.5 3-3 3-5 0-1.5-1.5-3-3-3s-3 1.5-3 3c0 2 1.5 3.5 3 5z"
                  class="text-[#00E5FF]"
                />
              </svg>
              <!-- 动态光环效果 -->
              <div class="absolute inset-0 bg-gradient-conic from-transparent via-[#00A3FF]/20 to-transparent rotate-glow"></div>
            </div>
            <!-- 脉冲扩散效果 -->
            <div class="absolute inset-0 animate-ping-slow opacity-0 bg-[#00A3FF]/20 rounded-full"></div>
          </div>
        </div>
      </div>

      <h2 class="mt-6 text-center text-3xl font-extrabold bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] bg-clip-text text-transparent">
        智慧灌溉大脑系统
      </h2>
      <p class="mt-2 text-center text-sm text-[#A0AEC0]">
        数字孪生 · 智慧决策 · 精准灌溉
      </p>

      <!-- 添加团队介绍链接 -->
      <div class="mt-2 text-center">
        <router-link
          to="/team"
          class="text-sm text-cyan-400 hover:text-cyan-300 transition-colors duration-200"
        >
          了解课题组 →
        </router-link>
      </div>

      <!-- 跳转到纯 HTML 界面 -->
      <div class="mt-2 text-center">
        <a
            href="/simple-irrigation.html"
            target="_blank"
            class="text-sm text-cyan-400 hover:text-cyan-300 transition-colors duration-200"
        >
          智慧灌溉模型用户使用界面 →
        </a>
      </div>
    </div>

    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
      <div class="bg-white/20 backdrop-blur-2xl py-8 px-4 shadow-2xl rounded-2xl border border-white/20 sm:px-10">
        <form class="space-y-6" @submit.prevent="handleLogin">
          <!-- 用户名输入框 -->
          <div>
            <label for="username" class="block text-sm font-medium text-white/90">用户名</label>
            <div class="mt-1 relative">
              <input
                id="username"
                v-model="loginForm.username"
                type="text"
                required
                class="appearance-none block w-full px-3 py-2 border border-white/30 rounded-lg
                       bg-white/10 text-white placeholder-white/50
                       focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <user-icon class="h-5 w-5 text-white/70" />
              </div>
            </div>
          </div>

          <!-- 密码输入框 -->
          <div>
            <label for="password" class="block text-sm font-medium text-white/90">密码</label>
            <div class="mt-1 relative">
              <input
                id="password"
                v-model="loginForm.password"
                :type="showPassword ? 'text' : 'password'"
                required
                class="appearance-none block w-full px-3 py-2 border border-white/30 rounded-lg
                       bg-white/10 text-white placeholder-white/50
                       focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              <button
                type="button"
                class="absolute inset-y-0 right-0 pr-3 flex items-center"
                @click="togglePassword"
              >
                <eye-icon v-if="showPassword" class="h-5 w-5 text-white/70" />
                <eye-off-icon v-else class="h-5 w-5 text-white/70" />
              </button>
            </div>
          </div>

          <!-- 记住密码选项 -->
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <input
                id="remember-me"
                v-model="loginForm.remember"
                type="checkbox"
                class="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-white/30 rounded bg-white/10"
              />
              <label for="remember-me" class="ml-2 block text-sm text-white/90">记住密码</label>
            </div>
            <div class="text-sm">
              <router-link to="/register" class="font-medium text-cyan-400 hover:text-cyan-300">
                注册账号
              </router-link>
            </div>
          </div>

          <!-- 在登录按钮下方添加游客入口 -->
          <div class="flex flex-col space-y-4">
            <!-- 原有的登录按钮 -->
            <button
              type="submit"
              class="w-full py-3 px-4 bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] text-white font-semibold rounded-lg hover:from-[#00B3FF] hover:to-[#00F5FF] transition-all duration-300 flex items-center justify-center"
              :class="{ 'opacity-70 cursor-not-allowed': isLoading }"
              :disabled="isLoading"
            >
              <span v-if="!isLoading">登 录</span>
              <div v-else class="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
            </button>

            <!-- 添加游客入口 -->
            <div class="relative">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-gray-300/10"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="px-2 text-gray-400 bg-[#001B3D]">或</span>
              </div>
            </div>

            <!-- 游客按钮 -->
            <button
              type="button"
              @click="handleGuestLogin"
              class="w-full py-3 px-4 bg-gradient-to-r from-[#001B3D]/50 to-[#003A7C]/50 text-cyan-400 font-medium rounded-lg hover:from-[#001B3D]/60 hover:to-[#003A7C]/60 transition-all duration-300 flex items-center justify-center group border border-cyan-400/20"
            >
              <svg class="w-5 h-5 mr-2 text-cyan-400/70 group-hover:text-cyan-400 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              游客访问
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 版权信息 -->
    <div class="copyright-container">
      <div class="copyright-text">
        <span class="org-name">武汉大学罗玉峰课题组(水利水电学院/国家水资源重点实验室)</span>
        <br/>
        <span class="year">© {{ new Date().getFullYear() }} All Rights Reserved</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { login, logout } from '@/api/auth'
import {
  EyeIcon,
  EyeOffIcon,
  UserIcon
} from '@heroicons/vue/outline'
import * as THREE from 'three'

const router = useRouter()
const route = useRoute()
const isLoading = ref(false)
const showPassword = ref(false)

const loginForm = reactive({
  username: '',
  password: '',
  remember: false
})

const handleLogin = async () => {
  if (isLoading.value) return

  try {
    isLoading.value = true
    const response = await login(loginForm)

    if (response.code === 200) {
      ElMessage.success('登录成功')
      localStorage.setItem('access_token', response.access_token)
      localStorage.setItem('user', JSON.stringify(response.user))

      // 设置正式用户角色
      localStorage.setItem('userRole', 'user')
      localStorage.setItem('isLoggedIn', 'true')

      const redirect = route.query.redirect || '/'
      router.push(redirect)
    }
  } catch (error) {
    ElMessage.error(error.message || '登录失败')
  } finally {
    isLoading.value = false
  }
}

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

// Three.js 相关变量
const threeContainer = ref(null)
const threeCanvas = ref(null)
let scene, camera, renderer
let digitalTwin, waterSystem, controlCenter
let dataPaths = [], energyFields = []
let hologramGrid, particles = []
let time = 0
const is3DEnabled = ref(true)

// 初始化3D场景
const initThree = () => {
  try {
    scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0c2b4d, 0.005)

    // 设置相机
    camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.set(40, 40, 40)
    camera.lookAt(0, 0, 0)

    // 设置渲染器
    renderer = new THREE.WebGLRenderer({
      canvas: threeCanvas.value,
      antialias: true,
      alpha: true
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.shadowMap.enabled = true

    // 添加光照
    const ambientLight = new THREE.AmbientLight(0x001b4d, 0.4)
    scene.add(ambientLight)

    const mainLight = new THREE.DirectionalLight(0x00bfff, 1)
    mainLight.position.set(50, 100, 50)
    mainLight.castShadow = true
    scene.add(mainLight)

    // 添加点光源
    const pointLight1 = new THREE.PointLight(0x00ffff, 2, 50)
    pointLight1.position.set(20, 20, 20)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x0088ff, 2, 50)
    pointLight2.position.set(-20, 20, -20)
    scene.add(pointLight2)

    // 创建场景元素
    createHologramGrid() // 全息网格
    createDigitalTwin() // 数字孪生模型
    createWaterSystem() // 智慧水系统
    createControlCenter() // 控制中心
    createDataFlows() // 数据流
    createEnergyFields() // 能量场
    createParticleSystem() // 粒子系统

    // 开始动画循环
    animate()
  } catch (error) {
    console.error('3D初始化失败:', error)
    is3DEnabled.value = false
  }
}

// 创建全息网格
const createHologramGrid = () => {
  const geometry = new THREE.PlaneGeometry(200, 200, 50, 50)
  const material = new THREE.MeshPhongMaterial({
    color: 0x00bfff,
    wireframe: true,
    transparent: true,
    opacity: 0.1,
    side: THREE.DoubleSide
  })

  hologramGrid = new THREE.Mesh(geometry, material)
  hologramGrid.rotation.x = -Math.PI / 2
  scene.add(hologramGrid)
}

// 创建数字孪生模型
const createDigitalTwin = () => {
  digitalTwin = new THREE.Group()

  // 中心核心
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(5, 1),
    new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.8,
      wireframe: true
    })
  )

  // 外层防护罩
  const shield = new THREE.Mesh(
    new THREE.IcosahedronGeometry(8, 1),
    new THREE.MeshPhongMaterial({
      color: 0x0088ff,
      transparent: true,
      opacity: 0.3,
      wireframe: true
    })
  )

  digitalTwin.add(core, shield)
  digitalTwin.position.y = 10
  scene.add(digitalTwin)
}

// 创建智慧水系统
const createWaterSystem = () => {
  waterSystem = new THREE.Group()

  // 水资源流动管道
  const curves = []
  for (let i = 0; i < 8; i++) {
    const points = []
    const radius = 15
    const height = 5
    const segments = 50

    for (let j = 0; j <= segments; j++) {
      const theta = (j / segments) * Math.PI * 2
      points.push(new THREE.Vector3(
        Math.cos(theta) * radius,
        height * Math.sin((j / segments) * Math.PI),
        Math.sin(theta) * radius
      ))
    }

    const curve = new THREE.CatmullRomCurve3(points)
    curves.push(curve)

    const tubeGeometry = new THREE.TubeGeometry(curve, 100, 0.2, 8, false)
    const tubeMaterial = new THREE.MeshPhongMaterial({
      color: 0x00bfff,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide
    })

    const tube = new THREE.Mesh(tubeGeometry, tubeMaterial)
    waterSystem.add(tube)
  }

  scene.add(waterSystem)
}

// 创建控制中心
const createControlCenter = () => {
  controlCenter = new THREE.Group()

  // 中央控制台
  const console = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 4, 2, 8),
    new THREE.MeshPhongMaterial({
      color: 0x001b4d,
      emissive: 0x00bfff,
      emissiveIntensity: 0.5
    })
  )

  // 全息投影
  const hologram = new THREE.Mesh(
    new THREE.ConeGeometry(2, 4, 32),
    new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide
    })
  )
  hologram.position.y = 3

  controlCenter.add(console, hologram)
  controlCenter.position.y = 1
  scene.add(controlCenter)
}

// 创建数据流
const createDataFlows = () => {
  for (let i = 0; i < 20; i++) {
    const points = []
    const startPoint = new THREE.Vector3(
      (Math.random() - 0.5) * 40,
      0,
      (Math.random() - 0.5) * 40
    )

    const controlPoint1 = new THREE.Vector3(
      startPoint.x + (Math.random() - 0.5) * 20,
      10 + Math.random() * 10,
      startPoint.z + (Math.random() - 0.5) * 20
    )

    const endPoint = new THREE.Vector3(
      startPoint.x + (Math.random() - 0.5) * 40,
      20 + Math.random() * 10,
      startPoint.z + (Math.random() - 0.5) * 40
    )

    const curve = new THREE.QuadraticBezierCurve3(
      startPoint,
      controlPoint1,
      endPoint
    )

    const geometry = new THREE.TubeGeometry(curve, 50, 0.05, 8, false)
    const material = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.4
    })

    const dataPath = new THREE.Mesh(geometry, material)
    dataPaths.push(dataPath)
    scene.add(dataPath)
  }
}

// 创建能量场
const createEnergyFields = () => {
  for (let i = 0; i < 5; i++) {
    const field = new THREE.Mesh(
      new THREE.TorusGeometry(5 + i * 2, 0.1, 16, 100),
      new THREE.MeshPhongMaterial({
        color: 0x00bfff,
        transparent: true,
        opacity: 0.3
      })
    )

    field.rotation.x = Math.PI / 2
    energyFields.push(field)
    scene.add(field)
  }
}

// 创建粒子系统
const createParticleSystem = () => {
  const geometry = new THREE.BufferGeometry()
  const positions = []
  const velocities = []

  for (let i = 0; i < 1000; i++) {
    positions.push(
      (Math.random() - 0.5) * 100,
      Math.random() * 50,
      (Math.random() - 0.5) * 100
    )

    velocities.push(
      (Math.random() - 0.5) * 0.1,
      Math.random() * 0.1,
      (Math.random() - 0.5) * 0.1
    )
  }

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))

  const material = new THREE.PointsMaterial({
    color: 0x00ffff,
    size: 0.2,
    transparent: true,
    opacity: 0.6
  })

  const points = new THREE.Points(geometry, material)
  particles.push({
    points,
    velocities
  })
  scene.add(points)
}

// 动画循环
const animate = () => {
  requestAnimationFrame(animate)
  time += 0.001

  // 更新全息网格
  if (hologramGrid) {
    const positions = hologramGrid.geometry.attributes.position.array
    for (let i = 0; i < positions.length; i += 3) {
      positions[i + 2] = Math.sin((positions[i] + time * 2) * 0.5) *
                        Math.cos((positions[i + 1] + time * 2) * 0.5) * 2
    }
    hologramGrid.geometry.attributes.position.needsUpdate = true
  }

  // 更新数字孪生模型
  if (digitalTwin) {
    digitalTwin.rotation.y += 0.005
    digitalTwin.children[0].rotation.y -= 0.01
    digitalTwin.children[1].rotation.y += 0.003
    digitalTwin.position.y = 10 + Math.sin(time) * 0.5
  }

  // 更新水系统
  if (waterSystem) {
    waterSystem.children.forEach((tube, i) => {
      const positions = tube.geometry.attributes.position.array
      for (let j = 0; j < positions.length; j += 3) {
        positions[j + 1] += Math.sin(time * 5 + j * 0.1) * 0.01
      }
      tube.geometry.attributes.position.needsUpdate = true
    })
  }

  // 更新控制中心
  if (controlCenter) {
    controlCenter.children[1].rotation.y += 0.02
    controlCenter.children[1].material.opacity = 0.3 + Math.sin(time * 5) * 0.1
  }

  // 更新数据流
  dataPaths.forEach(path => {
    path.material.opacity = 0.4 + Math.sin(time * 3) * 0.2
  })

  // 更新能量场
  energyFields.forEach((field, i) => {
    field.rotation.z = time * (i + 1) * 0.2
    field.scale.setScalar(1 + Math.sin(time * 2 + i) * 0.1)
  })

  // 更新粒子系统
  particles.forEach(({ points, velocities }) => {
    const positions = points.geometry.attributes.position.array
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += velocities[i]
      positions[i + 1] += velocities[i + 1]
      positions[i + 2] += velocities[i + 2]

      // 边界检查
      if (Math.abs(positions[i]) > 50) velocities[i] *= -1
      if (positions[i + 1] < 0 || positions[i + 1] > 50) velocities[i + 1] *= -1
      if (Math.abs(positions[i + 2]) > 50) velocities[i + 2] *= -1
    }
    points.geometry.attributes.position.needsUpdate = true
  })

  // 相机动画
  camera.position.x = Math.cos(time * 0.1) * 40
  camera.position.z = Math.sin(time * 0.1) * 40
  camera.lookAt(0, 10, 0)

  renderer.render(scene, camera)
}

// 窗口大小调整
const handleResize = () => {
  if (!camera || !renderer) return

  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

// 修改游客登录处理函数
const handleGuestLogin = () => {
  try {
    // 设置游客状态
    const guestUser = {
      id: 'guest',
      username: 'Guest',
      role: 'guest',
      avatar: '', // 可以设置默认头像
      permissions: ['view'] // 只有查看权限
    }

    // 存储游客信息，与正常登录保持一致的数据结构
    localStorage.setItem('access_token', 'guest_token')
    localStorage.setItem('userRole', 'guest')
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('user', JSON.stringify(guestUser))

    // 显示欢迎消息
    ElMessage({
      message: '欢迎以游客身份访问系统',
      type: 'success',
      duration: 2000
    })

    // 跳转到首页（与正常登录相同的路由）
    const redirect = route.query.redirect || '/'
    router.push(redirect)

  } catch (error) {
    ElMessage.error('游客访问出错，请重试')
    console.error('游客登录错误:', error)
  }
}

// 检查是否已登出
onMounted(() => {
  try {
    // 检查是否是从登出操作过来的
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    const userRole = localStorage.getItem('userRole')

    // 如果已经清除了登录状态，就不需要再调用登出接口
    if (!isLoggedIn && !userRole) {
      return
    }

    // 如果还有登录状态，且不是游客，则调用登出接口
    if (userRole && userRole !== 'guest') {
      logout().catch(() => {
        // 忽略登出接口的错误
        console.log('Logout API call failed, but local storage is cleared')
      })
    }

    // 清除所有存储
    localStorage.removeItem('access_token')
    localStorage.removeItem('userRole')
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('user')
  } catch (error) {
    console.error('Logout error:', error)
  }
})

onMounted(() => {
  try {
    if (is3DEnabled.value) {
      initThree()
      window.addEventListener('resize', handleResize)
    }
  } catch (error) {
    console.error('挂载时出错:', error)
    is3DEnabled.value = false
  }
})

onBeforeUnmount(() => {
  if (is3DEnabled.value) {
    window.removeEventListener('resize', handleResize)
    // 清理Three.js资源
    if (renderer) {
      renderer.dispose()
    }
    if (scene) {
      scene.clear()
    }
  }
})
</script>

<style scoped>
/* 登录页面容器 */
.min-h-screen {
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* 主要内容区域 */
.sm\:mx-auto {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  max-width: 28rem;
  margin: 0 auto;
  padding: 2rem 0;
}

/* 版权信息容器 */
.copyright-container {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100vw;
  padding: 1rem;
  text-align: center;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(8px);

  @media (max-width: 64rem) {
    padding: 0.875rem;
  }

  @media (max-width: 48rem) {
    padding: 0.75rem;
  }

  @media (max-width: 40rem) {
    background: transparent;
    backdrop-filter: none;
  }

  /* 版权文本 */
  .copyright-text {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.875rem;
    line-height: 1.5;
    max-width: 90%;
    margin: 0 auto;

    @media (max-width: 48rem) {
      font-size: 0.75rem;
    }

    /* 机构名称 */
    .org-name {
      display: inline-block;

      @media (max-width: 40rem) {
        display: block;
        margin-bottom: 0.25rem;
      }
    }

    /* 年份 */
    .year {
      font-size: 0.75rem;
      opacity: 0.8;
      display: inline-block;

      @media (max-width: 48rem) {
        font-size: 0.675rem;
      }
    }
  }
}

/* 登录页面容器 */
.login-container {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3rem 1.5rem;

  @media (min-width: 640px) {
    padding: 3rem;
  }
}

/* Logo容器 */
.logo-container {
  width: 100%;
  max-width: 24rem;
  margin: 0 auto;
  text-align: center;

  .logo-wrapper {
    width: 8rem;
    height: 8rem;
    margin: 0 auto;

    @media (min-width: 640px) {
      width: 10rem;
      height: 10rem;
    }
  }

  h2 {
    margin-top: 1.5rem;
    font-size: 1.875rem;

    @media (max-width: 640px) {
      font-size: 1.5rem;
    }
  }

  p {
    margin-top: 0.5rem;
    font-size: 0.875rem;

    @media (max-width: 640px) {
      font-size: 0.75rem;
    }
  }
}

/* 登录表单容器 */
.form-container {
  width: 100%;
  max-width: 24rem;
  margin: 2rem auto 0;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(12px);
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 640px) {
    padding: 1.5rem;
    margin-top: 1.5rem;
  }

  .input-group {
    margin-bottom: 1.5rem;

    label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.875rem;

      @media (max-width: 640px) {
        font-size: 0.75rem;
      }
    }

    input {
      width: 100%;
      padding: 0.75rem 1rem;
      border-radius: 0.5rem;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);

      @media (max-width: 640px) {
        padding: 0.5rem 0.75rem;
      }
    }
  }

  .remember-forgot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;

    @media (max-width: 640px) {
      flex-direction: column;
      gap: 0.75rem;
      align-items: flex-start;
    }
  }

  .button-group {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    button {
      width: 100%;
      padding: 0.75rem;
      border-radius: 0.5rem;
      font-weight: 500;
      transition: all 0.3s ease;

      @media (max-width: 640px) {
        padding: 0.625rem;
      }
    }
  }
}

/* 3D背景容器 */
.background-container {
  position: absolute;
  inset: 0;
  z-index: -1;

  canvas {
    width: 100%;
    height: 100%;
    filter: blur(0.5px);
  }

  .gradient-overlay {
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at center,
      rgba(0, 163, 255, 0) 0%,
      rgba(0, 43, 77, 0.3) 50%,
      rgba(0, 27, 61, 0.5) 100%
    );
  }
}

/* 渐变遮罩 - 高科技感配色 */
.bg-gradient-radial {
  background: radial-gradient(circle at center,
    rgba(0, 163, 255, 0) 0%,
    rgba(0, 43, 77, 0.3) 50%,
    rgba(0, 27, 61, 0.5) 100%
  );
}

/* 圆锥渐变 */
.bg-gradient-conic {
  background: conic-gradient(
    from 0deg,
    transparent,
    rgba(0, 163, 255, 0.2),
    transparent
  );
}

/* 旋转光环效果 */
.rotate-glow {
  animation: rotate 8s linear infinite;
}

/* 缓慢脉冲动画 */
.animate-ping-slow {
  animation: ping 3s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

/* Canvas样式 */
canvas {
  filter: blur(0.5px);
}
</style>
