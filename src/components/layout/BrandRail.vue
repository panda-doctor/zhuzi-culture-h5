<script setup lang="ts">
/**
 * 桌面品牌栏
 * 常驻显示：赛事眉题、作品名、四章导航、印记进度、开笔礼入口与工具区。
 * 数据全部来自既有 store，不引入新状态。
 */
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SealMark from '@/components/ui/SealMark.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import SourcesDialog from '@/components/SourcesDialog.vue'
import { CHAPTERS } from '@/data/chapters'
import { useProgressStore } from '@/stores/progress'
import { useSettingsStore } from '@/stores/settings'
import { useSound } from '@/composables/useSound'
import { showToast } from '@/composables/useToast'

const route = useRoute()
const router = useRouter()
const progress = useProgressStore()
const settings = useSettingsStore()
const play = useSound()

const sourcesOpen = ref(false)
const resetOpen = ref(false)

const activeId = computed(() => String(route.params.chapterId ?? ''))
const remaining = computed(() => progress.totalCount - progress.completedCount)

function go(path: string) {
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
  play('tap')
  showToast('探索进度已清空，可以重新开始')
  if (route.path !== '/') void router.push('/')
}
</script>

<template>
  <aside class="rail" aria-label="作品导航">
    <svg class="rail__mist" viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 200c60-56 104-10 150-56 40-40 74 8 110 26 34-30 66-46 100-24 20 12 30 26 40 40v74H0z" opacity=".55" />
      <path d="M0 236c70-30 120 2 176-22 48-20 84 10 122 20 36 10 74 2 102 12v14H0z" opacity=".45" />
    </svg>

    <div class="rail__brand">
      <div class="rail__brand-head">
        <p class="rail__kicker">武夷山朱子文创设计大赛<br />数字文创赛道</p>
        <SealMark char="礼" :size="46" />
      </div>
      <h1 class="rail__title">一方清塘<em>·</em>礼行五夫</h1>
      <p class="rail__sub">穿越千年，与朱子进行一场数字对话</p>
    </div>

    <div class="rail__rule" />

    <p class="rail__cap">四 章 探 索</p>
    <nav class="rail__nav">
      <button
        v-for="(chapter, index) in CHAPTERS"
        :key="chapter.id"
        class="chap"
        :class="{ 'is-active': activeId === chapter.id, 'is-done': progress.isCompleted(chapter.id) }"
        type="button"
        @click="go(chapter.route)"
      >
        <span class="chap__no">0{{ index + 1 }}</span>
        <span class="chap__text">
          <span class="chap__name">{{ chapter.title }}</span>
          <span class="chap__loc">{{ chapter.locationName }}</span>
        </span>
        <span class="chap__state">{{ progress.isCompleted(chapter.id) ? chapter.stampChar : '·' }}</span>
      </button>
    </nav>

    <div class="rail__progress">
      <div class="rail__count">
        <span>文化印记</span>
        <span><strong>{{ progress.completedCount }}</strong> / {{ progress.totalCount }}</span>
      </div>
      <div class="rail__meter" aria-hidden="true">
        <i v-for="n in progress.totalCount" :key="n" :class="{ 'is-on': n <= progress.completedCount }" />
      </div>
    </div>

    <div class="rail__cta">
      <button
        class="btn btn--primary btn--block btn--sm"
        type="button"
        :disabled="!progress.allCompleted"
        @click="go('/ceremony')"
      >
        {{ progress.allCompleted ? '赴数字开笔礼' : `再集 ${remaining} 枚印记` }}
      </button>
      <button class="btn btn--ghost btn--block btn--sm" type="button" @click="go('/explore')">
        {{ activeId ? '返回寻礼图' : '进入寻礼图' }}
      </button>
    </div>

    <div class="rail__tools">
      <button
        class="rail__tool"
        :class="{ 'is-on': settings.soundEnabled }"
        type="button"
        :aria-pressed="settings.soundEnabled"
        @click="toggleSound"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11 5 6.5 9H3.5v6h3L11 19z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
          <path
            v-if="settings.soundEnabled"
            d="M15 8.5c1.6 1.8 1.6 5.2 0 7"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          />
          <path v-else d="M15.5 9.5 20 14.5M20 9.5l-4.5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        声音{{ settings.soundEnabled ? '开' : '关' }}
      </button>
      <button class="rail__tool" type="button" @click="sourcesOpen = true">来源</button>
      <button class="rail__tool" type="button" @click="resetOpen = true">重置</button>
    </div>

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
  </aside>
</template>

<style scoped>
.rail__nav {
  display: flex;
  flex-direction: column;
}

.chap__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
</style>
