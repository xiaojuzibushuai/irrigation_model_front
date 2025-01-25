<template>
  <div class="p-4">
    <h3 class="text-lg font-medium">用户设置</h3>
    <form @submit.prevent="saveSettings" class="mt-4 space-y-4">
      <!-- 通知设置 -->
      <div>
        <label class="flex items-center">
          <input
            v-model="settings.notifications"
            type="checkbox"
            class="form-checkbox"
          />
          <span class="ml-2">启用通知</span>
        </label>
      </div>

      <!-- 数据刷新间隔 -->
      <div>
        <label class="block text-sm font-medium">数据刷新间隔</label>
        <select
          v-model="settings.refreshInterval"
          class="mt-1 block w-full rounded-md border-gray-300"
        >
          <option value="30">30秒</option>
          <option value="60">1分钟</option>
          <option value="300">5分钟</option>
        </select>
      </div>

      <button
        type="submit"
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
      >
        保存设置
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { getUserSettings, updateUserSettings } from '@/api/auth'
import { useLoading } from '@/composables/useLoading'

const { withLoading } = useLoading()
const settings = reactive({
  notifications: false,
  refreshInterval: 60
})

const saveSettings = async () => {
  await withLoading(updateUserSettings(settings))
}
</script> 