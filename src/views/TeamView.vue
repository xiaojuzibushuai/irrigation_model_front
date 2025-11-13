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
          智能灌溉课题组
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
                  <div class="w-full h-full flex items-center justify-center p-3 ">
                    <div
                      class="relative max-w-full max-h-full "
                    >

                      <div class="relative max-w-full max-h-full  cursor-pointer" >
                        <img
                          :src="teacher.avatar"
                          :alt="`${teacher.name}教授`"
                          class="teacher-image"
                          @load="handleTeacherImageLoad"
                        >

                        <!-- 悬浮预览效果 -->
                        <!-- <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"> -->
                          <!-- 预览内容 -->
                              <!-- <div class="relative flex flex-col items-center transform scale-95 group-hover:scale-100 transition-all duration-300">
                                <div class="p-3 rounded-full bg-black/40 backdrop-blur-sm mb-2">
                                  <svg class="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                                  </svg>
                                </div>
                                <span class="text-cyan-400 text-sm font-medium px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm">
                                  查看详情
                                </span>
                              </div>
                            </div> -->
                      </div>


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

          <!-- 在读学生展示区域 -->
          <div class="relative">
            <!-- 左箭头 -->
            <button
              class="carousel-button -left-12"
              @click="prevSlide('current')"
              :disabled="currentSlideInfo.currentPage === 0"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>

            <!-- 学生卡片容器 -->
            <div class="overflow-hidden">
              <div
                class="flex transition-transform duration-500 ease-in-out"
                :style="{ transform: `translateX(-${currentSlideInfo.currentPage * 100}%)` }"
              >
                <div
                  v-for="(group, groupIndex) in currentStudentGroups"
                  :key="groupIndex"
                  class="flex-shrink-0 w-full grid grid-cols-3 gap-6"
                >
                  <div
                    v-for="student in group"
                    :key="student.id"
                    class="group bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300"
                  >
                    <div class="p-6 relative">
                      <div class="student-avatar-container">
                        <div class="relative w-full h-full">
                          <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] animate-pulse-slow opacity-50"></div>
                          <div class="w-full h-full flex items-center justify-center p-3">
                            <div class="relative max-w-full max-h-full">
                              <img
                                :src="student.avatar"
                                :alt="student.name"
                                loading="lazy"
                                class="w-full h-full object-contain"
                                @load="handleStudentImageLoad"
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
              @click="nextSlide('current')"
              :disabled="currentSlideInfo.currentPage >= currentSlideInfo.totalPages - 1"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>

            <!-- 分页指示器 -->
            <div class="flex justify-center mt-4 space-x-2">
              <button
                v-for="page in currentSlideInfo.totalPages"
                :key="page"
                @click="goToPage('current', page - 1)"
                class="w-2 h-2 rounded-full transition-all duration-300"
                :class="page - 1 === currentSlideInfo.currentPage ? 'bg-blue-500 w-4' : 'bg-gray-300'"
              />
            </div>
          </div>
        </div>

        <!-- 毕业学生 -->
        <div class="mb-12">
          <h3 class="text-xl font-medium text-white/80 flex items-center mb-8">
            <div class="w-1 h-6 bg-[#00A3FF]/70 mr-2"></div>
            毕业学生
          </h3>
          <!-- 毕业学生展示区域 -->
          <div class="relative">
            <!-- 左箭头 -->
            <button
              class="carousel-button -left-12"
              @click="prevSlide('graduated')"
              :disabled="graduatedSlideInfo.currentPage === 0"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>

            <!-- 学生卡片容器 -->
            <div class="overflow-hidden">
              <div
                class="flex transition-transform duration-700 ease-out"
                :style="{ transform: `translateX(-${graduatedSlideInfo.currentPage * 100}%)` }"
              >
                <div
                  v-for="(group, groupIndex) in graduatedStudentGroups"
                  :key="groupIndex"
                  class="flex-shrink-0 w-full grid grid-cols-3 gap-6"
                >
                  <div
                    v-for="student in group"
                    :key="student.id"
                    class="group bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300"
                  >
                    <div class="p-6 relative">
                      <div class="student-avatar-container">
                        <div class="relative w-full h-full">
                          <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] animate-pulse-slow opacity-50"></div>
                          <div class="w-full h-full flex items-center justify-center p-3">
                            <div class="relative max-w-full max-h-full">
                              <img
                                :src="student.avatar"
                                :alt="student.name"
                                loading="lazy"
                                class="w-full h-full object-contain"
                                @load="handleStudentImageLoad"
                              >
                            </div>
                          </div>
                          <div class="absolute -inset-2 border-2 border-[#00A3FF]/30 rotate-glow"></div>
                        </div>
                      </div>
                      <div class="mt-6 text-center">
                        <h4 class="text-xl font-semibold text-white">{{ student.name }}</h4>
                        <p class="mt-2 text-[#A0AEC0]">{{ student.graduationYear }}</p>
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
              @click="nextSlide('graduated')"
              :disabled="graduatedSlideInfo.currentPage >= graduatedSlideInfo.totalPages - 1"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>

            <!-- 分页指示器 -->
            <div class="flex justify-center mt-4 space-x-2">
              <button
                v-for="page in graduatedSlideInfo.totalPages"
                :key="page"
                @click="goToPage('graduated', page - 1)"
                class="w-2 h-2 rounded-full transition-all duration-300"
                :class="page - 1 === graduatedSlideInfo.currentPage ? 'bg-blue-500 w-4' : 'bg-gray-300'"
              />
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

        <!-- 荣誉墙展示区域 -->
        <div class="relative">
          <!-- 左箭头 -->
          <button
            class="carousel-button -left-12"
            @click="prevSlide('honor')"
            :disabled="honorSlideInfo.currentPage === 0"
          >
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>

          <!-- 荣誉卡片容器 -->
          <div class="overflow-hidden">
            <div
              class="flex transition-transform duration-500 ease-in-out"
              :style="{ transform: `translateX(-${honorSlideInfo.currentPage * 100}%)` }"
            >
              <div
                v-for="(group, groupIndex) in honorGroups"
                :key="groupIndex"
                class="flex-shrink-0 w-full grid grid-cols-3 gap-6"
              >
                <div
                  v-for="honor in group"
                  :key="honor.id"
                  class="group bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300"
                >
                  <div class="p-6 relative">
                    <!-- 图片容器 -->
                    <div class="honor-avatar-container">
                      <div class="relative w-full h-full">
                        <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF] to-[#00E5FF] animate-pulse-slow opacity-50"></div>
                        <div class="w-full h-full flex items-center justify-center p-3">
                          <div
                            class="relative max-w-full max-h-full group cursor-pointer"
                            @click.stop="handleImageClick(honor)"
                          >
                            <img
                              :src="honor.image"
                              :alt="honor.title"
                              loading="lazy"
                              class="w-full h-48 object-contain transition-all duration-300"
                              @load="handleHonorImageLoad"
                            >
                            <!-- 悬浮预览效果 -->
                            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                              <!-- 背景遮罩 -->
                              <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF]/30 to-[#00E5FF]/30 backdrop-blur-[2px] rounded-lg"></div>
                              <!-- 预览内容 -->
                              <div class="relative flex flex-col items-center transform scale-95 group-hover:scale-100 transition-all duration-300">
                                <div class="p-3 rounded-full bg-black/40 backdrop-blur-sm mb-2">
                                  <svg class="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                                  </svg>
                                </div>
                                <span class="text-cyan-400 text-sm font-medium px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm">
                                  点击查看大图
                                </span>
                              </div>
                            </div>
                            <!-- 光晕效果 -->
                            <div class="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-lg rounded-lg"></div>
                          </div>
                        </div>
                        <!-- 装饰边框 -->
                        <div class="absolute -inset-2 border-2 border-[#00A3FF]/30 rotate-glow pointer-events-none"></div>
                      </div>
                    </div>

                    <!-- 文字信息区域 -->
                    <div class="mt-6 text-center relative z-10">
                      <h4 class="text-xl font-semibold text-white group-hover:text-[#00E5FF] transition-colors">
                        {{ honor.title }}
                      </h4>
                      <p class="mt-2 text-[#A0AEC0] text-sm">{{ honor.date }}</p>
                      <p class="mt-2 text-[#A0AEC0] text-sm leading-relaxed">
                        {{ honor.description }}
                      </p>
                    </div>

                    <!-- 交互动画装饰 -->
                    <div class="absolute inset-0 border border-[#00A3FF]/20 rounded-xl opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300"></div>
                    <div class="absolute inset-0 bg-gradient-to-r from-[#00A3FF]/5 to-[#00E5FF]/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 右箭头 -->
          <button
            class="carousel-button -right-12"
            @click="nextSlide('honor')"
            :disabled="honorSlideInfo.currentPage >= honorSlideInfo.totalPages - 1"
          >
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          <!-- 分页指示器 -->
          <div class="flex justify-center mt-4 space-x-2">
            <button
              v-for="page in honorSlideInfo.totalPages"
              :key="page"
              @click="goToPage('honor', page - 1)"
              class="w-2 h-2 rounded-full transition-all duration-300"
              :class="page - 1 === honorSlideInfo.currentPage ? 'bg-blue-500 w-4' : 'bg-gray-300'"
            />
          </div>
        </div>
      </section>
    </div>

    <!-- 图片预览模态框 -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition ease-out duration-400"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition ease-in duration-300"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-if="showPreview"
          class="fixed inset-0 z-[9999]"
          @wheel.prevent
          @touchmove.prevent
          @scroll.prevent
        >
          <!-- 背景遮罩 -->
          <div
            class="absolute inset-0 bg-gradient-to-br from-[#001B3D]/98 via-[#002B5C]/98 to-[#003A7C]/98 backdrop-blur-xl"
            @click="closePreview"
          ></div>

          <!-- 预览内容容器 -->
          <div class="relative w-full h-full flex items-center justify-center">
            <!-- 图片容器 -->
            <div class="relative">
              <!-- 加载动画 -->
              <div
                v-if="isImageLoading"
                class="absolute inset-0 flex items-center justify-center"
              >
                <div class="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
              </div>

              <!-- 图片 -->
              <img
                :src="previewImage?.url"
                :alt="previewImage?.title"
                class="max-h-[80vh] w-auto object-contain mx-auto transform transition-all duration-500"
                :style="{
                  maxWidth: '90vw',  // 最大宽度为视窗宽度的90%
                  transform: 'scale(1)'  // 移除固定的放大比例
                }"
                :class="{ 'opacity-0': isImageLoading }"
                @load="onPreviewImageLoad"
              >
            </div>

            <!-- 关闭按钮 - 调整到右上角 -->
            <button
              @click="closePreview"
              class="absolute top-4 right-4 p-2 rounded-lg bg-gradient-to-r from-[#00A3FF]/20 to-[#00E5FF]/20 hover:from-[#00A3FF]/30 hover:to-[#00E5FF]/30 transition-all duration-200"
            >
              <svg
                class="w-6 h-6 text-[#00E5FF]"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- 版权信息 -->
    <div class="relative w-full py-4 text-center text-white/70 text-sm backdrop-blur-sm bg-black/10 mt-20">
      <p>武汉大学罗玉峰课题组(水利水电学院/水资源工程与调度全国重点实验室)</p>
      <p class="mt-1 text-xs">© {{ new Date().getFullYear() }} All Rights Reserved</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed, reactive, watch } from 'vue'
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
    description: '武汉大学水利水电学院教授，博士生导师。主要研究方向：智慧水利、数字孪生、节水灌溉理论与技术、现代灌区建设。',
    website: 'https://swrh.whu.edu.cn/info/1623/10142.htm'
  },
  {
    id: 2,
    name: '崔远来',
    title: '教授/博导',
    avatar: new URL('@/assets/images/teachers/cui.png', import.meta.url).href,
    description: '武汉大学水利水电学院教授，博士生导师。主要研究方向：节水灌溉及其环境效应、水资源系统最优规划与管理、灌排系统现代化。',
    website: 'https://swrh.whu.edu.cn/info/1081/3033.htm'
  }
])

