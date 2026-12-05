<script setup lang="ts">
import { computed, ref } from 'vue'
import { ACADEMY_HINT_REPEAT, ACADEMY_HINT_WRONG, ACADEMY_STEPS, type SortStep } from '@/data/questions'
import { useSound } from '@/composables/useSound'

const emit = defineEmits<{ (e: 'complete'): void }>()
const play = useSound()

const SLOT_LABELS = ['第一步', '第二步', '第三步']

function shuffle<T>(list: T[]): T[] {
  const arr = [...list]
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

function makeTray(): SortStep[] {
  let tray = shuffle(ACADEMY_STEPS)
  let guard = 0
  while (tray.every((step, index) => step.id === ACADEMY_STEPS[index].id) && guard < 12) {
    tray = shuffle(ACADEMY_STEPS)
    guard += 1
  }
  return tray
}

const tray = ref<SortStep[]>(makeTray())
const slots = ref<Array<SortStep | null>>([null, null, null])
const status = ref<'idle' | 'wrong' | 'correct'>('idle')
const wrongCount = ref(0)

const allPlaced = computed(() => slots.value.every((slot) => slot !== null))

const hint = computed(() => {
  if (status.value !== 'wrong') return ''
  const verifyIndex = slots.value.findIndex((slot) => slot?.id === 'verify')
  if (verifyIndex >= 0 && verifyIndex < slots.value.length - 1) return ACADEMY_HINT_REPEAT
  return ACADEMY_HINT_WRONG
})

function check() {
  if (!allPlaced.value) return
  const correct = slots.value.every((slot, index) => slot?.id === ACADEMY_STEPS[index].id)
  status.value = correct ? 'correct' : 'wrong'
  if (correct) {
    play('success')
  } else {
    wrongCount.value += 1
    play('tap')
  }
}

function placeCard(step: SortStep) {
  const index = slots.value.findIndex((slot) => slot === null)
  if (index === -1) return
  slots.value[index] = step
  tray.value = tray.value.filter((item) => item.id !== step.id)
  play('tap')
  check()
}

function takeBack(index: number) {
  const card = slots.value[index]
  if (!card) return
  slots.value[index] = null
  tray.value = [...tray.value, card]
  status.value = 'idle'
  play('tap')
}

function resetAll() {
  tray.value = makeTray()
  slots.value = [null, null, null]
  status.value = 'idle'
  play('tap')
}
</script>

<template>
  <div class="academy-game">
    <div class="guide card card--flat">
      <p class="t-xs guide__cap">点击卡片放入下一格 · 点击已放入的卡片可取回</p>
      <p class="t-sm">三张卡片，一条路径：从“看见”走到“确认”。排好之后系统会自动为你核对。</p>
    </div>

    <!-- 排序槽位 -->
    <ol class="slots">
      <li v-for="(slot, index) in slots" :key="index" class="slot">
        <span class="slot__step">{{ SLOT_LABELS[index] }}</span>

        <button
          v-if="slot"
          class="sort-card"
          :class="{ 'is-correct': status === 'correct' }"
          type="button"
          @click="takeBack(index)"
        >
          <span class="sort-card__char">{{ slot.char }}</span>
          <span class="sort-card__body">
            <span class="sort-card__title">{{ slot.title }}</span>
            <span class="sort-card__desc">{{ slot.desc }}</span>
          </span>
          <span class="sort-card__action">取回</span>
        </button>

        <p v-else class="slot__empty">轻点下方卡片放入此处</p>
      </li>
    </ol>

    <p v-if="status === 'wrong'" class="hint hint--warn" role="alert">{{ hint }}</p>

    <!-- 待选卡片 -->
    <div v-if="tray.length > 0" class="tray">
      <p class="t-xs tray__cap">待排卡片（{{ tray.length }}）</p>
      <button
        v-for="step in tray"
        :key="step.id"
        class="sort-card sort-card--tray"
        type="button"
        @click="placeCard(step)"
      >
        <span class="sort-card__char">{{ step.char }}</span>
        <span class="sort-card__body">
          <span class="sort-card__title">{{ step.title }}</span>
          <span class="sort-card__desc">{{ step.desc }}</span>
        </span>
        <span class="sort-card__action">放入</span>
      </button>
    </div>

    <!-- 结果 -->
    <div v-if="status === 'correct'" class="result card rise-in">
      <p class="eyebrow">格 物 一 程</p>
      <h3 class="result__title">观察 → 提问 → 求证</h3>
      <p class="t-sm result__text">
        先看清现象，再把困惑变成一个具体的问题，最后用资料与验证去确认。三步并不神秘，难的是愿意为一件小事走完这一程。这张排序卡是本项目的教学化设计，并非朱熹原典规定的固定步骤。
      </p>
      <button class="btn btn--primary btn--block btn--sm" type="button" @click="emit('complete')">
        点亮问学印记
      </button>
    </div>

    <div v-if="status !== 'correct'" class="redo">
      <button class="btn btn--text btn--sm" type="button" @click="resetAll">打乱重排</button>
    </div>
  </div>
</template>

<style scoped>
.academy-game {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

.guide {
  padding: var(--sp-3) var(--sp-4);
}

.guide__cap {
  color: var(--gold);
  letter-spacing: 0.12em;
  margin-bottom: 6px;
}

.slots {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  counter-reset: none;
}

.slot {
  display: grid;
  grid-template-columns: 52px 1fr;
  align-items: stretch;
  gap: var(--sp-3);
}

.slot__step {
  align-self: center;
  font-size: var(--fs-xs);
  letter-spacing: 0.12em;
  color: var(--gold);
  text-align: right;
}

.slot__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 68px;
  padding: 0 var(--sp-3);
  border-radius: var(--r-md);
  border: 1px dashed rgba(61, 64, 59, 0.22);
  background: rgba(231, 229, 220, 0.35);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--ink-faint);
  text-align: center;
}

