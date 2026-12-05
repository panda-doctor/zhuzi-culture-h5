<script setup lang="ts">
/**
 * 桌面内容区顶栏：返回、面包屑、页面标题与进度胶囊
 * 样式位于 styles/desktop.css（仅在 ≥1024px 渲染）
 */
import { useRouter } from 'vue-router'
import { usePageContext } from '@/composables/usePageContext'
import { useProgressStore } from '@/stores/progress'

const router = useRouter()
const progress = useProgressStore()
const { title, crumb, backTarget, showBack } = usePageContext()

function back() {
  if (window.history.length > 1) {
    router.back()
  } else {
    void router.push(backTarget.value)
  }
}
</script>

<template>
  <header class="topbar">
    <div class="topbar__inner">
      <div class="topbar__left">
        <button v-if="showBack" class="topbar__back" type="button" aria-label="返回上一页" @click="back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 5 8 12l7 7"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <div>
          <p class="topbar__crumb">{{ crumb }}</p>
          <h2 class="topbar__title">{{ title }}</h2>
        </div>
      </div>

      <div class="topbar__right">
        <span class="topbar__chip">
          印记 <strong>{{ progress.completedCount }}</strong> / {{ progress.totalCount }}
        </span>
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>
