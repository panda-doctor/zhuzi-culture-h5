<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import StampBadge from '@/components/StampBadge.vue'
import { BLESSINGS, CHAPTERS } from '@/data/chapters'
import { useProgressStore } from '@/stores/progress'
import { useSound } from '@/composables/useSound'

const router = useRouter()
const progress = useProgressStore()
const play = useSound()

type Phase = 'gather' | 'seal' | 'blessing'

const phase = ref<Phase>('gather')
const gathering = ref(false)
const sealed = ref(false)
const blessing = ref<string>(
  BLESSINGS.includes(progress.selectedBlessing as (typeof BLESSINGS)[number])
    ? progress.selectedBlessing
    : BLESSINGS[0]
)

let timer: number | undefined

const timers: number[] = []

function later(fn: () => void, delay: number) {
  const id = window.setTimeout(fn, delay)
  timers.push(id)
  timer = id
  return id
}

onBeforeUnmount(() => {
  timers.forEach((id) => window.clearTimeout(id))
  if (timer) window.clearTimeout(timer)
})

const positions = [
  { left: '20%', top: '26%' },
  { left: '80%', top: '26%' },
  { left: '20%', top: '74%' },
  { left: '80%', top: '74%' }
]

const ceremonyReady = computed(() => progress.allCompleted)

function startGather() {
  if (gathering.value) return
  gathering.value = true
  play('success')
  later(() => {
    phase.value = 'seal'
    gathering.value = false
  }, 820)
}

function stampSeal() {
  if (sealed.value) return
  sealed.value = true
  play('seal')
  later(() => {
    phase.value = 'blessing'
  }, 1100)
}

function chooseBlessing(value: string) {
  blessing.value = value
  play('tap')
}

function finish() {
  if (!ceremonyReady.value) return
  progress.setBlessing(blessing.value)
  progress.completeCeremony()
  play('success')
  void router.push('/result')
}
</script>

