<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import ChapterScene from '@/components/ChapterScene.vue'
import PhotoPlate from '@/components/ui/PhotoPlate.vue'
import type { SceneId } from '@/data/sceneMedia'
import StampBadge from '@/components/StampBadge.vue'
import PondGame from '@/components/chapters/PondGame.vue'
import AcademyGame from '@/components/chapters/AcademyGame.vue'
import CultivationGame from '@/components/chapters/CultivationGame.vue'
import GranaryGame from '@/components/chapters/GranaryGame.vue'
import { getChapterById } from '@/data/chapters'
import { useProgressStore } from '@/stores/progress'
import { useSound } from '@/composables/useSound'

const route = useRoute()
const router = useRouter()
const progress = useProgressStore()
const play = useSound()

type Phase = 'intro' | 'play' | 'done'

const phase = ref<Phase>('intro')
const isNewStamp = ref(false)

const chapterId = computed(() => String(route.params.chapterId ?? ''))
const chapter = computed(() => getChapterById(chapterId.value))
const isCompleted = computed(() => (chapter.value ? progress.isCompleted(chapter.value.id) : false))
const nextChapter = computed(() => progress.nextChapter)

watch(
  chapterId,
  () => {
    phase.value = 'intro'
    isNewStamp.value = false
  },
  { immediate: true }
)

watch(
  chapter,
  (value) => {
    if (!value) {
      void router.replace('/explore')
    }
  },
  { immediate: true }
)

const gameComponent = computed(() => {
  switch (chapter.value?.id) {
    case 'fangtang':
      return PondGame
    case 'shuyuan':
      return AcademyGame
    case 'ziyang':
      return CultivationGame
    case 'shecang':
      return GranaryGame
    default:
      return null
  }
})

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'auto' })
}

function startPlay() {
  phase.value = 'play'
  play('tap')
  scrollTop()
}

function onComplete() {
  const current = chapter.value
  if (!current) return
  const added = progress.completeChapter(current.id)
  isNewStamp.value = added
  phase.value = 'done'
  play(added ? 'success' : 'tap')
  scrollTop()
}

function backToMap() {
  void router.push('/explore')
}

function goNext() {
  if (nextChapter.value) {
    void router.push(nextChapter.value.route)
  } else {
    void router.push('/ceremony')
  }
}
</script>