// 在读学生数据
const currentStudents = ref([
  {
    id: 1,
    name: '华克骥',
    avatar: new URL('@/assets/images/students/huakeji.png', import.meta.url).href,
    degree: '博士研究生',
    research: '智能灌溉决策模型研究'
  },
  {
    id: 3,
    name: '胡旭铧',
    avatar: new URL('@/assets/images/students/huxuhua.png', import.meta.url).href,
    degree: '博士研究生',
    research: '智慧水利'
  },
  {
    id: 4,
    name: '杨怡汀',
    avatar: new URL('@/assets/images/students/yangyiting.jpg', import.meta.url).href,
    degree: '硕士研究生',
    research: '智能灌溉模型研究'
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
    avatar: new URL('@/assets/images/students/weihanjin.jpg', import.meta.url).href,
    degree: '硕士研究生',
    research: '智能灌溉系统应用'
  },
  {
    id: 8,
    name: '张恒',
    avatar: new URL('@/assets/images/students/zhangheng.jpg', import.meta.url).href,
    degree: '硕士研究生',
    research: '智能灌溉模型研究'
  },
  {
    id: 9,
    name: '颜秉钧',
    avatar: new URL('@/assets/images/students/yanbingjun.png', import.meta.url).href,
    degree: '硕士研究生',
    research: '智能灌溉系统应用'
  },
  {
    id: 10,
    name: '李悦悦',
    avatar: new URL('@/assets/images/students/liyueyue.jpg', import.meta.url).href,
    degree: '本科生',
    research: ''
  },
  {
    id: 11,
    name: '吴佩芝',
    avatar: new URL('@/assets/images/students/wupeizhi.jpg', import.meta.url).href,
    degree: '科研助理',
    research: ''
  },
  {
    id: 12,
    name: '郝佳',
    avatar: new URL('@/assets/images/students/haojia.jpg', import.meta.url).href,
    degree: '硕士研究生',
    research: '智能灌溉模型研究'
  },

])