<template>
  <div class="page ceremony">
    <AppHeader title="数字开笔礼" fallback="/explore" />

    <div class="page-body ceremony__body">
      <!-- 步骤指示 -->
      <div class="steps">
        <span class="steps__item" :class="{ 'is-active': phase === 'gather' }">聚印</span>
        <span class="steps__line" aria-hidden="true" />
        <span class="steps__item" :class="{ 'is-active': phase === 'seal' }">落印</span>
        <span class="steps__line" aria-hidden="true" />
        <span class="steps__item" :class="{ 'is-active': phase === 'blessing' }">择语</span>
      </div>

      <div class="cere">
        <!-- 第一步：四印汇聚 -->
        <template v-if="phase === 'gather'">
          <div class="cere__panel">
            <div class="ceremony__intro cere__intro">
              <p class="eyebrow">四 印 相 聚</p>
              <h2 class="ceremony__title">一段旅程，四份心意</h2>
              <p class="t-sm">
                你已走完五夫的四处场景。让四枚印记在此相聚，完成一场属于你的数字开笔礼。
              </p>
            </div>

            <div class="cere__actions">
              <button class="btn btn--primary btn--block" type="button" :disabled="gathering" @click="startGather">
                {{ gathering ? '印记汇聚中…' : '汇聚四印' }}
              </button>
            </div>
            <p class="t-xs cere__note ceremony__note">
              数字开笔礼为本项目原创的互动仪式设计，不对应某一具体历史开笔礼流程。
            </p>
          </div>

          <div class="cere__stage stage" :class="{ 'is-gathering': gathering }">
            <span class="stage__orbit" aria-hidden="true" />
            <div
              v-for="(chapter, index) in CHAPTERS"
              :key="chapter.id"
              class="stage__slot"
              :style="positions[index]"
            >
              <StampBadge :chapter="chapter" :collected="true" :size="62" show-name />
            </div>
          </div>
        </template>

        <!-- 第二步：落印成礼 -->
        <template v-else-if="phase === 'seal'">
          <div class="cere__panel">
            <div class="ceremony__intro cere__intro">
              <p class="eyebrow">落 印 成 礼</p>
              <h2 class="ceremony__title">请落下一方朱印</h2>
              <p class="t-sm">
                四枚印记已合为一印。轻点下方朱印，为这次探索留下一个郑重的记号。
              </p>
            </div>

            <div class="cere__actions">
              <button class="btn btn--primary btn--block" type="button" :disabled="sealed" @click="stampSeal">
                {{ sealed ? '礼成' : '落印成礼' }}
              </button>
            </div>
            <p class="t-xs cere__note ceremony__note">印章图形为本项目原创设计。</p>
          </div>

          <div class="cere__stage seal-stage">
            <span class="seal-stage__glow" aria-hidden="true" />
            <button
              class="seal"
              :class="{ 'is-stamped': sealed }"
              type="button"
              aria-label="落印成礼"
              :disabled="sealed"
              @click="stampSeal"
            >
              <span class="seal__char">礼</span>
              <span class="seal__ring" aria-hidden="true" />
            </button>
            <span v-if="sealed" class="seal-stage__splash" aria-hidden="true" />
          </div>
        </template>

        <!-- 第三步：择语 -->
        <template v-else>
          <div class="cere__panel">
            <div class="ceremony__intro cere__intro">
              <p class="eyebrow">择 一 句 心 愿</p>
              <h2 class="ceremony__title">写进你的清源礼笺</h2>
              <p class="t-sm">
                选择一句祝语，它将被写入你的专属礼笺。以下均为本项目的现代设计祝语，不标注为朱熹原句。
              </p>
            </div>

            <div class="cere__choices blessings">
              <button
                v-for="item in BLESSINGS"
                :key="item"
                class="blessing"
                :class="{ 'is-picked': blessing === item }"
                type="button"
                @click="chooseBlessing(item)"
              >
                <span class="blessing__text">{{ item }}</span>
                <span class="blessing__mark" aria-hidden="true" />
              </button>
            </div>

            <div class="cere__actions">
              <button class="btn btn--primary btn--block" type="button" @click="finish">
                生成清源礼笺
              </button>
            </div>
            <p class="t-xs cere__note ceremony__note">礼笺仅包含体验进度与你选择的祝语，不采集个人信息。</p>
          </div>

          <div class="cere__stage preview-stage">
            <div class="preview-plate">
              <p class="preview-plate__cap">清 源 礼 笺</p>
              <p class="preview-plate__word">{{ blessing }}</p>
              <span class="preview-plate__rule" aria-hidden="true" />
              <div class="preview-plate__stamps">
                <StampBadge
                  v-for="chapter in CHAPTERS"
                  :key="chapter.id"
                  :chapter="chapter"
                  :collected="true"
                  :size="30"
                  show-name
                />
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ceremony__body {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  padding-top: var(--sp-2);
}

.cere {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

/* 手机端：面板内容直接参与外层纵向排列，保证「说明 → 舞台 → 操作」的阅读顺序 */
.cere__panel {
  display: contents;
}

.cere__intro {
  order: 1;
}

.cere__stage {
  order: 2;
  width: 100%;
}

.cere__choices {
  order: 3;
}

.cere__actions {
  order: 4;
}

.cere__note {
  order: 5;
}

.cere__note {
  text-align: center;
}

/* 择语阶段的礼笺预览 */
.preview-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 0;
}

.preview-plate {
  width: 100%;
  max-width: 420px;
  padding: 26px 22px 20px;
  border-radius: var(--r-lg);
  text-align: center;
  background: linear-gradient(170deg, var(--paper-raise), var(--paper-base));
  border: 1px solid rgba(180, 154, 104, 0.35);
  box-shadow: var(--shadow-raise);
}

