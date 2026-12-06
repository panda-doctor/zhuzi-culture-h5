<script setup lang="ts">
/**
 * 移动端抽屉导航：从左侧滑入，承载品牌、四章导航、印记进度与工具区。
 * 仅在小屏渲染（≥1024px 由桌面品牌栏接管，此处 display:none）。
 */
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SealMark from '@/components/ui/SealMark.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import SourcesDialog from '@/components/SourcesDialog.vue'
import { CHAPTERS } from '@/data/chapters'
import { useProgressStore } from '@/stores/progress'
import { useSettingsStore } from '@/stores/settings'
import { useSound } from '@/composables/useSound'
import { showToast } from '@/composables/useToast'
import { mobileNavOpen } from '@/composables/useMobileNav'

const route = useRoute()
const router = useRouter()
const progress = useProgressStore()
const settings = useSettingsStore()
const play = useSound()

const sourcesOpen = ref(false)
const resetOpen = ref(false)

const activeId = computed(() => String(route.params.chapterId ?? ''))
const remaining = computed(() => progress.totalCount - progress.completedCount)

// 路由变化时自动收起抽屉，避免残留在新页面之上
watch(
  () => route.fullPath,
  () => {
    mobileNavOpen.value = false
  }
)

function go(path: string) {
  mobileNavOpen.value = false
  if (route.path === path) return
  play('tap')
  void router.push(path)
}

function toggleSound() {
  settings.toggleSound()
  if (settings.soundEnabled) play('tap')
}

function confirmReset() {
  progress.reset()
  resetOpen.value = false
  mobileNavOpen.value = false
  play('tap')
  showToast('探索进度已清空，可以重新开始')
  if (route.path !== '/') void router.push('/')
}

// 先收起抽屉再打开弹层，避免弹层 z-index 低于抽屉而被遮挡
function openSources() {
  mobileNavOpen.value = false
  sourcesOpen.value = true
}

function openReset() {
  mobileNavOpen.value = false
  resetOpen.value = true
}
</script>

<template>
  <Transition name="drawer">
    <div v-if="mobileNavOpen" class="drawer" @click.self="mobileNavOpen = false">
      <aside class="drawer__panel" role="dialog" aria-modal="true" aria-label="作品导航">
        <div class="drawer__brand">
          <div class="drawer__brand-head">
            <p class="drawer__kicker">武夷山朱子文创设计大赛<br />数字文创赛道</p>
            <SealMark char="礼" :size="40" />
          </div>
          <h2 class="drawer__title">一方清塘<em>·</em>礼行五夫</h2>
        </div>

        <div class="drawer__rule" />

        <p class="drawer__cap">四 章 探 索</p>
        <nav class="drawer__nav">
          <button
            v-for="(chapter, index) in CHAPTERS"
            :key="chapter.id"
            class="dn"
            :class="{ 'is-active': activeId === chapter.id, 'is-done': progress.isCompleted(chapter.id) }"
            type="button"
            @click="go(chapter.route)"
          >
            <span class="dn__no">0{{ index + 1 }}</span>
            <span class="dn__text">
              <span class="dn__name">{{ chapter.title }}</span>
              <span class="dn__loc">{{ chapter.locationName }}</span>
            </span>
            <span class="dn__state">{{ progress.isCompleted(chapter.id) ? chapter.stampChar : '·' }}</span>
          </button>
        </nav>

        <div class="drawer__progress">
          <div class="drawer__count">
            <span>文化印记</span>
            <span><strong>{{ progress.completedCount }}</strong> / {{ progress.totalCount }}</span>
          </div>
          <div class="drawer__meter" aria-hidden="true">
            <i v-for="n in progress.totalCount" :key="n" :class="{ 'is-on': n <= progress.completedCount }" />
          </div>
        </div>

        <div class="drawer__cta">
          <button
            class="btn btn--primary btn--block btn--sm"
            type="button"
            :disabled="!progress.allCompleted"
            @click="go('/ceremony')"
          >
            {{ progress.allCompleted ? '赴数字开笔礼' : `再集 ${remaining} 枚印记` }}
          </button>
        </div>

        <div class="drawer__tools">
          <button
            class="drawer__tool"
            :class="{ 'is-on': settings.soundEnabled }"
            type="button"
            :aria-pressed="settings.soundEnabled"
            @click="toggleSound"
          >
            声音{{ settings.soundEnabled ? '开' : '关' }}
          </button>
          <button class="drawer__tool" type="button" @click="openSources">来源</button>
          <button class="drawer__tool" type="button" @click="openReset">重置</button>
        </div>
      </aside>

      <button class="drawer__close" type="button" aria-label="关闭菜单" @click="mobileNavOpen = false">×</button>

      <ConfirmDialog
        :open="resetOpen"
        title="重新体验？"
        message="将清空本机保存的四枚印记、仪式状态与礼笺记录，此操作无法撤销。"
        confirm-text="清空并重来"
        cancel-text="保留进度"
        danger
        @confirm="confirmReset"
        @cancel="resetOpen = false"
      />
      <SourcesDialog :open="sourcesOpen" @close="sourcesOpen = false" />
    </div>
  </Transition>
</template>

<style scoped>
.drawer {
  position: fixed;
  inset: 0;
  z-index: 96;
  display: flex;
  background: rgba(29, 48, 40, 0.5);
  backdrop-filter: blur(2px);
}