<template>
  <div v-if="chapter" class="page chapter">
    <AppHeader :title="chapter.locationName" fallback="/explore" />

    <div class="page-body chapter__body">
      <div class="chapter__layout" :class="{ 'is-quiet': phase !== 'intro' }">
        <!-- 左栏：场景与章节身份（桌面常驻，手机仅在导览态出现） -->
        <aside class="chapter__aside">
          <div class="scene-wrap">
            <PhotoPlate :scene="(chapter.id as SceneId)" ratio="360 / 220">
              <ChapterScene :variant="chapter.scene" :label="chapter.locationName" />
            </PhotoPlate>
            <span v-if="isCompleted" class="scene-wrap__done">印记已点亮</span>
          </div>

          <div class="aside-meta">
            <p class="eyebrow">{{ chapter.chapterNo }} · {{ chapter.theme }}</p>
            <p class="aside-meta__title">{{ chapter.locationName }}</p>
            <div class="aside-meta__row">
              <StampBadge :chapter="chapter" :collected="isCompleted" :size="32" :show-name="false" />
              <span class="aside-meta__state" :class="{ 'is-on': isCompleted }">
                {{ isCompleted ? '印记已点亮' : '待探索' }}
              </span>
            </div>
          </div>
        </aside>

        <div class="chapter__main">
          <!-- 章节导览 -->
          <div v-if="phase === 'intro'" class="stack gap-4">
            <div class="head">
              <p class="eyebrow">{{ chapter.chapterNo }} · {{ chapter.theme }}</p>
              <h2 class="head__title">{{ chapter.title }}</h2>
            </div>

            <p class="t-body chapter__intro">{{ chapter.intro }}</p>

            <div class="guide card card--flat">
              <div class="guide__head">
                <span class="tag tag--gold">本次探索</span>
                <span class="t-xs">约 1 分钟</span>
              </div>
              <p class="t-sm guide__text">{{ chapter.guide }}</p>
            </div>

            <div class="chapter__actions">
              <button class="btn btn--primary btn--block" type="button" @click="startPlay">
                {{ isCompleted ? '再次体验本章' : '开始互动' }}
              </button>
              <p v-if="isCompleted" class="t-xs chapter__tip">本章印记已收集，重复体验不会再增加印记。</p>
            </div>

            <button class="btn btn--text btn--sm chapter__back" type="button" @click="backToMap">
              返回寻礼图
            </button>
          </div>

          <!-- 互动 -->
          <div v-else-if="phase === 'play'" class="stack gap-3">
            <div class="play-head">
              <p class="eyebrow">{{ chapter.chapterNo }}</p>
              <h2 class="play-head__title">{{ chapter.title }}</h2>
            </div>

            <component :is="gameComponent" v-if="gameComponent" :key="chapterId" @complete="onComplete" />

            <button class="btn btn--text btn--sm chapter__back" type="button" @click="backToMap">
              稍后再来 · 返回寻礼图
            </button>
          </div>

          <!-- 完成 -->
          <div v-else class="stack gap-4 chapter__done">
            <div class="done-head">
              <StampBadge :chapter="chapter" :collected="true" :size="96" :pop="isNewStamp" />
              <p class="done-head__cap">{{ isNewStamp ? '印记已点亮' : '印记已在册' }}</p>
              <h2 class="done-head__title">{{ chapter.stampName }}</h2>
              <p class="t-xs done-head__sub">{{ chapter.chapterNo }} · {{ chapter.locationName }}</p>
            </div>

            <div class="card culture-card-block">
              <p class="eyebrow">文 化 解 读</p>
              <p class="t-body culture-card-block__text">{{ chapter.cultureCard }}</p>
              <p v-if="chapter.pendingVerify" class="t-xs culture-card-block__flag">
                本章部分史实仍在核验中，详见“内容来源”说明。
              </p>
            </div>

            <div class="chapter__actions">
              <button v-if="nextChapter" class="btn btn--primary btn--block btn--sm" type="button" @click="goNext">
                继续下一处 · {{ nextChapter.locationName }}
              </button>
              <button v-else class="btn btn--primary btn--block btn--sm" type="button" @click="goNext">
                四印已集 · 赴数字开笔礼
              </button>
              <button class="btn btn--ghost btn--block btn--sm" type="button" @click="backToMap">
                返回寻礼图
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.chapter__body {
  padding-top: var(--sp-2);
}

.chapter__layout {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

.chapter__aside {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

/* 手机端：互动与完成态收起场景，聚焦当前任务 */
.chapter__layout.is-quiet .chapter__aside {
  display: none;
}

.chapter__main {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  min-width: 0;
}

.aside-meta {
  display: none;
}

.scene-wrap {
  position: relative;
}

.scene-wrap__done {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 10px;
  border-radius: var(--r-full);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: #faf7ef;
  background: rgba(183, 92, 67, 0.9);
  backdrop-filter: blur(4px);
}

.head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.head__title {
  font-family: var(--font-title);
  font-size: var(--fs-display);
  font-weight: 600;
  letter-spacing: 0.14em;
  line-height: 1.3;
  color: var(--inkgreen-deep);
}

.chapter__intro {
  font-size: 14px;
  line-height: 1.9;
  color: var(--ink);
}

.guide {
  padding: var(--sp-3) var(--sp-4);
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid var(--border-soft);
  border-left: 3px solid var(--inkgreen);
  border-radius: 18px;
  box-shadow: var(--shadow-soft);
}

.guide__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-3);
  margin-bottom: 8px;
}