.preview-plate__cap {
  font-size: 10px;
  letter-spacing: 0.3em;
  color: var(--gold);
}

.preview-plate__word {
  margin-top: 12px;
  font-family: var(--font-title);
  font-size: 34px;
  font-weight: 600;
  letter-spacing: 0.24em;
  color: var(--inkgreen-deep);
}

.preview-plate__rule {
  display: block;
  width: 48px;
  height: 1px;
  margin: 14px auto;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
}

.preview-plate__stamps {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.steps {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: 0 2px;
}

.steps__item {
  font-size: 11px;
  letter-spacing: 0.16em;
  color: var(--ink-faint);
  padding: 4px 10px;
  border-radius: var(--r-full);
  transition: color var(--dur) var(--ease-soft), background-color var(--dur) var(--ease-soft);
}

.steps__item.is-active {
  color: var(--paper-light);
  background: var(--inkgreen);
}

.steps__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(61, 64, 59, 0.16), rgba(61, 64, 59, 0.16));
}

.ceremony__intro {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ceremony__title {
  font-family: var(--font-title);
  font-size: 26px;
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1.45;
  color: var(--inkgreen-deep);
}

/* 汇聚舞台 */
.stage {
  position: relative;
  height: 250px;
  margin: var(--sp-2) 0;
  border-radius: var(--r-lg);
  background: radial-gradient(circle at 50% 50%, rgba(168, 196, 177, 0.22), rgba(244, 240, 229, 0) 70%);
}

.stage__orbit {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 210px;
  height: 210px;
  margin: -105px 0 0 -105px;
  border-radius: 50%;
  border: 1px dashed rgba(180, 154, 104, 0.45);
  animation: orbit-spin 26s linear infinite;
}

.stage__slot {
  position: absolute;
  transform: translate(-50%, -50%);
  transition: left 760ms var(--ease-out), top 760ms var(--ease-out), transform 760ms var(--ease-out),
    opacity 700ms var(--ease-soft);
}

.stage.is-gathering .stage__slot {
  left: 50% !important;
  top: 50% !important;
  transform: translate(-50%, -50%) scale(0.42);
  opacity: 0;
}

@keyframes orbit-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 落印 */
.seal-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 260px;
  margin: var(--sp-2) 0;
}

.seal-stage__glow {
  position: absolute;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(183, 92, 67, 0.16), rgba(183, 92, 67, 0) 68%);
  animation: seal-breathe 4.6s var(--ease-soft) infinite;
}

@keyframes seal-breathe {
  0%, 100% { transform: scale(0.92); opacity: 0.7; }
  50% { transform: scale(1.06); opacity: 1; }
}

.seal {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 168px;
  height: 168px;
  border-radius: 50%;
  border: 3px solid rgba(183, 92, 67, 0.85);
  background: rgba(183, 92, 67, 0.06);
  box-shadow: inset 0 0 0 10px rgba(183, 92, 67, 0.06), 0 10px 30px rgba(183, 92, 67, 0.16);
  transition: transform 220ms var(--ease-out), opacity var(--dur) var(--ease-soft);
}

.seal:active {
  transform: scale(0.96);
}

.seal__char {
  font-family: var(--font-title);
  font-size: 68px;
  font-weight: 600;
  color: var(--cinnabar);
  transform: translateY(2px);
}

.seal__ring {
  position: absolute;
  inset: 12px;
  border-radius: 50%;
  border: 1px dashed rgba(183, 92, 67, 0.4);
}

@keyframes seal-drop {
  0% { transform: scale(1.9) rotate(-14deg); opacity: 0; }
  55% { transform: scale(0.94) rotate(-2deg); opacity: 1; }
  75% { transform: scale(1.04) rotate(0deg); }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}

.seal.is-stamped {
  animation: seal-drop 760ms var(--ease-out) both;
  border-color: var(--cinnabar);
  background: rgba(183, 92, 67, 0.1);
}

