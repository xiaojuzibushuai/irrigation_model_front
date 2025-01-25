<template>
  <div class="min-h-screen relative">
    <!-- 3D背景容器 -->
    <template v-if="is3DEnabled">
      <div ref="threeContainer" class="absolute inset-0 bg-gradient-to-br from-[#001B3D] via-[#002B5C] to-[#003A7C]">
        <canvas ref="threeCanvas" class="w-full h-full"></canvas>
        <!-- 科技感渐变遮罩 -->
        <div class="absolute inset-0 bg-gradient-radial"></div>
      </div>
    </template>

    <!-- 主要内容 -->
    <div class="relative z-10 container mx-auto px-4 py-12">
      <!-- 返回按钮 -->
      <div class="mb-8">
        <router-link 
          to="/login" 
          class="inline-flex items-center text-cyan-400 hover:text-cyan-300"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          返回登录
        </router-link>
      </div>

      <!-- 页面标题 -->
      <div class="text-center mb-16">
        <h1 class="text-4xl font-bold bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] bg-clip-text text-transparent">
          智慧灌溉课题组
        </h1>
        <p class="mt-4 text-[#A0AEC0] max-w-2xl mx-auto">
          致力于智慧水利、数字孪生、人工智能在农业灌溉领域的应用研究
        </p>
      </div>

      <!-- 教师团队 -->
      <section class="mb-20">
        <h2 class="text-2xl font-semibold text-white/90 mb-8 flex items-center">
          <div class="w-1 h-8 bg-gradient-to-b from-[#00A3FF] to-[#00E5FF] mr-3"></div>
          教师团队
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <!-- 教师卡片 -->
          <div 
            v-for="teacher in teachers" 
            :key="teacher.id"
            class="group bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300"
          >
            <div class="p-6 relative">
              <!-- 头像区域 -->
              <div class="teacher-avatar-container">
                <div class="relative w-full h-full">
                  <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] animate-pulse-slow opacity-50"></div>
                  <!-- 图片容器 -->
                  <div class="w-full h-full flex items-center justify-center p-3">
                    <div class="relative max-w-full max-h-full">
                      <img 
                        :src="teacher.avatar"
                        :alt="`${teacher.name}教授`"
                        class="teacher-image cursor-pointer"
                        @load="handleTeacherImageLoad"
                        @click="showImageDetail(teacher)"
                      >
                    </div>
                  </div>
                  <!-- 科技感装饰框 -->
                  <div class="absolute -inset-2 border-2 border-[#00A3FF]/30 rotate-glow"></div>
                </div>
              </div>

              <!-- 信息区域 -->
              <div class="text-center relative">
                <h3 class="text-2xl font-semibold text-white mb-2 group-hover:text-[#00E5FF] transition-colors">
                  {{ teacher.name }}
                </h3>
                <span class="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-[#00A3FF]/20 to-[#00E5FF]/20 text-white/90 mb-3">
                  {{ teacher.title }}
                </span>
                <p class="text-white/70 text-base leading-relaxed">
                  {{ teacher.description }}
                </p>
              </div>

              <!-- 交互动画装饰 -->
              <div class="absolute inset-0 border border-[#00A3FF]/20 rounded-xl opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300"></div>
              <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF]/5 to-[#00E5FF]/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 研究团队 -->
      <section class="mb-20">
        <h2 class="text-2xl font-semibold text-white/90 mb-8 flex items-center">
          <div class="w-1 h-8 bg-gradient-to-b from-[#00A3FF] to-[#00E5FF] mr-3"></div>
          研究团队
        </h2>

        <!-- 在读学生 -->
        <div class="mb-12">
          <h3 class="text-xl font-medium text-white/80 flex items-center mb-8">
            <div class="w-1 h-6 bg-[#00A3FF]/70 mr-2"></div>
            在读学生
          </h3>
          
          <!-- 轮播容器 -->
          <div class="relative">
            <!-- 左箭头 -->
            <button 
              class="carousel-button -left-12"
              @click="prevCurrentStudents"
              :disabled="currentStudentIndex === 0"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>

            <!-- 学生卡片容器 -->
            <div class="overflow-hidden">
              <div 
                class="flex transition-transform duration-500 ease-in-out"
                :style="{ transform: `translateX(-${currentStudentIndex * 100}%)` }"
              >
                <div 
                  v-for="student in displayCurrentStudents" 
                  :key="student.id"
                  class="w-1/3 flex-shrink-0 px-4"
                >
                  <!-- 原有的学生卡片内容 -->
                  <div class="group bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300">
                    <div class="p-6 relative">
                      <div class="student-avatar-container">
                        <div class="relative w-full h-full">
                          <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] animate-pulse-slow opacity-50"></div>
                          <div class="w-full h-full flex items-center justify-center p-3">
                            <div class="relative max-w-full max-h-full">
                              <img 
                                :src="student.avatar"
                                :alt="student.name"
                                class="w-full h-full object-contain"
                              >
                            </div>
                          </div>
                          <div class="absolute -inset-2 border-2 border-[#00A3FF]/30 rotate-glow"></div>
                        </div>
                      </div>
                      <div class="mt-6 text-center">
                        <h4 class="text-xl font-semibold text-white">{{ student.name }}</h4>
                        <p class="mt-2 text-[#A0AEC0]">{{ student.degree }}</p>
                        <p class="mt-1 text-sm text-[#A0AEC0]">{{ student.research }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 右箭头 -->
            <button 
              class="carousel-button -right-12"
              @click="nextCurrentStudents"
              :disabled="currentStudentIndex >= Math.ceil(currentStudents.length / 3) - 1"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>

            <!-- 页面指示器 -->
            <div class="flex justify-center mt-6 gap-2">
              <button 
                v-for="i in Math.ceil(currentStudents.length / 3)"
                :key="i"
                class="w-2 h-2 rounded-full transition-all duration-300"
                :class="currentStudentIndex === i - 1 ? 'bg-[#00A3FF]' : 'bg-white/30'"
                @click="currentStudentIndex = i - 1"
              ></button>
            </div>
          </div>
        </div>

        <!-- 毕业学生 -->
        <div class="mb-12">
          <h3 class="text-xl font-medium text-white/80 flex items-center mb-8">
            <div class="w-1 h-6 bg-[#00A3FF]/70 mr-2"></div>
            毕业学生
          </h3>
          <!-- 轮播容器 -->
          <div class="relative">
            <!-- 左箭头 -->
            <button 
              class="carousel-button -left-12"
              @click="prevGraduatedStudents"
              :disabled="graduatedStudentIndex === 0"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>

            <!-- 学生卡片容器 -->
            <div class="overflow-hidden">
              <div 
                class="flex transition-transform duration-700 ease-out"
                :style="{ transform: `translateX(-${graduatedStudentIndex * 100}%)` }"
              >
                <div 
                  v-for="student in displayGraduatedStudents" 
                  :key="student.id"
                  class="w-1/3 flex-shrink-0 px-4"
                >
                  <!-- 原有的学生卡片内容 -->
                  <div class="group bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300">
                    <div class="p-6 relative">
                      <div class="student-avatar-container">
                        <div class="relative w-full h-full">
                          <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] animate-pulse-slow opacity-50"></div>
                          <div class="w-full h-full flex items-center justify-center p-3">
                            <div class="relative max-w-full max-h-full">
                              <img 
                                :src="student.avatar"
                                :alt="student.name"
                                class="w-full h-full object-contain"
                              >
                            </div>
                          </div>
                          <div class="absolute -inset-2 border-2 border-[#00A3FF]/30 rotate-glow"></div>
                        </div>
                      </div>
                      <div class="mt-6 text-center">
                        <h4 class="text-xl font-semibold text-white">{{ student.name }}</h4>
                        <p class="mt-2 text-[#A0AEC0]">{{ student.graduationYear }}届</p>
                        <p class="mt-1 text-sm text-[#A0AEC0]">{{ student.company }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 右箭头 -->
            <button 
              class="carousel-button -right-12"
              @click="nextGraduatedStudents"
              :disabled="graduatedStudentIndex >= Math.ceil(graduatedStudents.length / 3) - 1"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>

            <!-- 页面指示器 -->
            <div class="flex justify-center mt-6 gap-2">
              <button 
                v-for="i in Math.ceil(graduatedStudents.length / 3)"
                :key="i"
                class="w-2 h-2 rounded-full transition-all duration-300"
                :class="graduatedStudentIndex === i - 1 ? 'bg-[#00A3FF]' : 'bg-white/30'"
                @click="graduatedStudentIndex = i - 1"
              ></button>
            </div>
          </div>
        </div>
      </section>

      <!-- 荣誉墙 -->
      <section class="mb-20">
        <h2 class="text-2xl font-semibold text-white/90 mb-8 flex items-center">
          <div class="w-1 h-8 bg-gradient-to-b from-[#00A3FF] to-[#00E5FF] mr-3"></div>
          荣誉墙
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            v-for="honor in honors" 
            :key="honor.id"
            class="group bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300"
          >
            <div class="p-6 relative">
              <div class="honor-avatar-container">
                <div class="relative w-full h-full">
                  <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] animate-pulse-slow opacity-50"></div>
                  <div class="w-full h-full flex items-center justify-center p-3">
                    <div class="relative max-w-full max-h-full">
                      <img 
                        :src="honor.image"
                        :alt="honor.title"
                        class="honor-image"
                        @load="handleHonorImageLoad"
                      >
                    </div>
                  </div>
                  <div class="absolute -inset-2 border-2 border-[#00A3FF]/30 rotate-glow"></div>
                </div>
              </div>
              <div class="mt-6 text-center">
                <h4 class="text-xl font-semibold text-white">{{ honor.title }}</h4>
                <p class="mt-2 text-[#A0AEC0]">{{ honor.date }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- 添加图片详情弹窗 -->
    <div 
      v-if="showDetail"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
      @click.self="closeImageDetail"
    >
      <div class="relative max-w-4xl max-h-[90vh] bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden">
        <!-- 图片容器 -->
        <div class="relative">
          <img
            :src="currentImage.url"
            :alt="currentImage.title"
            class="detail-image"
            @load="handleDetailImageLoad"
          >
          <!-- 渐变遮罩 -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        
        <!-- 信息区域 -->
        <div class="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 class="text-xl font-bold mb-2">{{ currentImage.title }}</h3>
          <p class="text-sm opacity-80">{{ currentImage.description }}</p>
        </div>

        <!-- 关闭按钮 -->
        <button 
          @click="closeImageDetail"
          class="absolute top-4 right-4 text-white/80 hover:text-white"
        >
          <x-icon class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- 版权信息 -->
    <div class="relative w-full py-4 text-center text-white/70 text-sm backdrop-blur-sm bg-black/10 mt-20">
      <p>武汉大学罗玉峰课题组(水利水电学院/国家水资源重点实验室)研制</p>
      <p class="mt-1 text-xs">© {{ new Date().getFullYear() }} All Rights Reserved</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import * as THREE from 'three'
import { useThree } from '@/composables/useThree'

const { is3DEnabled, threeContainer, threeCanvas } = useThree()

// Three.js 相关变量
let scene, camera, renderer
let dnaHelix, particles = []
let time = 0

// 默认图片路径
const DEFAULT_AVATAR = new URL('@/assets/images/default-avatar.jpg', import.meta.url).href
const DEFAULT_HONOR_IMAGE = new URL('@/assets/images/default-honor.jpg', import.meta.url).href

// 修改教师数据
const teachers = ref([
  {
    id: 1,
    name: '罗玉峰',
    title: '教授/博导',
    avatar: new URL('@/assets/images/teachers/luo.jpg', import.meta.url).href,
    description: '武汉大学水利水电学院教授，博士生导师。主要研究方向：智慧水利、数字孪生、节水灌溉理论与技术、现代灌区建设。'
  },
  {
    id: 2,
    name: '崔远来',
    title: '教授/博导',
    avatar: new URL('@/assets/images/teachers/cui.png', import.meta.url).href,
    description: '武汉大学水利水电学院教授，博士生导师。主要研究方向：节水灌溉及其环境效应、水资源系统最优规划与管理、灌排系统现代化。'
  }
])

// 在读学生数据
const currentStudents = ref([
  {
    id: 1,
    name: '华克骥',
    avatar: new URL('@/assets/images/students/huakeji.png', import.meta.url).href,
    degree: '博士研究生',
    research: '智能灌溉决策系统研究'
  },
  {
    id: 2,
    name: '林恩',
    avatar: new URL('@/assets/images/students/linen.png', import.meta.url).href,
    degree: '博士研究生',
    research: ''
  },
  {
    id: 3,
    name: '胡旭铧',
    avatar: new URL('@/assets/images/students/huxuhua.png', import.meta.url).href,
    degree: '博士研究生',
    research: ''
  },  {
    id: 4,
    name: '杨怡汀',
    avatar: new URL('@/assets/images/students/yangyiting.png', import.meta.url).href,
    degree: '硕士研究生',
    research: ''
  },
  {
    id: 5,
    name: '邓轩盈',
    avatar: new URL('@/assets/images/students/dengxuanying.png', import.meta.url).href,
    degree: '硕士研究生',
    research: ''
  },
  {
    id: 6,
    name: '神秘的小橘子',
    avatar: new URL('@/assets/images/students/xiaojuzi.jpg', import.meta.url).href,
    degree: '课题组扫地僧',
    research: ''
  },
  {
    id: 7,
    name: '魏含津',
    avatar: new URL('@/assets/images/students/weihanjin.png', import.meta.url).href,
    degree: '硕士研究生',
    research: ''
  },
  {
    id: 8,
    name: '张恒',
    avatar: new URL('@/assets/images/students/zhangheng.png', import.meta.url).href,
    degree: '硕士研究生',
    research: ''
  },
  {
    id: 9,
    name: '颜秉钧',
    avatar: new URL('@/assets/images/students/yanbingjun.png', import.meta.url).href,
    degree: '硕士研究生',
    research: ''
  },
  // 可以继续添加更多在读学生
])

// 毕业学生数据
const graduatedStudents = ref([
  {
    id: 1,
    name: '魏广飞',
    avatar: new URL('@/assets/images/graduate/weiguangfei.png', import.meta.url).href,
    graduationYear: '2025届博士毕业生',
    company: '浙江河口水利院'
  },
  {
    id: 2,
    name: '黄鹏',
    avatar: new URL('@/assets/images/graduate/huangpeng.png', import.meta.url).href,
    graduationYear: '2025届博士毕业生',
    company: '江西水利电力大学'
  },
  {
    id: 3,
    name: '陈梦婷',
    avatar: new URL('@/assets/images/graduate/chenmengting.png', import.meta.url).href,
    graduationYear: '博士毕业生',
    company: '广东水科院'
  },
  {
    id: 4,
    name: '常晓敏',
    avatar: new URL('@/assets/images/graduate/changxiaomin.png', import.meta.url).href,
    graduationYear: '',
    company: '中国水科院'
  },
  {
    id: 5,
    name: '李丹',
    avatar: new URL('@/assets/images/graduate/lidan.png', import.meta.url).href,
    graduationYear: '',
    company: '山东大学'
  },
  {
    id: 6,
    name: '曹静静',
    avatar: new URL('@/assets/images/graduate/huangpeng.png', import.meta.url).href,
    graduationYear: '',
    company: '黄委设计院'
  },
  {
    id: 7,
    name: '罗万琦',
    avatar: new URL('@/assets/images/graduate/luowanqi.png', import.meta.url).href,
    graduationYear: '',
    company: '四川国开行'
  },
  {
    id: 8,
    name: '吴志炎(左) 陈一飞(右)',
    avatar: new URL('@/assets/images/graduate/wuzhiyan.png', import.meta.url).href,
    graduationYear: '',
    company: '黄委设计院'
  }
  // 可以继续添加更多毕业学生
])

// 荣誉墙数据
const honors = ref([
  {
    id: 1,
    title: '国家科学进步科技进步一等奖',
    image: new URL('@/assets/images/honors/honors1.png', import.meta.url).href,
    date: '2016年12月'
  },
  {
    id: 2,
    title: '水利科技进步一等奖',
    image: new URL('@/assets/images/honors/honors2.png', import.meta.url).href,
    date: '2023年6月'
  }
  // 可以继续添加更多荣誉
])

// 添加图片加载处理
const teacherImage = ref(null)

// 统一的图片加载处理函数
const handleImageLoad = (event, type = 'teacher') => {
  const img = event.target
  const container = img.closest(`.${type}-avatar-container`)
  
  if (img && container) {
    const imgRatio = img.naturalWidth / img.naturalHeight
    
    // 根据不同类型设置合适的尺寸
    const sizes = {
      teacher: { maxWidth: 160, maxHeight: 200 },
      student: { maxWidth: 140, maxHeight: 180 },
      honor: { maxWidth: 280, maxHeight: 200 }
    }
    
    const { maxWidth, maxHeight } = sizes[type]
    
    if (imgRatio > 1) {
      container.style.width = `${maxWidth}px`
      container.style.height = `${maxWidth / imgRatio}px`
    } else {
      container.style.height = `${maxHeight}px`
      container.style.width = `${maxHeight * imgRatio}px`
    }
  }
}

// 修改图片加载事件绑定
const handleTeacherImageLoad = (event) => handleImageLoad(event, 'teacher')
const handleStudentImageLoad = (event) => handleImageLoad(event, 'student')
const handleHonorImageLoad = (event) => handleImageLoad(event, 'honor')

// 修改3D场景相关代码
const initThree = () => {
  try {
    scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x001B3D, 0.002)
    
    camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.set(0, 30, 100)
    camera.lookAt(0, 0, 0)

    renderer = new THREE.WebGLRenderer({
      canvas: threeCanvas.value,
      antialias: true,
      alpha: true
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(window.devicePixelRatio)

    // 创建网格地面
    createGrid()
    // 创建流动线条
    createFlowingLines()
    // 创建环形光圈
    createLightRings()

    animate()
  } catch (error) {
    console.error('3D初始化失败:', error)
    is3DEnabled.value = false
  }
}

// 创建网格地面
const createGrid = () => {
  const gridHelper = new THREE.GridHelper(200, 50, 0x00A3FF, 0x001B3D)
  gridHelper.position.y = -20
  scene.add(gridHelper)
}

// 创建流动线条
const createFlowingLines = () => {
  const lines = new THREE.Group()
  
  for (let i = 0; i < 20; i++) {
    const points = []
    const length = 50 + Math.random() * 100
    const height = 10 + Math.random() * 30
    
    for (let j = 0; j < 10; j++) {
      points.push(new THREE.Vector3(
        (j / 9) * length - length / 2,
        Math.sin(j / 9 * Math.PI) * height,
        (Math.random() - 0.5) * 50
      ))
    }
    
    const curve = new THREE.CatmullRomCurve3(points)
    const geometry = new THREE.TubeGeometry(curve, 50, 0.2, 8, false)
    const material = new THREE.MeshBasicMaterial({
      color: 0x00A3FF,
      transparent: true,
      opacity: 0.3
    })
    
    const line = new THREE.Mesh(geometry, material)
    lines.add(line)
  }
  
  scene.add(lines)
}

// 创建环形光圈
const createLightRings = () => {
  const rings = new THREE.Group()
  
  for (let i = 0; i < 3; i++) {
    const geometry = new THREE.RingGeometry(20 + i * 15, 21 + i * 15, 64)
    const material = new THREE.MeshBasicMaterial({
      color: 0x00E5FF,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide
    })
    
    const ring = new THREE.Mesh(geometry, material)
    ring.rotation.x = Math.PI / 2
    rings.add(ring)
  }
  
  scene.add(rings)
}

// 修改动画循环
const animate = () => {
  requestAnimationFrame(animate)
  time += 0.001
  
  // 相机缓慢移动
  camera.position.x = Math.sin(time * 0.2) * 100
  camera.position.z = Math.cos(time * 0.2) * 100
  camera.lookAt(0, 0, 0)
  
  renderer.render(scene, camera)
}

// 窗口大小调整
const handleResize = () => {
  if (!camera || !renderer) return
  
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

// 图片详情相关
const showDetail = ref(false)
const currentImage = ref(null)

const showImageDetail = (item) => {
  currentImage.value = {
    url: item.avatar || item.image,
    title: item.name || item.title,
    description: item.direction || item.description
  }
  showDetail.value = true
}

const closeImageDetail = () => {
  showDetail.value = false
  currentImage.value = null
}

const handleDetailImageLoad = (event) => {
  const img = event.target
  const container = img.parentElement
  
  // 确保详情图片完整显示
  const containerRatio = container.offsetWidth / container.offsetHeight
  const imageRatio = img.naturalWidth / img.naturalHeight
  
  if (imageRatio > containerRatio) {
    img.style.width = '100%'
    img.style.height = 'auto'
  } else {
    img.style.width = 'auto'
    img.style.height = '100%'
  }
}

// 轮播相关状态
const currentStudentIndex = ref(0)
const graduatedStudentIndex = ref(0)

// 修改计算属性，优化数据切片逻辑
const displayCurrentStudents = computed(() => {
  const totalStudents = currentStudents.value.length
  const start = currentStudentIndex.value * 3
  // 确保不会超出数组范围
  if (start >= totalStudents) {
    currentStudentIndex.value = Math.floor((totalStudents - 1) / 3)
    return currentStudents.value.slice(currentStudentIndex.value * 3, currentStudentIndex.value * 3 + 3)
  }
  return currentStudents.value.slice(start, start + 3)
})

// 同样修改毕业学生的计算属性
const displayGraduatedStudents = computed(() => {
  const totalGraduates = graduatedStudents.value.length
  const start = graduatedStudentIndex.value * 3
  // 确保不会超出数组范围
  if (start >= totalGraduates) {
    graduatedStudentIndex.value = Math.floor((totalGraduates - 1) / 3)
    return graduatedStudents.value.slice(graduatedStudentIndex.value * 3, graduatedStudentIndex.value * 3 + 3)
  }
  return graduatedStudents.value.slice(start, start + 3)
})

// 修改切换函数，优化边界判断
const nextCurrentStudents = () => {
  const totalPages = Math.ceil(currentStudents.value.length / 3)
  if (currentStudentIndex.value < totalPages - 1) {
    currentStudentIndex.value++
  }
}

const prevCurrentStudents = () => {
  if (currentStudentIndex.value > 0) {
    currentStudentIndex.value--
  }
}

const nextGraduatedStudents = () => {
  const totalPages = Math.ceil(graduatedStudents.value.length / 3)
  if (graduatedStudentIndex.value < totalPages - 1) {
    graduatedStudentIndex.value++
  }
}

const prevGraduatedStudents = () => {
  if (graduatedStudentIndex.value > 0) {
    graduatedStudentIndex.value--
  }
}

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
  
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && showDetail.value) {
      closeImageDetail()
    }
  })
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
  
  window.removeEventListener('keydown', (e) => {
    if (e.key === 'Escape' && showDetail.value) {
      closeImageDetail()
    }
  })
})
</script>

