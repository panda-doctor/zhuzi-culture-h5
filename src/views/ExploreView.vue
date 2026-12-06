<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import CultureMap from '@/components/CultureMap.vue'
import ExplorePanel from '@/components/ExplorePanel.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import StampBadge from '@/components/StampBadge.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import SourcesDialog from '@/components/SourcesDialog.vue'
import { CHAPTERS, type ChapterConfig } from '@/data/chapters'
import { useProgressStore } from '@/stores/progress'
import { useSound } from '@/composables/useSound'
import { useIsDesktop } from '@/composables/useBreakpoint'
import { showToast } from '@/composables/useToast'

const router = useRouter()
const progress = useProgressStore()
const play = useSound()
const isDesktop = useIsDesktop()

const selected = ref<ChapterConfig | null>(null)
const sourcesOpen = ref(false)
const resetOpen = ref(false)

const nextChapter = computed(() => progress.nextChapter)
const nextId = computed(() => progress.nextChapter?.id ?? '')
const selectedId = computed(() => selected.value?.id ?? '')

function openSheet(chapter: ChapterConfig) {
  selected.value = chapter
  play('tap')
}

function closeSheet() {
  selected.value = null
}

function enterChapter() {
  const chapter = selected.value
  if (!chapter) return
  selected.value = null
  void router.push(chapter.route)
}

function goNext() {
  if (!nextChapter.value) return
  void router.push(nextChapter.value.route)
}

function goCeremony() {
  void router.push('/ceremony')
}

function confirmReset() {
  progress.reset()
  resetOpen.value = false
  play('tap')
  showToast('探索进度已清空，可以重新开始')
}
</script>

<template>
  <div class="page explore">
    <AppHeader title="五夫寻礼图" fallback="/">
      <template #right>
        <button class="hdr-action" type="button" aria-label="查看内容来源" @click="sourcesOpen = true">
          来源
        </button>
      </template>
    </AppHeader>

    <div class="page-body explore__body">
      <div class="explore__intro">
        <p class="eyebrow">五 夫 寻 礼</p>
        <h2 class="explore__intro-title">四处印记，四段旅程</h2>
        <p class="t-sm explore__intro-text">
          请选择一处开启探索。四个章节可自由选择顺序，已完成的印记会在此点亮。
        </p>
      </div>

      <div class="explore__cols">
        <div class="explore__stage">
          <CultureMap
            :chapters="CHAPTERS"
            :completed="progress.completedChapters"
            :highlight-id="nextId"
            @select="openSheet"
          />
        </div>

        <div class="explore__side">
          <ExplorePanel class="explore__panel" :chapters="CHAPTERS" :completed="progress.completedChapters" :active-id="selectedId" :next-id="nextId" @select="openSheet" @enter="(c) => router.push(c.route)" />

          <div class="card progress-card">
            <ProgressBar :completed="progress.completedCount" :total="progress.totalCount" />
            <div class="stamp-row">
              <StampBadge
                v-for="chapter in CHAPTERS"
                :key="chapter.id"
                :chapter="chapter"
                :collected="progress.isCompleted(chapter.id)"
                :size="40"
                show-name
              />
            </div>
          </div>

          <div class="explore__actions">
            <button
              v-if="!progress.allCompleted && nextChapter"
              class="btn btn--primary btn--block btn--sm explore__next"
              type="button"
              @click="goNext"
            >
              继续探索 · {{ nextChapter.locationName }}
            </button>
            <button
              v-if="progress.allCompleted"
              class="btn btn--primary btn--block btn--sm"
              type="button"
              @click="goCeremony"
            >
              四印已集 · 赴数字开笔礼
            </button>
            <button
              v-if="progress.completedCount > 0"
              class="btn btn--ghost btn--block btn--sm"
              type="button"
              @click="resetOpen = true"
            >
              重新体验
            </button>
            <p class="t-xs explore__note">
              地图为文化体验示意，非真实比例导航图；建筑形制与沿革以核验后的资料为准。
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- 地点详情（手机端底部抽屉；Teleport 保证遮罩覆盖头部） -->
    <Teleport to="body">
      <Transition name="sheet">
        <div
          v-if="selected && !isDesktop"
          class="sheet"
          role="dialog"
          aria-modal="true"
          :aria-label="`${selected.locationName}介绍`"
          @click.self="closeSheet"
        >
        <div class="sheet__panel">
          <div class="sheet__grab" aria-hidden="true" />
          <div class="sheet__head">
            <div>
              <p class="eyebrow">{{ selected.chapterNo }} · {{ selected.theme }}</p>
              <h2 class="sheet__title">{{ selected.locationName }}</h2>
            </div>
            <span class="tag" :class="{ 'tag--cinnabar': progress.isCompleted(selected.id) }">
              {{ progress.isCompleted(selected.id) ? '印记已点亮' : '待探索' }}
            </span>
          </div>

          <p class="sheet__sub">{{ selected.title }}</p>
          <p class="t-sm sheet__desc">{{ selected.description }}</p>

          <div class="sheet__meta">
            <StampBadge
              :chapter="selected"
              :collected="progress.isCompleted(selected.id)"
              :size="52"
              :pop="progress.isCompleted(selected.id)"
            />
            <div class="sheet__meta-text">
              <p class="t-xs">对应印记</p>
              <p class="sheet__stamp-name">{{ selected.stampName }}</p>
            </div>
          </div>

          <div class="sheet__actions">
            <button class="btn btn--primary btn--block btn--sm" type="button" @click="enterChapter">
              {{ progress.isCompleted(selected.id) ? '再次进入浏览' : '进入探索' }}
            </button>
            <button class="btn btn--text btn--sm btn--block" type="button" @click="closeSheet">
              先看看别处
            </button>
          </div>
        </div>
      </div>
      </Transition>
    </Teleport>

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
</template>

