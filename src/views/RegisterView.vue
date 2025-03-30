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
      <!-- Logo部分完全复用登录界面的样式 -->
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
                  class="text-[#00A3FF]"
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
        注册账号
      </h2>
      <p class="mt-2 text-center text-sm text-[#A0AEC0]">
        加入智慧灌溉大脑系统
      </p>
    </div>

    <!-- 注册表单部分 -->
    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
      <div class="bg-white/20 backdrop-blur-2xl py-8 px-4 shadow-2xl rounded-2xl border border-white/20 sm:px-10">
        <form class="space-y-6" @submit.prevent="handleRegister">
          <!-- 用户名输入框 -->
          <div>
            <label for="username" class="block text-sm font-medium text-white/90">用户名</label>
            <div class="mt-1 relative">
              <input
                id="username"
                v-model="registerForm.username"
                type="text"
                required
                class="appearance-none block w-full px-3 py-2 border border-white/30 rounded-lg 
                       bg-white/10 text-white placeholder-white/50
                       focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                :class="{ 'border-red-500': errors.username }"
              />
              <div v-if="errors.username" class="absolute inset-y-0 right-0 pr-3 flex items-center">
                <exclamation-circle-icon class="h-5 w-5 text-red-500" />
              </div>
            </div>
            <p v-if="errors.username" class="mt-2 text-sm text-red-400">{{ errors.username }}</p>
          </div>

          <!-- 密码输入框 -->
          <div>
            <label for="password" class="block text-sm font-medium text-white/90">密码</label>
            <div class="mt-1 relative">
              <input
                id="password"
                v-model="registerForm.password"
                :type="showPassword ? 'text' : 'password'"
                required
                class="appearance-none block w-full px-3 py-2 border border-white/30 rounded-lg 
                       bg-white/10 text-white placeholder-white/50
                       focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                :class="{ 'border-red-500': errors.password }"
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
            <p v-if="errors.password" class="mt-2 text-sm text-red-400">{{ errors.password }}</p>
          </div>

          <!-- 邮箱输入框 -->
          <!-- <div>
            <label for="email" class="block text-sm font-medium text-white/90">邮箱</label>
            <div class="mt-1 relative">
              <input
                id="email"
                v-model="registerForm.email"
                type="email"
                required
                class="appearance-none block w-full px-3 py-2 border border-white/30 rounded-lg 
                       bg-white/10 text-white placeholder-white/50
                       focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                :class="{ 'border-red-500': errors.email }"
              />
              <div v-if="errors.email" class="absolute inset-y-0 right-0 pr-3 flex items-center">
                <exclamation-circle-icon class="h-5 w-5 text-red-500" />
              </div>
            </div>
            <p v-if="errors.email" class="mt-2 text-sm text-red-400">{{ errors.email }}</p>
          </div> -->

          <!-- 手机号输入框 -->
          <div>
            <label for="phone" class="block text-sm font-medium text-white/90">手机号</label>
            <div class="mt-1 relative flex items-center space-x-2">
              <div class="flex-1 relative">
                <input
                  id="phone"
                  v-model="registerForm.phone"
                  type="tel"
                  required
                  pattern="^1[3-9]\d{9}$"
                  class="appearance-none block w-full px-3 py-2 border border-white/30 rounded-lg 
                         bg-white/10 text-white placeholder-white/50
                         focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  :class="{ 'border-red-500': errors.phone }"
                  placeholder="请输入手机号"
                />
                <div v-if="errors.phone" class="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <exclamation-circle-icon class="h-5 w-5 text-red-500" />
                </div>
              </div>
              <!-- 获取验证码按钮 -->
              <button
                type="button"
                @click="handleSendCode"
                :disabled="!isPhoneValid || countdown > 0 || isLoading"
                class="px-4 py-2 rounded-lg bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] text-white text-sm font-medium 
                       hover:from-[#00B3FF] hover:to-[#00F5FF] transition-all duration-300 whitespace-nowrap
                       disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0 min-w-[120px]"
              >
                {{ countdown > 0 ? `${countdown}s后重试` : '获取验证码' }}
              </button>
            </div>
            <p v-if="errors.phone" class="mt-2 text-sm text-red-400">{{ errors.phone }}</p>
          </div>

          <!-- 添加验证码输入框 -->
          <div>
            <label for="verifyCode" class="block text-sm font-medium text-white/90">验证码</label>
            <div class="mt-1 relative">
              <input
                id="verifyCode"
                v-model="registerForm.verifyCode"
                type="text"
                required
                maxlength="6"
                class="appearance-none block w-full px-3 py-2 border border-white/30 rounded-lg 
                       bg-white/10 text-white placeholder-white/50
                       focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                :class="{ 'border-red-500': errors.verifyCode }"
                placeholder="请输入验证码"
              />
              <div v-if="errors.verifyCode" class="absolute inset-y-0 right-0 pr-3 flex items-center">
                <exclamation-circle-icon class="h-5 w-5 text-red-500" />
              </div>
            </div>
            <p v-if="errors.verifyCode" class="mt-2 text-sm text-red-400">{{ errors.verifyCode }}</p>
          </div>

          <!-- 注册按钮 -->
          <div>
            <button
              type="submit"
              :disabled="isLoading"
              class="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg 
                     text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-500 
                     hover:from-cyan-600 hover:to-blue-600 transform hover:scale-[1.02] transition-all
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
            >
              <spinner-icon v-if="isLoading" class="animate-spin -ml-1 mr-2 h-5 w-5" />
              {{ isLoading ? '注册中...' : '注册' }}
            </button>
          </div>

          <!-- 返回登录 -->
          <div class="text-sm text-center">
            <router-link to="/login" class="font-medium text-cyan-400 hover:text-cyan-300">
              已有账号？返回登录
            </router-link>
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
import { ref, reactive, onMounted, onBeforeUnmount, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { register, sendVerifyCode } from '@/api/auth'
import { 
  EyeIcon, 
  EyeOffIcon,
  ExclamationCircleIcon
} from '@heroicons/vue/outline'
import SpinnerIcon from '@/components/icons/SpinnerIcon.vue'
import * as THREE from 'three'

const router = useRouter()
const isLoading = ref(false)
const showPassword = ref(false)

const registerForm = reactive({
  username: '',
  password: '',
  // email: '',
  phone: '',
  verifyCode: ''
})

const errors = reactive({
  username: '',
  password: '',
  // email: '',
  phone: '',
  verifyCode: ''
})

const isPhoneValid = computed(() => {
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(registerForm.phone)
})

const validateForm = () => {
  let isValid = true
  errors.username = ''
  errors.password = ''
  // errors.email = ''
  errors.phone = ''
  errors.verifyCode = ''

  if (!registerForm.username.trim()) {
    errors.username = '请输入用户名'
    isValid = false
  }

  if (!registerForm.password) {
    errors.password = '请输入密码'
    isValid = false
  } else if (registerForm.password.length < 6) {
    errors.password = '密码长度不能小于6位'
    isValid = false
  }

  // if (!registerForm.email) {
  //   errors.email = '请输入邮箱'
  //   isValid = false
  // } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerForm.email)) {
  //   errors.email = '请输入有效的邮箱地址'
  //   isValid = false
  // }

  if (!registerForm.phone) {
    errors.phone = '请输入手机号'
    isValid = false
  } else if (!/^1[3-9]\d{9}$/.test(registerForm.phone)) {
    errors.phone = '请输入有效的手机号'
    isValid = false
  }

  if (!registerForm.verifyCode) {
    errors.verifyCode = '请输入验证码'
    isValid = false
  } else if (registerForm.verifyCode.length !== 6) {
    errors.verifyCode = '验证码长度不正确'
    isValid = false
  }

  return isValid
}

const handleRegister = async () => {
  if (!validateForm()) return

  try {
    isLoading.value = true
    const response = await register(registerForm)
    
    if (response.code === 200) {
      ElMessage.success('注册成功')
      router.push('/login')
    }
  } catch (error) {
    ElMessage.error(error.message || '注册失败')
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

// 添加验证码相关状态
const countdown = ref(0)

// 发送验证码处理
const handleSendCode = async () => {
  if (!isPhoneValid.value || countdown.value > 0) return
  
  try {
    const response = await sendVerifyCode(registerForm.phone)
    if (response.code === 200) {
      ElMessage.success('验证码已发送')
      startCountdown()
    }
  } catch (error) {
    startCountdown()
    ElMessage.error(error.message || '发送验证码失败')
  }
}

// 倒计时处理
const startCountdown = () => {
  countdown.value = 60
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
}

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
    createHologramGrid()
    createDigitalTwin()
    createWaterSystem()
    createControlCenter()
    createDataFlows()
    createEnergyFields()
    createParticleSystem()

    // 开始动画循环
    animate()
  } catch (error) {
    console.error('3D初始化失败:', error)
    is3DEnabled.value = false
  }
}

// 完全复制 LoginView.vue 中的所有创建方法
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

const createDigitalTwin = () => {
  digitalTwin = new THREE.Group()
  
  // 创建核心球体
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(3, 32, 32),
    new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.6
    })
  )
  
  // 创建外层环
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(5, 0.2, 16, 100),
    new THREE.MeshPhongMaterial({
      color: 0x00bfff,
      transparent: true,
      opacity: 0.4
    })
  )
  ring1.rotation.x = Math.PI / 2
  
  const ring2 = ring1.clone()
  ring2.rotation.x = 0
  
  digitalTwin.add(core, ring1, ring2)
  digitalTwin.position.y = 10
  scene.add(digitalTwin)
}

