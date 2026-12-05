<script setup lang="ts">
/**
 * 全站布局外壳
 * - ≥1024：左侧品牌栏常驻 + 右侧顶栏与内容区
 * - <1024：单列，页面沿用各自的 AppHeader
 */
import { useIsDesktop } from '@/composables/useBreakpoint'
import BrandRail from './BrandRail.vue'
import TopBar from './TopBar.vue'
import MobileNav from './MobileNav.vue'

const isDesktop = useIsDesktop()
</script>

<template>
  <div class="shell" :class="{ 'shell--rail': isDesktop }">
    <BrandRail v-if="isDesktop" />
    <div class="shell__main">
      <TopBar v-if="isDesktop" />
      <main class="workspace">
        <slot />
      </main>
    </div>

    <MobileNav />
  </div>
</template>
