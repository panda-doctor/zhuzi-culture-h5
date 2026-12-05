<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import StampBadge from '@/components/StampBadge.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import SourcesDialog from '@/components/SourcesDialog.vue'
import { CHAPTERS } from '@/data/chapters'
import { useProgressStore } from '@/stores/progress'
import { isIOS, isWeChat, renderPoster, triggerDownload } from '@/utils/poster'
import { showToast } from '@/composables/useToast'
import { useSound } from '@/composables/useSound'

const router = useRouter()
const progress = useProgressStore()
const play = useSound()

const posterUrl = ref('')
const fileName = ref('')
const loading = ref(true)
const errorText = ref('')
const overlayOpen = ref(false)
const sourcesOpen = ref(false)
const resetOpen = ref(false)

const blessing = computed(() => progress.selectedBlessing)
const needsLongPress = computed(() => isIOS() || isWeChat())
const dateText = computed(() => {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
})

function buildPoster() {
  loading.value = true
  const result = renderPoster({ blessing: blessing.value })
  if (result.ok) {
    posterUrl.value = result.dataUrl
    fileName.value = result.fileName
    errorText.value = ''
  } else {
    posterUrl.value = ''
    errorText.value = result.reason
  }
  loading.value = false
}

onMounted(buildPoster)

function openSave() {
  if (!posterUrl.value) {
    showToast('礼笺还在生成，请稍后再试')
    return
  }
  play('tap')
  progress.markPosterCreated()
  overlayOpen.value = true
  if (!needsLongPress.value) {
    const started = triggerDownload(posterUrl.value, fileName.value)
    if (!started) showToast('浏览器未允许直接下载，请长按图片保存')
  }
}

async function copyLink() {
  const url = window.location.href
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url)
      showToast('体验链接已复制，可分享给朋友')
      return
    }
    throw new Error('clipboard unavailable')
  } catch {
    showToast('当前浏览器不支持自动复制，可手动复制地址栏链接')
  }
}

function confirmReset() {
  progress.reset()
  resetOpen.value = false
  showToast('已清空进度，可重新开始探索')
  void router.replace('/')
}

function backToExplore() {
  void router.push('/explore')
}
</script>

<template>
  <div class="page result">
    <AppHeader title="清源礼笺" fallback="/explore">
      <template #right>
        <button class="hdr-action" type="button" aria-label="查看内容来源" @click="sourcesOpen = true">
          来源
        </button>
      </template>
    </AppHeader>

    <div class="page-body result__body">
      <div class="result__grid">
        <div class="result__side">
          <div class="result__head">
            <p class="eyebrow">礼 成 · 留 笺</p>
            <h2 class="result__title">你的清源礼笺</h2>
            <p class="t-sm">这份礼笺只保存在你的设备上，可保存为图片带走。</p>
          </div>

          <div class="result__actions">
            <button class="btn btn--primary btn--block" type="button" :disabled="loading || !posterUrl" @click="openSave">
              保存礼笺
            </button>
            <button class="btn btn--ghost btn--block btn--sm" type="button" @click="backToExplore">
              返回寻礼图
            </button>
            <div class="result__minor">
              <button class="link" type="button" @click="copyLink">复制体验链接</button>
              <span class="result__sep" aria-hidden="true" />
              <button class="link" type="button" @click="resetOpen = true">重新体验</button>
            </div>
          </div>

          <p class="t-xs result__note">
            礼笺为竖版图片，适合保存与分享；不含姓名、手机号等个人信息。数字开笔礼与礼笺样式均为本项目原创设计。
          </p>
        </div>

      <!-- 礼笺：直接展示最终导出的图片，保证所见即所存 -->
      <div class="poster-frame">
        <div v-if="loading" class="poster-skeleton" aria-live="polite">
          <span class="poster-skeleton__dot" />
          <p class="t-xs">正在生成礼笺…</p>
        </div>

        <img
          v-else-if="posterUrl"
          class="poster-img"
          :src="posterUrl"
          :alt="`清源礼笺，祝语：${blessing}`"
        />

        <div v-else class="poster-fallback">
          <p class="t-xs">海报生成失败：{{ errorText }}</p>
          <p class="poster-fallback__title">一方清塘 · 礼行五夫</p>
          <p class="poster-fallback__blessing">{{ blessing }}</p>
          <div class="poster-fallback__stamps">
            <StampBadge
              v-for="chapter in CHAPTERS"
              :key="chapter.id"
              :chapter="chapter"
              :collected="true"
              :size="40"
              show-name
            />
          </div>
          <p class="t-xs">可截屏保存本页，或点击下方重试。</p>
          <button class="btn btn--ghost btn--sm" type="button" @click="buildPoster">重新生成</button>
        </div>
      </div>

      <div class="result__meta">
        <span>祝语 · {{ blessing }}</span>
        <span>{{ dateText }}</span>
      </div>
      </div>
    </div>

    <!-- 保存引导（Teleport 到 body，避免顶栏遮挡） -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="overlayOpen" class="save" role="dialog" aria-modal="true" @click.self="overlayOpen = false">
        <div class="save__panel">
          <p class="save__hint">
            {{ needsLongPress ? '长按下方图片，选择“保存图片”或“保存到相册”' : '若未自动下载，请长按或右键保存图片' }}
          </p>
          <img class="save__img" :src="posterUrl" :alt="`清源礼笺，祝语：${blessing}`" />
          <p class="t-xs save__tip">若保存失败，可截屏保留本页作为纪念。</p>
          <button class="btn btn--ghost btn--block btn--sm" type="button" @click="overlayOpen = false">
            完成
          </button>
        </div>
      </div>
      </Transition>
    </Teleport>

    <ConfirmDialog
      :open="resetOpen"
      title="重新体验？"
      message="将清空四枚印记、仪式状态与礼笺记录，回到首页重新开始。"
      confirm-text="清空并重来"
      cancel-text="保留礼笺"
      danger
      @confirm="confirmReset"
      @cancel="resetOpen = false"
    />

    <SourcesDialog :open="sourcesOpen" @close="sourcesOpen = false" />
  </div>
