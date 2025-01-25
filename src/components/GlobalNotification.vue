<template>
  <div
    aria-live="assertive"
    class="fixed inset-0 flex items-end px-4 py-6 pointer-events-none sm:p-6 sm:items-start z-50"
  >
    <div class="w-full flex flex-col items-center space-y-4 sm:items-end">
      <transition
        enter-active-class="transform ease-out duration-300 transition"
        enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
        enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
        leave-active-class="transition ease-in duration-100"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isVisible"
          class="max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden"
        >
          <div class="p-4">
            <div class="flex items-start">
              <div class="flex-shrink-0">
                <component
                  :is="icon"
                  class="h-6 w-6"
                  :class="iconClass"
                  aria-hidden="true"
                />
              </div>
              <div class="ml-3 w-0 flex-1 pt-0.5">
                <p class="text-sm font-medium text-gray-900">
                  {{ title }}
                </p>
                <p class="mt-1 text-sm text-gray-500">
                  {{ message }}
                </p>
              </div>
              <div class="ml-4 flex-shrink-0 flex">
                <button
                  @click="hideNotification"
                  class="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <span class="sr-only">关闭</span>
                  <XIcon class="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  CheckCircleIcon,
  ExclamationIcon,
  InformationCircleIcon,
  XIcon
} from '@heroicons/vue/outline'

const props = defineProps({
  type: {
    type: String,
    default: 'info'
  },
  title: String,
  message: String,
  duration: {
    type: Number,
    default: 3000
  }
})

const isVisible = ref(false)
let timer = null

const icon = computed(() => {
  const icons = {
    success: CheckCircleIcon,
    error: ExclamationIcon,
    info: InformationCircleIcon
  }
  return icons[props.type]
})

const iconClass = computed(() => {
  const classes = {
    success: 'text-green-400',
    error: 'text-red-400',
    info: 'text-blue-400'
  }
  return classes[props.type]
})

const showNotification = () => {
  clearTimeout(timer)
  isVisible.value = true
  if (props.duration > 0) {
    timer = setTimeout(() => {
      hideNotification()
    }, props.duration)
  }
}

const hideNotification = () => {
  isVisible.value = false
}

defineExpose({
  show: showNotification,
  hide: hideNotification
})
</script> 