.drawer__panel {
  display: flex;
  flex-direction: column;
  width: min(82vw, 320px);
  height: 100%;
  padding: calc(env(safe-area-inset-top, 0px) + 22px) 20px
    calc(env(safe-area-inset-bottom, 0px) + 18px);
  overflow-y: auto;
  color: var(--rail-text);
  background:
    radial-gradient(120% 46% at 16% 0%, rgba(168, 196, 177, 0.2), rgba(168, 196, 177, 0) 62%),
    linear-gradient(178deg, var(--rail-1) 0%, var(--rail-2) 82%);
  box-shadow: 12px 0 40px rgba(0, 0, 0, 0.28);
}

.drawer__brand-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.drawer__kicker {
  font-size: 10px;
  letter-spacing: 0.2em;
  line-height: 1.7;
  color: rgba(214, 198, 163, 0.78);
}

.drawer__title {
  margin-top: 12px;
  font-family: var(--font-title);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--rail-text);
}

.drawer__title em {
  font-style: normal;
  color: rgba(214, 198, 163, 0.85);
  padding: 0 2px;
}

.drawer__rule {
  margin: 20px 0 16px;
  height: 1px;
  background: linear-gradient(90deg, rgba(214, 198, 163, 0.34), rgba(214, 198, 163, 0));
}

.drawer__cap {
  font-size: 9.5px;
  letter-spacing: 0.26em;
  color: rgba(214, 198, 163, 0.55);
  margin-bottom: 10px;
}

.drawer__nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dn {
  position: relative;
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr) 26px;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 56px;
  padding: 10px 8px 10px 10px;
  border-radius: 10px;
  text-align: left;
  color: var(--rail-text-soft);
  transition: background-color var(--dur) var(--ease-soft), color var(--dur) var(--ease-soft);
}

.dn::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 2px;
  height: 20px;
  margin-top: -10px;
  border-radius: 2px;
  background: var(--cinnabar-soft);
  transform: scaleY(0);
  transition: transform var(--dur) var(--ease-out);
}

.dn.is-active {
  background: rgba(245, 241, 231, 0.1);
  color: var(--rail-text);
}

.dn.is-active::before {
  transform: scaleY(1);
}

.dn__no {
  font-size: 9.5px;
  letter-spacing: 0.12em;
  color: rgba(214, 198, 163, 0.62);
}

.dn__name {
  display: block;
  font-family: var(--font-title);
  font-size: 15px;
  letter-spacing: 0.12em;
}

.dn__loc {
  display: block;
  margin-top: 1px;
  font-size: 10px;
  letter-spacing: 0.06em;
  color: rgba(245, 241, 231, 0.42);
}

.dn__state {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1px dashed rgba(245, 241, 231, 0.26);
  font-family: var(--font-title);
  font-size: 13px;
  color: rgba(245, 241, 231, 0.34);
  transition: all var(--dur) var(--ease-soft);
}

.dn.is-done .dn__state {
  border: 1px solid rgba(214, 138, 117, 0.85);
  color: #ecb7a6;
  background: rgba(183, 92, 67, 0.2);
}

.drawer__progress {
  margin-top: auto;
  padding-top: 20px;
}

.drawer__count {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 11px;
  letter-spacing: 0.1em;
  color: rgba(245, 241, 231, 0.5);
}

.drawer__count strong {
  font-family: var(--font-title);
  font-size: 20px;
  font-weight: 600;
  color: var(--rail-text);
  padding-right: 2px;
}

.drawer__meter {
  display: flex;
  gap: 5px;
  margin-top: 10px;
}

.drawer__meter i {
  flex: 1;
  height: 3px;
  border-radius: 2px;
  background: rgba(245, 241, 231, 0.16);
  transition: background-color var(--dur-slow) var(--ease-out);
}

.drawer__meter i.is-on {
  background: linear-gradient(90deg, rgba(214, 198, 163, 0.9), rgba(183, 92, 67, 0.9));
}

.drawer__cta {
  margin-top: 16px;
}

.drawer__tools {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(245, 241, 231, 0.1);
}

.drawer__tool {
  padding: 7px 9px;
  border-radius: var(--r-full);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: rgba(245, 241, 231, 0.55);
  transition: color var(--dur) var(--ease-soft), background-color var(--dur) var(--ease-soft);
}

.drawer__tool:hover {
  color: var(--rail-text);
  background: rgba(245, 241, 231, 0.08);
}

.drawer__tool.is-on {
  color: rgba(214, 198, 163, 0.95);
}

.drawer__close {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 12px);
  right: 14px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: rgba(245, 241, 231, 0.7);
  background: rgba(245, 241, 231, 0.08);
  font-size: 18px;
}

/* 抽屉过渡 */
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity var(--dur) var(--ease-soft);
}
.drawer-enter-active .drawer__panel,
.drawer-leave-active .drawer__panel {
  transition: transform var(--dur) var(--ease-out);
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from .drawer__panel,
.drawer-leave-to .drawer__panel {
  transform: translateX(-100%);
}

/* 桌面由品牌栏接管，抽屉不渲染 */
@media (min-width: 1024px) {
  .drawer {
    display: none;
  }
}
</style>