<style scoped>
/* 渐变遮罩 */
.bg-gradient-radial {
  background: radial-gradient(
    circle at center,
    rgba(0, 163, 255, 0) 0%,
    rgba(0, 43, 77, 0.3) 50%,
    rgba(0, 27, 61, 0.5) 100%
  );
}

/* 头像旋转光环动画 */
.rotate-glow {
  animation: rotate 10s linear infinite;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}

/* 缓慢脉冲动画 */
.animate-pulse-slow {
  animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 0.2; }
}

/* 添加科技感边框闪烁 */
@keyframes borderFlash {
  0%, 100% { border-color: rgba(0, 163, 255, 0.3); }
  50% { border-color: rgba(0, 229, 255, 0.5); }
}

.border-flash {
  animation: borderFlash 2s ease-in-out infinite;
}

/* 添加照片悬停效果 */
.aspect-\[3\/2\] {
  aspect-ratio: 3/2;
}

/* 优化图片加载效果 */
img {
  transition: transform 0.3s ease;
  object-fit: cover;
  width: 100%;
  height: 100%;
}

.group:hover img {
  transform: scale(1.05);
}

/* 添加闪光扫描动画 */
.group::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.1),
    transparent
  );
  transition: 0.5s;
}

.group:hover::after {
  left: 100%;
}