.seal-stage__splash {
  position: absolute;
  width: 168px;
  height: 168px;
  border-radius: 50%;
  border: 2px solid rgba(183, 92, 67, 0.5);
  animation: splash 900ms var(--ease-out) forwards;
}

@keyframes splash {
  0% { transform: scale(0.9); opacity: 0.9; }
  100% { transform: scale(2.1); opacity: 0; }
}

/* 择语 */
.blessings {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-2);
}

.blessing {
  position: relative;
  flex: 1 1 calc(50% - var(--sp-2));
  min-width: 130px;
  min-height: 62px;
  padding: var(--sp-3) var(--sp-4);
  border-radius: var(--r-md);
  border: 1px solid var(--mist-line);
  background: rgba(250, 247, 239, 0.8);
  transition: border-color var(--dur) var(--ease-soft), background-color var(--dur) var(--ease-soft),
    transform var(--dur-fast) var(--ease-out);
}

.blessing:active {
  transform: scale(0.98);
}

.blessing__text {
  font-family: var(--font-title);
  font-size: 19px;
  letter-spacing: 0.18em;
  color: var(--inkgreen-deep);
}

.blessing__mark {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid rgba(61, 64, 59, 0.22);
  transition: background-color var(--dur) var(--ease-soft), border-color var(--dur) var(--ease-soft);
}

.blessing.is-picked {
  border-color: rgba(183, 92, 67, 0.55);
  background: rgba(183, 92, 67, 0.07);
}

.blessing.is-picked .blessing__mark {
  background: var(--cinnabar);
  border-color: var(--cinnabar);
}

.ceremony__note {
  text-align: center;
  color: var(--ink-faint);
}

/* ===========================================================
   桌面：左侧仪式舞台 + 右侧说明与操作
   =========================================================== */
@media (min-width: 1200px) {
  .ceremony__body {
    gap: 18px;
    padding-top: 4px;
  }

  .cere {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(320px, 0.78fr);
    grid-template-rows: minmax(0, 1fr);
    align-items: center;
    gap: 0 clamp(32px, 3vw, 56px);
    min-height: calc(100vh - var(--topbar-h) - 190px);
    min-height: calc(100dvh - var(--topbar-h) - 190px);
  }

  /* 桌面：舞台与说明并置，阅读列整体垂直居中 */
  .cere__panel {
    display: flex;
    flex-direction: column;
    gap: 18px;
    grid-column: 2;
    grid-row: 1;
    justify-content: center;
  }

  .cere__stage {
    grid-column: 1;
    grid-row: 1;
    order: 0;
    align-self: center;
  }

  .cere__intro,
  .cere__choices,
  .cere__actions,
  .cere__note {
    order: 0;
  }

  .cere__note {
    text-align: left;
  }

  .ceremony__title {
    font-size: 32px;
    letter-spacing: 0.14em;
  }

  /* 舞台放大 */
  .stage {
    height: 460px;
    margin: 0;
  }

  .stage__orbit {
    width: 340px;
    height: 340px;
    margin: -170px 0 0 -170px;
  }

  .seal-stage {
    height: 460px;
    margin: 0;
  }

  .seal {
    width: 224px;
    height: 224px;
  }

  .seal__char {
    font-size: 90px;
  }

  .seal-stage__glow,
  .seal-stage__splash {
    width: 300px;
    height: 300px;
  }

  .preview-stage {
    min-height: 460px;
    padding: 0;
  }

  .preview-plate {
    max-width: 460px;
    padding: 42px 34px 30px;
  }

  .preview-plate__word {
    font-size: 46px;
    margin-top: 16px;
  }

  .cere__actions .btn {
    width: auto;
    min-width: 232px;
    padding-inline: 34px;
  }

  .blessings {
    gap: 10px;
  }

  .blessing {
    min-height: 58px;
    flex: 0 1 calc(50% - 5px);
  }
}
</style>
