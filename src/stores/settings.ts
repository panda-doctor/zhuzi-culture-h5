/**
 * 偏好设置：声音开关、减少动态效果
 * 首次进入不强制播放声音，必须由用户主动开启。
 */
import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { loadSettings, saveSettings } from '@/utils/storage'
import { type AppSettings } from '@/utils/validation'

export const useSettingsStore = defineStore('settings', () => {
  const state = ref<AppSettings>(loadSettings())

  /** 系统级“减少动态效果”偏好 */
  const systemReduceMotion = ref(
    typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => {
      systemReduceMotion.value = e.matches
    }
    if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onChange)
  }

  const soundEnabled = computed(() => state.value.sound)
  const reduceMotion = computed(() => state.value.reduceMotion || systemReduceMotion.value)

  watch(
    state,
    (value) => {
      saveSettings(value)
    },
    { deep: true }
  )

  function toggleSound() {
    state.value.sound = !state.value.sound
  }

  function setSound(value: boolean) {
    state.value.sound = value
  }

  function toggleReduceMotion() {
    state.value.reduceMotion = !state.value.reduceMotion
  }

  return {
    state,
    soundEnabled,
    reduceMotion,
    systemReduceMotion,
    toggleSound,
    setSound,
    toggleReduceMotion
  }
})
