/**
 * 移动端抽屉导航的全局开关
 * 由 AppHeader 的菜单按钮打开，MobileNav 组件消费同一状态。
 */
import { ref } from 'vue'

export const mobileNavOpen = ref(false)

export function openMobileNav() {
  mobileNavOpen.value = true
}

export function closeMobileNav() {
  mobileNavOpen.value = false
}
