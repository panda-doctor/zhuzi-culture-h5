/**
 * 断点判断
 * ------------------------------------------------------------------
 * 仅用于「必须做逻辑分支」的场景（桌面内联详情 / 移动底部抽屉、
 * 桌面指针光晕等）。纯排版差异一律交给 CSS 媒体查询，避免首帧抖动。
 */
import { onScopeDispose, ref, type Ref } from 'vue'

function subscribe(query: string, target: Ref<boolean>): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {}
  }

  const mql = window.matchMedia(query)
  target.value = mql.matches

  const onChange = (event: MediaQueryListEvent) => {
    target.value = event.matches
  }

  if (typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }

  // 旧版 Safari 兜底
  mql.addListener(onChange)
  return () => mql.removeListener(onChange)
}

export function useBreakpoint(query: string): Ref<boolean> {
  const matches = ref(false)
  const unsubscribe = subscribe(query, matches)
  onScopeDispose(unsubscribe)
  return matches
}

/** 桌面工作台（内容双栏 + 探索内联详情）阈值：与各页双栏布局的 1200px 保持一致 */
export function useIsDesktop(): Ref<boolean> {
  return useBreakpoint('(min-width: 1200px)')
}

/** 品牌栏/顶栏出现阈值：与 AppHeader、MobileNav 的隐藏阈值 1024px 保持一致 */
export function useHasRail(): Ref<boolean> {
  return useBreakpoint('(min-width: 1024px)')
}

/** 是否支持悬停与精细指针（用于桌面光晕等增强效果） */
export function useHasPointer(): Ref<boolean> {
  return useBreakpoint('(hover: hover) and (pointer: fine)')
}