</template>

<style scoped>
.result__body {
  padding-top: var(--sp-2);
}

.result__grid {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

/* 手机端：面板内容直接参与纵向排列，保证「标题 → 礼笺 → 操作」的顺序 */
.result__side {
  display: contents;
}

.result__head {
  order: 1;
}

.poster-frame {
  order: 2;
}

.result__meta {
  order: 3;
}

.result__actions {
  order: 4;
}

.result__note {
  order: 5;
}

.hdr-action {
  padding: 6px 10px;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--inkgreen);
  border-radius: var(--r-full);
  border: 1px solid rgba(54, 89, 75, 0.22);
}

.result__head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.result__title {
  font-family: var(--font-title);
  font-size: var(--fs-h1);
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--inkgreen-deep);
}

.poster-frame {
  position: relative;
  border-radius: var(--r-lg);
  overflow: hidden;
  box-shadow: var(--shadow-2);
  background: var(--paper);
  min-height: 220px;
}

.poster-img {
  width: 100%;
  height: auto;
  display: block;
}

.poster-skeleton {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sp-3);
  min-height: 320px;
  color: var(--ink-faint);
}

.poster-skeleton__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--cinnabar);
  animation: skeleton-pulse 1.4s var(--ease-soft) infinite;
}

@keyframes skeleton-pulse {
  0%, 100% { transform: scale(0.7); opacity: 0.4; }
  50% { transform: scale(1.1); opacity: 1; }
}

.poster-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-6) var(--sp-4);
  border: 1px solid rgba(180, 154, 104, 0.35);
  border-radius: var(--r-lg);
  text-align: center;
}

.poster-fallback__title {
  font-family: var(--font-title);
  font-size: 24px;
  letter-spacing: 0.14em;
  color: var(--inkgreen-deep);
}

.poster-fallback__blessing {
  font-family: var(--font-title);
  font-size: 30px;
  letter-spacing: 0.24em;
  color: var(--cinnabar);
}

.poster-fallback__stamps {
  display: flex;
  gap: var(--sp-4);
  flex-wrap: wrap;
  justify-content: center;
}

.result__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--ink-faint);
  padding: 0 2px;
}

.result__actions {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.result__minor {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-2);
}

.link {
  font-size: var(--fs-xs);
  letter-spacing: 0.12em;
  color: var(--ink-soft);
  padding: 6px 8px;
}

.result__sep {
  width: 1px;
  height: 10px;
  background: rgba(61, 64, 59, 0.2);
}

.result__note {
  text-align: center;
  color: var(--ink-faint);
}

/* 保存引导 */
.save {
  position: fixed;
  inset: 0;
  z-index: 88;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--sp-5);
  background: rgba(24, 28, 26, 0.72);
  backdrop-filter: blur(3px);
}

.save__panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  max-width: 320px;
  padding: var(--sp-4);
  border-radius: var(--r-lg);
  background: var(--paper-light);
  max-height: 92dvh;
  overflow-y: auto;
}

.save__hint {
  font-size: 12px;
  letter-spacing: 0.04em;
  line-height: 1.6;
  color: var(--inkgreen-deep);
  text-align: center;
}

.save__img {
  width: 100%;
  height: auto;
  border-radius: var(--r-md);
  -webkit-touch-callout: default;
  user-select: auto;
}

.save__tip {
  text-align: center;
  color: var(--ink-faint);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 240ms var(--ease-soft);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ===========================================================
   桌面：左侧礼笺预览 + 右侧操作面板
   =========================================================== */
@media (min-width: 1200px) {
  .result__body {
    padding-top: 4px;
  }

  .result__grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(300px, 0.66fr);
    grid-template-rows: auto auto;
    align-items: start;
    gap: 14px clamp(32px, 3vw, 56px);
  }

  .result__side {
    display: flex;
    flex-direction: column;
    gap: 20px;
    grid-column: 2;
    grid-row: 1 / 3;
    padding-top: 6px;
  }

  .result__head,
  .result__actions,
  .result__note,
  .poster-frame,
  .result__meta {
    order: 0;
  }

  .result__title {
    font-size: var(--fs-h1-lg);
  }

  .poster-frame {
    grid-column: 1;
    grid-row: 1;
    max-width: 460px;
    box-shadow: var(--shadow-4);
  }

  .result__meta {
    grid-column: 1;
    grid-row: 2;
    max-width: 460px;
  }

  .result__actions {
    max-width: 340px;
    gap: 10px;
  }

  .result__note {
    max-width: 340px;
    text-align: left;
  }

  .result__minor {
    justify-content: flex-start;
  }

  .save__panel {
    max-width: 380px;
    padding: 20px 22px;
  }
}
</style>