// 毕业学生数据
const graduatedStudents = ref([
  {
    id: 10,
    name: '林恩',
    avatar: new URL('@/assets/images/students/linen.jpg', import.meta.url).href,
    graduationYear: '2025届博士研究生',
    company: '河南农业大学'
  },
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
    graduationYear: '研究生毕业',
    company: '中国水科院'
  },
  {
    id: 5,
    name: '李丹',
    avatar: new URL('@/assets/images/graduate/lidan.png', import.meta.url).href,
    graduationYear: '研究生毕业',
    company: '山东大学'
  },
  {
    id: 6,
    name: '曹静静',
    avatar: new URL('@/assets/images/graduate/caojingjing.png', import.meta.url).href,
    graduationYear: '研究生毕业',
    company: '黄委设计院'
  },
  {
    id: 7,
    name: '罗万琦',
    avatar: new URL('@/assets/images/graduate/luowanqi.png', import.meta.url).href,
    graduationYear: '研究生毕业',
    company: '四川国开行'
  },
  {
    id: 8,
    name: '吴志炎(左) 陈一飞(右)',
    avatar: new URL('@/assets/images/graduate/wuzhiyan.png', import.meta.url).href,
    graduationYear: '研究生毕业',
    company: '黄委设计院 '
  },
  // 可以继续添加更多毕业学生
  {
    id: 9,
    name: '邓轩盈',
    avatar: new URL('@/assets/images/graduate/dengxuanying.jpg', import.meta.url).href,
    graduationYear: '2025届硕士毕业生',
    company: ''
  },
])