<style scoped>
.explore__body {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  padding-top: var(--sp-2);
}

.hdr-action {
  padding: 6px 10px;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--inkgreen);
  border-radius: var(--r-full);
  border: 1px solid rgba(54, 89, 75, 0.22);
}

.explore__intro {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.explore__intro-title {
  font-family: var(--font-title);
  font-size: var(--fs-h2);
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--inkgreen-deep);
}

.explore__cols {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

.explore__side {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.explore__panel {
  display: none;
}

.progress-card {
  padding: var(--sp-4);
}

.stamp-row {
  display: flex;
  justify-content: space-between;
  gap: var(--sp-2);
  margin-top: var(--sp-4);
  padding-top: var(--sp-4);
  border-top: 1px dashed rgba(61, 64, 59, 0.14);
}

.explore__actions {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.explore__note {
  text-align: center;
  margin-top: var(--sp-2);
}

/* 底部弹层 */
.sheet {
  position: fixed;
  inset: 0;
  z-index: 86;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgba(39, 45, 42, 0.45);
  backdrop-filter: blur(2px);
}

.sheet__panel {
  width: 100%;
  max-width: var(--shell-max);
  padding: var(--sp-2) var(--sp-5) calc(var(--sp-5) + env(safe-area-inset-bottom, 0px));
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  background: var(--paper-light);
  box-shadow: 0 -12px 32px rgba(39, 64, 54, 0.18);
}

.sheet__grab {
  width: 36px;
  height: 4px;
  margin: 0 auto var(--sp-3);
  border-radius: 2px;
  background: rgba(61, 64, 59, 0.16);
}

.sheet__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--sp-3);
}

.sheet__title {
  margin-top: 6px;
  font-family: var(--font-title);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--inkgreen-deep);
}

.sheet__sub {
  margin-top: var(--sp-3);
  font-family: var(--font-title);
  font-size: 15px;
  letter-spacing: 0.14em;
  color: var(--gold);
}

.sheet__desc {
  margin-top: 4px;
}

.sheet__meta {
  display: flex;
  align-items: center;
  gap: var(--sp-4);
  margin: var(--sp-4) 0;
  padding: var(--sp-3) var(--sp-4);
  border-radius: var(--r-md);
  background: rgba(240, 248, 241, 0.6);
}

.sheet__stamp-name {
  font-family: var(--font-title);
  font-size: 16px;
  letter-spacing: 0.1em;
  color: var(--cinnabar);
}

.sheet__actions {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 240ms var(--ease-soft);
}
.sheet-enter-active .sheet__panel,
.sheet-leave-active .sheet__panel {
  transition: transform 300ms var(--ease-out);
}
.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}
.sheet-enter-from .sheet__panel,
.sheet-leave-to .sheet__panel {
  transform: translateY(28px);
}

/* 平板：单列但地图限宽，避免纵向拉得过长 */
@media (min-width: 640px) and (max-width: 1023px) {
  .explore__body {
    padding-inline: 48px;
  }

  .explore__stage {
    max-width: 520px;
    margin-inline: auto;
  }
}

/* ===========================================================
   桌面：地图主栏 + 右栏地点清单与内联详情
   =========================================================== */
@media (min-width: 1200px) {
  .explore__body {
    gap: 22px;
  }

  .explore__intro {
    max-width: 640px;
  }

  .explore__intro-title {
    font-size: var(--fs-h1-lg);
  }

  .explore__intro-text {
    max-width: 520px;
    font-size: 14px;
  }

  .explore__cols {
    display: grid;
    grid-template-columns: minmax(0, 1.16fr) minmax(320px, 0.84fr);
    gap: clamp(24px, 2.4vw, 40px);
    align-items: start;
  }

  /* 地图保持 360:500 原始比例，靠限宽控制高度，保证热点与画面精确对齐 */
  .explore__stage {
    max-width: 540px;
  }

  .explore__side {
    position: sticky;
    top: calc(var(--topbar-h) + 8px);
    gap: 14px;
  }

  .explore__panel {
    display: flex;
  }

  .explore__next {
    display: none;
  }

  .explore__note {
    text-align: left;
  }

  .progress-card {
    padding: 16px 18px;
  }

  .stamp-row {
    margin-top: 12px;
    padding-top: 12px;
  }
}
</style>