/* 添加图片加载占位效果 */
.image-placeholder {
  background: linear-gradient(
    110deg,
    #001B3D 8%,
    #002B5C 18%,
    #001B3D 33%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s linear infinite;
}

@keyframes shimmer {
  to {
    background-position: -200% 0;
  }
}

/* 教师头像容器样式 */
.teacher-avatar-container {
  position: relative;
  margin: 0 auto 1rem;
  min-width: 120px;
  min-height: 120px;
  max-width: 160px;
  max-height: 200px;
  transition: all 0.3s ease;
}

/* 教师头像图片样式 */
.teacher-image {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border: 2px solid rgba(0, 163, 255, 0.3);
  transition: transform 0.3s ease;
}

/* 图片容器渐变边框 */
.image-container {
  position: relative;
  padding: 2px;
  background: linear-gradient(
    45deg,
    rgba(0, 163, 255, 0.3),
    rgba(0, 229, 255, 0.3)
  );
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 悬停效果 */
.group:hover .teacher-image {
  transform: scale(1.05);
}

/* 加载动画 */
.teacher-avatar-container::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    rgba(0, 27, 61, 0.5) 8%,
    rgba(0, 43, 77, 0.5) 18%,
    rgba(0, 27, 61, 0.5) 33%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s linear infinite;
  z-index: -1;
}

/* 学生头像容器样式 */
.student-avatar-container {
  position: relative;
  margin: 0 auto 1rem;
  min-width: 120px;
  min-height: 120px;
  max-width: 160px;
  max-height: 200px;
  transition: all 0.3s ease;
}

/* 学生头像图片样式 */
.student-image {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

/* 荣誉墙图片容器样式 */
.honor-avatar-container {
  position: relative;
  margin: 0 auto 1rem;
  min-width: 200px;
  min-height: 150px;
  max-width: 280px;
  max-height: 200px;
  transition: all 0.3s ease;
}

/* 荣誉墙图片样式 */
.honor-image {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border: 2px solid rgba(0, 163, 255, 0.3);
  transition: transform 0.3s ease;
}

/* 悬停效果 */
.group:hover .honor-image {
  transform: scale(1.05);
}

/* 加载动画 */
.honor-avatar-container::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    rgba(0, 27, 61, 0.5) 8%,
    rgba(0, 43, 77, 0.5) 18%,
    rgba(0, 27, 61, 0.5) 33%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s linear infinite;
  z-index: -1;
}

/* 添加弹窗动画 */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

/* 添加鼠标样式 */
.cursor-zoom-in {
  cursor: zoom-in;
}

/* 详情图片样式 */
.detail-image {
  max-width: 90vw;
  max-height: 80vh;
  object-fit: contain;
}

/* 轮播按钮样式 */
.carousel-button {
  @apply absolute top-1/2 -translate-y-1/2 z-10 
         w-12 h-12 rounded-full 
         flex items-center justify-center
         text-white/70 hover:text-white
         backdrop-blur-sm bg-white/5 hover:bg-white/10 
         transition-all duration-300
         border border-white/10;
}

.carousel-button:disabled {
  @apply opacity-30 cursor-not-allowed hover:bg-white/5;
}

/* 轮播动画 */
.transition-transform {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
}

/* 卡片动画 */
.group {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 添加滑动指示器动画 */
.slide-indicator {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}

.slide-indicator-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
}

.slide-indicator-dot.active {
  background: #00A3FF;
  transform: scale(1.2);
}
</style> 