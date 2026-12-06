<script setup lang="ts">
import { computed, ref } from 'vue'
import RippleEffect from '@/components/RippleEffect.vue'
import { POND_LINES, POND_QUESTION } from '@/data/questions'
import { useSound } from '@/composables/useSound'

const emit = defineEmits<{ (e: 'complete'): void }>()
const play = useSound()

interface Ripple {
  id: number
  x: number
  y: number
}

const photoReady = ref(false)
const photoFailed = ref(false)

const revealed = ref(0)
const ripples = ref<Ripple[]>([])
const selected = ref<string | null>(null)
const attempts = ref(0)
let seq = 0

const shownLines = computed(() => POND_LINES.slice(0, revealed.value))
const allRevealed = computed(() => revealed.value >= POND_LINES.length)
const selectedOption = computed(
  () => POND_QUESTION.options.find((option) => option.id === selected.value) ?? null
)
const showGiveUp = computed(
  () => selected.value !== null && !selectedOption.value?.best && attempts.value >= 2
)

function revealNext() {
  if (revealed.value < POND_LINES.length) {
    revealed.value += 1
  }
  play('tap')
}

function onPondTap(event: MouseEvent) {
  const target = event.currentTarget as HTMLElement | null
  if (!target) return
  const rect = target.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * 100
  const y = ((event.clientY - rect.top) / rect.height) * 100
  ripples.value.push({ id: (seq += 1), x, y })
  revealNext()
}

function clearRipple(id: number) {
  ripples.value = ripples.value.filter((ripple) => ripple.id !== id)
}

function choose(id: string) {
  selected.value = id
  attempts.value += 1
  play('tap')
}

function retry() {
  selected.value = null
}
</script>

<template>
  <div class="pond-game">
    <!-- 可点击水面 -->
    <div
      class="pond"
      role="button"
      tabindex="0"
      aria-label="点击方塘水面，逐句映出诗句"
      @click="onPondTap"
      @keydown.enter.prevent="revealNext"
    >
      <svg class="pond__art" viewBox="0 0 360 240" aria-hidden="true">
        <rect width="360" height="240" fill="#EDF2EA" />
        <path d="M0 96c44-26 82-2 122-16 42-14 74 12 116 6 44-6 84 10 122-4v44H0z" fill="#A8C4B1" fill-opacity=".26" />
        <ellipse cx="180" cy="168" rx="176" ry="66" fill="#DCE7DE" fill-opacity=".9" />
        <ellipse cx="180" cy="168" rx="176" ry="66" fill="none" stroke="#B49A68" stroke-opacity=".3" />
        <g fill="none" stroke="#FFFFFF" stroke-opacity=".65" stroke-linecap="round">
          <path d="M28 148c40-8 78-8 118 0" />
          <path d="M54 176c34-7 66-7 100 0" />
          <path d="M212 150c30-6 60-6 92 0" />
          <path d="M186 192c26-5 54-5 82 0" />
          <path d="M96 208c30-5 58-5 86 0" />
        </g>
        <g fill="#36594B" fill-opacity=".22">
          <path d="M52 170c0-10 10-16 20-16s20 6 20 16c0 5-6 6-20 6s-20-1-20-6z" />
          <path d="M254 196c0-8 8-13 17-13s17 5 17 13c0 4-6 5-17 5s-17-1-17-5z" />
        </g>
        <path d="M120 214c12 5 26 5 38 0" fill="none" stroke="#36594B" stroke-opacity=".28" />
      </svg>

      <img
        v-if="!photoFailed"
        class="pond__photo"
        :class="{ 'is-ready': photoReady }"
        src="/images/fangtang-pond.jpg"
        alt=""
        aria-hidden="true"
        @load="photoReady = true"
        @error="photoFailed = true"
      />

      <RippleEffect
        v-for="ripple in ripples"
        :key="ripple.id"
        :x="ripple.x"
        :y="ripple.y"
        @done="clearRipple(ripple.id)"
      />

      <p v-if="revealed === 0" class="pond__hint">
        <span class="pond__pulse" aria-hidden="true" />
        轻点水面
      </p>
    </div>

    <div class="reveal-meter" :class="{ 'is-full': allRevealed }">
      <span class="reveal-meter__dots" aria-hidden="true">
        <i v-for="n in POND_LINES.length" :key="n" :class="{ 'is-on': n <= revealed }" />
      </span>
      <span class="t-xs">已映出 {{ revealed }} / {{ POND_LINES.length }} 句</span>
    </div>

    <!-- 诗句 -->
    <div class="poem-card card card--bamboo">
      <p class="t-xs poem-card__cap">观书有感二首 · 其一（节选）</p>
      <TransitionGroup name="line" tag="div" class="poem-card__lines">
        <div v-for="line in shownLines" :key="line.id" class="poem-line">
          <p class="t-poem poem-line__text">{{ line.text }}</p>
          <p class="t-xs poem-line__gloss">{{ line.gloss }}</p>
        </div>
      </TransitionGroup>
      <p v-if="!allRevealed" class="t-xs poem-card__wait">继续轻点水面，看看下一句</p>
    </div>

    <!-- 情境问题 -->
    <div v-if="allRevealed" class="question card rise-in">
      <p class="eyebrow">求 知 之 问</p>
      <h3 class="question__title">{{ POND_QUESTION.question }}</h3>

      <div class="options">
        <button
          v-for="option in POND_QUESTION.options"
          :key="option.id"
          class="option"
          :class="{ 'is-picked': selected === option.id }"
          type="button"
          @click="choose(option.id)"
        >
          <span class="option__mark" aria-hidden="true" />
          <span class="option__label">{{ option.label }}</span>
        </button>
      </div>

      <div v-if="selectedOption" class="feedback" :class="{ 'is-best': selectedOption.best }">
        <p class="t-sm">{{ selectedOption.feedback }}</p>
        <button
          v-if="selectedOption.best"
          class="btn btn--primary btn--block btn--sm feedback__action"
          type="button"
          @click="emit('complete')"
        >
          点亮源头印记
        </button>
        <div v-else class="feedback__row">
          <button class="btn btn--ghost btn--sm" type="button" @click="retry">再想一想</button>
          <button v-if="showGiveUp" class="btn btn--text btn--sm" type="button" @click="emit('complete')">
            先记下这份理解，继续
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pond-game {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

.pond {
  position: relative;
  width: 100%;
  aspect-ratio: 360 / 240;
  border-radius: var(--r-lg);
  overflow: hidden;
  border: 1px solid rgba(180, 154, 104, 0.3);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.pond__art {
  width: 100%;
  height: 100%;
  display: block;
}

.pond__photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity var(--dur) var(--ease-soft);
  pointer-events: none;
}

.pond__photo.is-ready {
  opacity: 1;
}

.pond__hint {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: var(--r-full);
  background: rgba(250, 247, 239, 0.85);
  color: var(--inkgreen-deep);
  font-size: var(--fs-sm);
  letter-spacing: 0.16em;
  box-shadow: 0 4px 14px rgba(54, 89, 75, 0.12);
}

.pond__pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--cinnabar);
  animation: pond-pulse 1.8s var(--ease-soft) infinite;
}