.guide__text {
  color: var(--ink-soft);
}

.chapter__actions {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  margin-top: var(--sp-2);
}

.chapter__tip {
  text-align: center;
  color: var(--cinnabar);
}

.chapter__back {
  align-self: center;
}

.play-head {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: var(--sp-1);
}

.play-head__title {
  font-family: var(--font-title);
  font-size: var(--fs-h2);
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--inkgreen-deep);
}

.chapter__done {
  align-items: stretch;
}

.done-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: var(--sp-5) 0 var(--sp-2);
}

.done-head__cap {
  margin-top: var(--sp-2);
  font-size: var(--fs-xs);
  letter-spacing: 0.24em;
  color: var(--cinnabar);
}

.done-head__title {
  font-family: var(--font-title);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--inkgreen-deep);
}

.done-head__sub {
  color: var(--ink-faint);
}

.culture-card-block {
  padding: var(--sp-4);
  border-left: 2px solid var(--gold);
  border-radius: 0 var(--r-md) var(--r-md) 0;
  background: rgba(255, 255, 255, 0.9);
}

.culture-card-block__text {
  margin-top: var(--sp-2);
  font-size: 14px;
  line-height: 1.9;
}

.culture-card-block__flag {
  margin-top: var(--sp-3);
  padding-top: var(--sp-2);
  border-top: 1px dashed rgba(61, 64, 59, 0.14);
  color: var(--gold);
}

/* ===========================================================
   桌面：左侧场景常驻 + 右侧阅读与互动列
   =========================================================== */
@media (min-width: 1200px) {
  .chapter__body {
    padding-top: 4px;
  }

  .chapter__layout {
    display: grid;
    grid-template-columns: minmax(300px, 0.82fr) minmax(0, 1.18fr);
    gap: clamp(32px, 3vw, 56px);
    align-items: start;
  }

  .chapter__aside,
  .chapter__layout.is-quiet .chapter__aside {
    display: flex;
    position: sticky;
    top: calc(var(--topbar-h) + 8px);
    gap: 14px;
  }

  .aside-meta {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .aside-meta__title {
    font-family: var(--font-title);
    font-size: 26px;
    font-weight: 600;
    letter-spacing: 0.16em;
    color: var(--inkgreen-deep);
  }

  .aside-meta__row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 6px;
    padding-top: 10px;
    border-top: 1px solid rgba(61, 64, 59, 0.1);
  }

  .aside-meta__state {
    font-size: 11px;
    letter-spacing: 0.08em;
    color: var(--ink-4);
  }

  .aside-meta__state.is-on {
    color: var(--cinnabar);
  }

  .chapter__main {
    max-width: 680px;
    gap: var(--sp-5);
  }

  /* 身份信息已由顶栏与左栏承担，正文不再重复标题 */
  .head,
  .play-head {
    display: none;
  }

  .chapter__intro {
    font-size: 15.5px;
    line-height: 2.05;
    letter-spacing: 0.01em;
  }

  .guide {
    padding: 16px 20px;
  }

  .chapter__actions {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 8px;
  }

  .chapter__actions .btn--primary,
  .chapter__actions .btn--ghost {
    width: auto;
    min-width: 200px;
    padding-inline: 28px;
  }

  .chapter__actions .chapter__tip {
    flex-basis: 100%;
    text-align: left;
  }

  /* 返回寻礼图已由品牌栏与顶栏承担，桌面不再重复出现 */
  .chapter__back {
    display: none;
  }

  .done-head {
    align-items: flex-start;
    padding: 4px 0 0;
    gap: 6px;
  }

  .done-head__title {
    font-size: 30px;
  }

  .culture-card-block {
    padding: 22px 24px;
  }

  .culture-card-block__text {
    font-size: 15px;
    line-height: 2;
  }
}
</style>