// 荣誉墙数据
const honors = ref([
  {
    id: 1,
    title: '国家科学进步科技进步一等奖',
    image: new URL('@/assets/images/honors/honor1.jpg', import.meta.url).href,
    date: '2016年12月'
  },
  {
    id: 2,
    title: '湖北省科学技术进步二等奖',
    image: new URL('@/assets/images/honors/honor2.jpg', import.meta.url).href,
    date: '2024年3月'
  },
  {
    id: 3,
    title: '农业节水科技一等奖',
    image: new URL('@/assets/images/honors/honor3.jpg', import.meta.url).href,
    date: '2023年10月'
  },
  {
    id: 4,
    title: '农业节水科技一等奖',
    image: new URL('@/assets/images/honors/honor4.jpg', import.meta.url).href,
    date: '2023年10月'
  },
  {
    id: 5,
    title: '大禹水利科学技术进步二等奖',
    image: new URL('@/assets/images/honors/honor5.jpg', import.meta.url).href,
    date: '2024年11月'
  },
  {
    id: 6,
    title: '农业节水科技一等奖',
    image: new URL('@/assets/images/honors/honor6.jpg', import.meta.url).href,
    date: '2018年1月'
  },
  {
    id: 7,
    title: '教育部科学技术进步二等奖',
    image: new URL('@/assets/images/honors/honor7.jpg', import.meta.url).href,
    date: '2018年2月'
  },
  // {
  //   id: 8,
  //   title: '荣誉8',
  //   image: new URL('@/assets/images/honors/honors8.png', import.meta.url).href,
  //   date: '2023年6月'
  // }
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
      student: { maxWidth: 180, maxHeight: 200 },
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

// 图片预览相关的状态
const showPreview = ref(false)
const previewImage = ref(null)
const isImageLoading = ref(false)

// 修改图片预览相关的方法
const showImagePreview = (item) => {
  // console.log('showImagePreview called with:', item)

  try {
    if (!item || !item.image) {
      throw new Error('Invalid item or missing image')
    }

    isImageLoading.value = true
    previewImage.value = {
      url: item.image,
      title: item.title || '',
      date: item.date || '',
      description: item.description || ''
    }
    showPreview.value = true

    console.log('Preview state updated:', {
      isLoading: isImageLoading.value,
      previewImage: previewImage.value,
      showPreview: showPreview.value
    })
  } catch (error) {
    console.error('Error in showImagePreview:', error)
    isImageLoading.value = false
  }
}

const closePreview = () => {
  showPreview.value = false
  setTimeout(() => {
    previewImage.value = null
    isImageLoading.value = false
  }, 300)
}

const onPreviewImageLoad = () => {
  isImageLoading.value = false
}

// 修改图片点击处理方法
const handleImageClick = (item) => {
  console.log('Click event triggered') // 添加事件触发日志
  // console.log('Honor object:', honor) // 打印完整的 honor 对象

  if (!item || !item.image) {
    console.warn('Invalid item object:', item)
    return
  }

  try {
    showImagePreview({
      image: item.image,
      title: item.title,
      date: item.date,
      description: item.description
    })
  } catch (error) {
    console.error('Error in handleImageClick:', error)
  }
}


// 轮播状态管理
const currentSlideInfo = reactive({
  currentPage: 0,
  totalPages: 0,
  itemsPerPage: 3
})

const graduatedSlideInfo = reactive({
  currentPage: 0,
  totalPages: 0,
  itemsPerPage: 3
})

// 添加一个打乱数组的函数
const shuffleArray = (array) => {
  const newArray = [...array]; // 创建一个新数组，避免修改原数组
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// 修改研究团队数据的计算属性
const currentStudentGroups = computed(() => {
  const groups = []
  const itemsPerGroup = currentSlideInfo.itemsPerPage

  // 对 currentStudents.value 进行打乱
  const shuffledStudents = shuffleArray(currentStudents.value)

  for (let i = 0; i < shuffledStudents.length; i += itemsPerGroup) {
    groups.push(shuffledStudents.slice(i, i + itemsPerGroup))
  }

  // 更新总页数
  currentSlideInfo.totalPages = groups.length
  return groups
})

const graduatedStudentGroups = computed(() => {
  const groups = []
  const itemsPerGroup = graduatedSlideInfo.itemsPerPage

  // 对 graduatedStudents.value 进行打乱
  const shuffledGraduates = shuffleArray(graduatedStudents.value)

  for (let i = 0; i < shuffledGraduates.length; i += itemsPerGroup) {
    groups.push(shuffledGraduates.slice(i, i + itemsPerGroup))
  }

  // 更新总页数
  graduatedSlideInfo.totalPages = groups.length
  return groups
})

// 添加荣誉墙的轮播状态
const honorSlideInfo = reactive({
  currentPage: 0,
  totalPages: 0,
  itemsPerPage: 3
})

// 荣誉墙数据分组
const honorGroups = computed(() => {
  const groups = []
  const itemsPerGroup = honorSlideInfo.itemsPerPage

  for (let i = 0; i < honors.value.length; i += itemsPerGroup) {
    groups.push(honors.value.slice(i, i + itemsPerGroup))
  }

  // 更新总页数
  honorSlideInfo.totalPages = groups.length
  return groups
})

// 修改切换函数，支持荣誉墙
const nextSlide = (type) => {
  const info = type === 'current' ? currentSlideInfo :
               type === 'graduated' ? graduatedSlideInfo :
               honorSlideInfo
  if (info.currentPage < info.totalPages - 1) {
    info.currentPage++
  }
}

const prevSlide = (type) => {
  const info = type === 'current' ? currentSlideInfo :
               type === 'graduated' ? graduatedSlideInfo :
               honorSlideInfo
  if (info.currentPage > 0) {
    info.currentPage--
  }
}

const goToPage = (type, page) => {
  const info = type === 'current' ? currentSlideInfo :
               type === 'graduated' ? graduatedSlideInfo :
               honorSlideInfo
  if (page >= 0 && page < info.totalPages) {
    info.currentPage = page
  }
}

// 重置页码时也包含荣誉墙
watch([currentStudents, graduatedStudents, honors], () => {
  currentSlideInfo.currentPage = 0
  graduatedSlideInfo.currentPage = 0
  honorSlideInfo.currentPage = 0
})

// 添加简单的跳转方法
const handleTeacherDetail = (url) => {
  if (url) {
    window.open(url, '_blank')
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
    if (e.key === 'Escape' && showPreview.value) {
      closePreview()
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
    if (e.key === 'Escape' && showPreview.value) {
      closePreview()
    }
  })
})

// 添加禁止滚动的处理
watch(showPreview, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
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
  transform: scale(1.02);
  filter: brightness(0.9);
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
  width: 100%;
  height: 200px; /* 固定高度确保一致性 */
  transition: all 0.3s ease;
}

/* 荣誉墙图片样式 */
.honor-avatar-container img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 优化荣誉墙卡片悬浮效果 */
.group:hover .honor-avatar-container {
  transform: translateY(-4px);
}

.group:hover .honor-avatar-container img {
  transform: scale(1.05);
  filter: brightness(1.1) contrast(1.05);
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

/* 添加卡片滑动动画效果 */
.flex {
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
}

/* 添加卡片悬浮动画 */
.group {
  transform: translateY(0);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.group:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 25px -5px rgba(0, 163, 255, 0.1),
              0 10px 10px -5px rgba(0, 229, 255, 0.04);
}

/* 优化图片悬浮效果 */
.student-avatar-container img,
.teacher-avatar-container img,
.honor-avatar-container img {
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1),
              filter 0.6s ease;
}

.group:hover .student-avatar-container img,
.group:hover .teacher-avatar-container img,
.group:hover .honor-avatar-container img {
  transform: scale(1.08);
  filter: brightness(1.1);
}

/* 添加科技感扫描线动画 */
.group::before {
  content: '';
  position: absolute;
  top: 0;
  left: -150%;
  width: 150%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(0, 163, 255, 0.2),
    rgba(0, 229, 255, 0.2),
    transparent
  );
  transform: skewX(-25deg);
  transition: 0.75s;
  z-index: 1;
}

.group:hover::before {
  left: 100%;
}

/* 添加分页指示器动画 */
.space-x-2 button {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.space-x-2 button:hover {
  transform: scale(1.2);
  background-color: rgba(0, 163, 255, 0.8);
}

/* 添加箭头按钮动画 */
.carousel-button {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.carousel-button:not(:disabled):hover {
  transform: translateY(-50%) scale(1.1);
  background-color: rgba(255, 255, 255, 0.15);
  box-shadow: 0 0 20px rgba(0, 163, 255, 0.3);
}

/* 添加卡片内容渐入动画 */
.group .text-center {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0.9;
}

.group:hover .text-center {
  opacity: 1;
  transform: translateY(-4px);
}

/* 添加光晕效果 */
.group::after {
  content: '';
  position: absolute;
  inset: -1px;
  background: linear-gradient(90deg, #00A3FF, #00E5FF);
  opacity: 0;
  transition: opacity 0.4s ease;
  border-radius: inherit;
  z-index: -1;
}

.group:hover::after {
  opacity: 0.15;
}

/* 添加图片加载动画 */
@keyframes imageLoad {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

img {
  animation: imageLoad 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 优化分组切换动画 */
.grid-cols-3 {
  transition: opacity 0.3s ease;
}

.grid-cols-3:not(:first-child) {
  animation: slideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 添加新的样式，不影响原有样式 */
.honor-avatar-container:hover .cursor-pointer {
  filter: brightness(1.1);
}

/* 优化预览动画 */
.group-hover\:scale-100 {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 确保模态框在最上层 */
.z-\[100\] {
  z-index: 100;
}

/* 添加模态框动画 */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

/* 优化图片加载动画 */
img {
  opacity: 0;
  animation: fadeIn 0.3s ease forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* 添加光晕动画 */
@keyframes glow {
  0%, 100% {
    opacity: 0.1;
  }
  50% {
    opacity: 0.2;
  }
}

.group:hover .blur-lg {
  animation: glow 2s ease-in-out infinite;
}

/* 确保预览层在正确的位置 */
.absolute {
  position: absolute;
}

.inset-0 {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}

/* 优化背景模糊效果 */
.backdrop-blur-\[2px\] {
  backdrop-filter: blur(2px);
}

/* 确保过渡动画流畅 */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

/* 优化悬浮效果样式 */
.group:hover img {
  transform: scale(1.02);
  filter: brightness(0.9);
}

/* 确保预览效果限制在图片区域内 */
.honor-avatar-container .group {
  overflow: hidden;
  border-radius: 0.5rem;
}

/* 优化文字可读性 */
.text-cyan-400 {
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
}

/* 添加新的样式 */
.pointer-events-none {
  pointer-events: none;
}

/* 确保图片容器可以正确接收点击事件 */
.cursor-pointer {
  cursor: pointer;
  position: relative;
  z-index: 2; /* 提高 z-index 确保可点击 */
}

/* 确保其他元素不会阻挡点击事件 */
.honor-avatar-container {
  position: relative;
  z-index: 1;
}

/* 移除可能影响点击的样式 */
.pointer-events-none {
  pointer-events: none;
}

/* 确保悬浮效果不会影响点击 */
.group:hover {
  z-index: 3;
}

/* 添加新的预览模态框样式 */
.backdrop-blur-xl {
  backdrop-filter: blur(24px);
}

.backdrop-blur-2xl {
  backdrop-filter: blur(32px);
}

/* 优化加载动画 */
@keyframes pulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
}

/* 添加科技感装饰边框动画 */
.rotate-glow {
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 禁止背景滚动 */
.overflow-hidden {
  overflow: hidden;
  overscroll-behavior: none;
  touch-action: none;
}

/* 其他样式保持不变... */

/* 关闭按钮相关样式 */
.backdrop-blur-sm {
  backdrop-filter: blur(8px);
}

/* 优化按钮悬浮效果 */
.group:hover .text-cyan-400 {
  filter: brightness(1.2);
}

/* 确保按钮在最上层 */
.absolute.top-4.right-4 {
  z-index: 60;
  margin: 1rem;
}

/* 确保按钮在图片上方 */
.absolute.top-4.right-4 {
  position: fixed;
}
</style>