.sort-card {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  padding: var(--sp-3);
  text-align: left;
  border-radius: var(--r-md);
  border: 1px solid var(--mist-line);
  background: var(--paper-light);
  box-shadow: var(--shadow-1);
  transition: transform var(--dur-fast) var(--ease-out), border-color var(--dur) var(--ease-soft);
}

.sort-card:active {
  transform: scale(0.985);
}

.sort-card--tray {
  border-color: rgba(54, 89, 75, 0.22);
}

.sort-card.is-correct {
  border-color: rgba(54, 89, 75, 0.5);
  background: rgba(168, 196, 177, 0.2);
}

.sort-card__char {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(183, 92, 67, 0.4);
  font-family: var(--font-title);
  font-size: 19px;
  color: var(--cinnabar);
  background: rgba(183, 92, 67, 0.06);
}

.sort-card__body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.sort-card__title {
  font-family: var(--font-title);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--inkgreen-deep);
}

.sort-card__desc {
  font-size: 12px;
  line-height: 1.6;
  color: var(--ink-soft);
}

.sort-card__action {
  flex-shrink: 0;
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--ink-faint);
}

.hint {
  padding: 10px 14px;
  border-radius: var(--r-md);
  font-size: var(--fs-sm);
  line-height: 1.7;
}

.hint--warn {
  color: #8a5a34;
  background: rgba(180, 154, 104, 0.16);
  border-left: 2px solid var(--gold);
}

.tray {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding-top: var(--sp-2);
  border-top: 1px dashed rgba(61, 64, 59, 0.16);
}

.tray__cap {
  color: var(--ink-faint);
  letter-spacing: 0.1em;
}

.result {
  padding: var(--sp-4);
  background: rgba(250, 247, 239, 0.9);
}

.result__title {
  margin-top: var(--sp-2);
  font-family: var(--font-title);
  font-size: var(--fs-h3);
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--inkgreen-deep);
}

.result__text {
  margin: var(--sp-2) 0 var(--sp-4);
}

.redo {
  display: flex;
  justify-content: center;
}
/* 桌面：收窄阅读宽度，卡片更从容 */
@media (min-width: 1024px) {
  .academy-game {
    max-width: 560px;
  }

  .slot {
    min-height: 62px;
  }

  .sort-card {
    min-height: 56px;
  }
}

@media (hover: hover) and (pointer: fine) {
  .sort-card:hover {
    transform: translateX(2px);
    border-color: rgba(54, 89, 75, 0.35);
    box-shadow: 0 8px 18px -14px rgba(30, 42, 36, 0.4);
  }

  .slot:hover {
    border-color: rgba(180, 154, 104, 0.6);
  }
}
</style>
