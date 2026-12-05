import { ref } from 'vue'

const text = ref('')
const visible = ref(false)
let timer: number | undefined

export const toastText = text
export const toastVisible = visible

export function showToast(message: string, duration = 2200): void {
  text.value = message
  visible.value = true
  if (timer) window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    visible.value = false
  }, duration)
}

export function hideToast(): void {
  visible.value = false
  if (timer) window.clearTimeout(timer)
}