@keyframes pond-pulse {
  0% { transform: scale(0.8); opacity: 0.5; }
  50% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(0.8); opacity: 0.5; }
}

.reveal-meter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-3);
  padding: 0 2px;
}

.reveal-meter__dots {
  display: inline-flex;
  gap: 6px;
}

.reveal-meter__dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(61, 64, 59, 0.18);
  transition: background-color var(--dur) var(--ease-soft), transform var(--dur) var(--ease-out);
}

.reveal-meter__dots i.is-on {
  background: var(--gold);
  transform: scale(1.15);
}

.poem-card {
  padding: var(--sp-4);
}

.poem-card__cap {
  color: var(--gold);
  letter-spacing: 0.16em;
}

.poem-card__lines {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  margin-top: var(--sp-3);
}

.poem-line__text {
  font-size: 19px;
  white-space: pre-line;
}

.poem-line__gloss {
  margin-top: 4px;
  color: var(--ink-soft);
}

.poem-card__wait {
  margin-top: var(--sp-3);
  color: var(--ink-faint);
  letter-spacing: 0.08em;
}

.line-enter-active {
  transition: opacity 700ms var(--ease-soft), transform 700ms var(--ease-out);
}
.line-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.question {
  padding: var(--sp-4);
}

.question__title {
  margin-top: var(--sp-2);
  font-family: var(--font-title);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.7;
  letter-spacing: 0.04em;
  color: var(--inkgreen-deep);
}

.options {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  margin-top: var(--sp-4);
}

.option {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  padding: 13px 14px;
  text-align: left;
  border-radius: var(--r-md);
  border: 1px solid var(--mist-line);
  background: rgba(250, 247, 239, 0.7);
  transition: border-color var(--dur) var(--ease-soft), background-color var(--dur) var(--ease-soft);
}

.option__mark {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  margin-top: 3px;
  border-radius: 50%;
  border: 1.5px solid rgba(61, 64, 59, 0.3);
  transition: border-color var(--dur) var(--ease-soft), box-shadow var(--dur) var(--ease-soft);
}

.option__label {
  font-size: 14px;
  line-height: 1.7;
  color: var(--ink);
}

.option.is-picked {
  border-color: rgba(54, 89, 75, 0.5);
  background: rgba(168, 196, 177, 0.22);
}

.option.is-picked .option__mark {
  border-color: var(--inkgreen);
  box-shadow: inset 0 0 0 3px var(--inkgreen);
}

.feedback {
  margin-top: var(--sp-4);
  padding: var(--sp-3) var(--sp-4);
  border-radius: var(--r-md);
  background: rgba(231, 229, 220, 0.6);
  border-left: 2px solid var(--gold);
}

.feedback.is-best {
  background: rgba(168, 196, 177, 0.24);
  border-left-color: var(--inkgreen);
}

.feedback__action {
  margin-top: var(--sp-3);
}

.feedback__row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  margin-top: var(--sp-3);
}
@media (min-width: 1024px) {
  .pond-game {
    max-width: 640px;
  }

  .poem-line__text {
    font-size: 20px;
  }

  .pond {
    aspect-ratio: 360 / 232;
  }
}

@media (hover: hover) and (pointer: fine) {
  .pond {
    cursor: pointer;
  }

  .option:hover {
    border-color: rgba(54, 89, 75, 0.35);
    background: rgba(250, 247, 239, 0.95);
  }
}
</style>