const createWaterSystem = () => {
  waterSystem = new THREE.Group()
  
  // 创建水流管道
  for (let i = 0; i < 10; i++) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3((Math.random() - 0.5) * 30, 0, (Math.random() - 0.5) * 30),
      new THREE.Vector3((Math.random() - 0.5) * 20, 5, (Math.random() - 0.5) * 20),
      new THREE.Vector3((Math.random() - 0.5) * 10, 10, (Math.random() - 0.5) * 10)
    ])
    
    const geometry = new THREE.TubeGeometry(curve, 50, 0.2, 8, false)
    const material = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.3
    })
    
    const tube = new THREE.Mesh(geometry, material)
    waterSystem.add(tube)
  }
  
  scene.add(waterSystem)
}

const createControlCenter = () => {
  controlCenter = new THREE.Group()
  
  // 创建控制台基座
  const console = new THREE.Mesh(
    new THREE.BoxGeometry(4, 1, 4),
    new THREE.MeshPhongMaterial({
      color: 0x00bfff,
      transparent: true,
      opacity: 0.5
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

// 生命周期钩子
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
/* 完全复用登录界面的样式 */
.bg-gradient-radial {
  background: radial-gradient(circle at center, 
    rgba(0, 163, 255, 0) 0%, 
    rgba(0, 43, 77, 0.3) 50%, 
    rgba(0, 27, 61, 0.5) 100%
  );
}

.bg-gradient-conic {
  background: conic-gradient(
    from 0deg,
    transparent,
    rgba(0, 163, 255, 0.2),
    transparent
  );
}

.rotate-glow {
  animation: rotate 8s linear infinite;
}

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

canvas {
  filter: blur(0.5px);
}

/* 注册页面容器 */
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

/* 注册页面容器 */
.register-container {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3rem 1.5rem;
  
  @media (max-width: 64rem) {
    padding: 2.5rem 1.25rem;
  }
  
  @media (max-width: 48rem) {
    padding: 2rem 1rem;
  }
}

/* 表单容器 */
.form-container {
  width: 100%;
  max-width: 28rem;
  margin: 2rem auto;
  padding: 2.5rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  
  @media (max-width: 64rem) {
    padding: 2rem;
    max-width: 26rem;
  }
  
  @media (max-width: 48rem) {
    padding: 1.5rem;
    margin: 1.5rem auto;
    max-width: 24rem;
  }
  
  @media (max-width: 40rem) {
    padding: 1.25rem;
    margin: 1rem auto;
    background: rgba(255, 255, 255, 0.05);
  }
}

/* 输入框组 */
.input-group {
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.875rem;
    color: rgba(255, 255, 255, 0.9);
    
    @media (max-width: 48rem) {
      font-size: 0.75rem;
      margin-bottom: 0.375rem;
    }
  }
  
  input {
    width: 100%;
    padding: 0.75rem 1rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 0.5rem;
    color: white;
    transition: all 0.3s ease;
    
    @media (max-width: 48rem) {
      padding: 0.625rem 0.875rem;
    }
    
    &:focus {
      border-color: rgba(0, 163, 255, 0.5);
      box-shadow: 0 0 0 2px rgba(0, 163, 255, 0.2);
    }
  }
  
  .error-message {
    margin-top: 0.375rem;
    font-size: 0.75rem;
    color: #f87171;
    
    @media (max-width: 48rem) {
      font-size: 0.675rem;
    }
  }
}

/* 验证码输入组 */
.verify-code-group {
  display: flex;
  gap: 0.75rem;
  
  @media (max-width: 48rem) {
    gap: 0.5rem;
  }
  
  .code-input {
    flex: 1;
  }
  
  .send-code-btn {
    min-width: 8rem;
    padding: 0 1rem;
    
    @media (max-width: 48rem) {
      min-width: 7rem;
      padding: 0 0.75rem;
      font-size: 0.875rem;
    }
    
    @media (max-width: 40rem) {
      min-width: 6rem;
      font-size: 0.75rem;
    }
  }
}

/* 按钮组 */
.button-group {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  
  @media (max-width: 48rem) {
    margin-top: 1.5rem;
    gap: 0.75rem;
  }
  
  button {
    width: 100%;
    padding: 0.75rem;
    border-radius: 0.5rem;
    font-weight: 500;
    transition: all 0.3s ease;
    
    @media (max-width: 48rem) {
      padding: 0.625rem;
    }
  }
  
  .register-btn {
    background: linear-gradient(to right, #00A3FF, #00E5FF);
    
    &:hover {
      background: linear-gradient(to right, #0093FF, #00D5FF);
      transform: translateY(-1px);
    }
  }
  
  .login-link {
    text-align: center;
    font-size: 0.875rem;
    color: rgba(255, 255, 255, 0.7);
    transition: color 0.3s ease;
    
    @media (max-width: 48rem) {
      font-size: 0.75rem;
    }
    
    &:hover {
      color: #00E5FF;
    }
  }
}


/* 背景容器 */
.background-container {
  position: fixed;
  inset: 0;
  z-index: -1;
  
  canvas {
    width: 100%;
    height: 100%;
    filter: blur(1px);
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

/* 修复容器溢出问题 */
.min-h-screen {
  overflow-x: hidden;  /* 防止水平滚动 */
}

</style> 