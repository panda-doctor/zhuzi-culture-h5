<script setup lang="ts">
import { computed, ref } from 'vue'
import { CULTIVATION_SUMMARY, SCENARIOS } from '@/data/questions'
import { useSound } from '@/composables/useSound'

const emit = defineEmits<{ (e: 'complete'): void }>()
const play = useSound()

const index = ref(0)
const answers = ref<Array<string | null>>(SCENARIOS.map(() => null))
const finished = ref(false)

const scenario = computed(() => SCENARIOS[index.value])
const picked = computed(() => answers.value[index.value])
const pickedOption = computed(
  () => scenario.value.options.find((option) => option.id === picked.value) ?? null
)
const isLast = computed(() => index.value === SCENARIOS.length - 1)
const progressText = computed(() => `第 ${index.value + 1} / ${SCENARIOS.length} 题`)

const allBest = computed(() =>
  SCENARIOS.every((item, i) => {
    const answer = answers.value[i]
    return item.options.some((option) => option.id === answer && option.best)
  })
)

function choose(id: string) {
  answers.value[index.value] = id
  play('tap')
}

function next() {
  if (!pickedOption.value) return
  if (isLast.value) {
    finished.value = true
    play('success')
  } else {
    index.value += 1
    play('tap')
  }
}

function back() {
  if (index.value === 0) return
  index.value -= 1
}
</script>

<template>
  <div class="cultivation-game">
    <template v-if="!finished">
      <div class="q-head">
        <span class="q-head__step">{{ progressText }}</span>
        <span class="q-head__dots" aria-hidden="true">
          <i v-for="(_, i) in SCENARIOS" :key="i" :class="{ 'is-on': i <= index }" />
        </span>
      </div>

      <div class="card q-card">
        <p class="eyebrow">{{ scenario.title }}</p>
        <h3 class="q-card__question">{{ scenario.question }}</h3>

        <div class="options">
          <button
            v-for="option in scenario.options"
            :key="option.id"
            class="option"
            :class="{ 'is-picked': picked === option.id }"
            type="button"
            @click="choose(option.id)"
          >
            <span class="option__mark" aria-hidden="true" />
            <span class="option__label">{{ option.label }}</span>
          </button>
        </div>

        <Transition name="fade">
          <div v-if="pickedOption" class="feedback" :class="{ 'is-best': pickedOption.best }">
            <p class="t-sm">{{ pickedOption.feedback }}</p>
          </div>
        </Transition>
      </div>

      <div class="q-actions">
        <button v-if="index > 0" class="btn btn--text btn--sm" type="button" @click="back">上一题</button>
        <button
          class="btn btn--primary btn--sm q-actions__next"
          type="button"
          :disabled="!pickedOption"
          @click="next"
        >
          {{ isLast ? '看看这一程的小结' : '下一题' }}
        </button>
      </div>
      <p class="t-xs q-note">情境题均为本项目原创现代设计，不构成道德评判。</p>
    </template>

    <template v-else>
      <div class="card summary rise-in">
        <p class="eyebrow">礼 行 日 常</p>
        <h3 class="summary__title">三次选择，三分分寸</h3>
        <p class="t-sm summary__lead">{{ CULTIVATION_SUMMARY }}</p>

        <p class="summary__badge" :class="{ 'is-all': allBest }">
          {{ allBest ? '三次都选择了更顾及他人的做法' : '三次选择记录了你的当下判断' }}
        </p>

        <ul class="summary__list">
          <li v-for="(item, i) in SCENARIOS" :key="item.id">
            <span class="summary__no">其{{ ['一', '二', '三'][i] }}</span>
            <span class="summary__pick">
              {{ item.options.find((option) => option.id === answers[i])?.label ?? '未作答' }}
            </span>
          </li>
        </ul>
      </div>

      <button class="btn btn--primary btn--block btn--sm" type="button" @click="emit('complete')">
        点亮修身印记
      </button>
    </template>
  </div>
</template>

<style scoped>
.cultivation-game {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

.q-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-3);
  padding: 0 2px;
}

.q-head__step {
  font-size: var(--fs-xs);
  letter-spacing: 0.14em;
  color: var(--gold);
}

.q-head__dots {
  display: inline-flex;
  gap: 6px;
}

.q-head__dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(61, 64, 59, 0.18);
  transition: background-color var(--dur) var(--ease-soft);
}

.q-head__dots i.is-on {
  background: var(--inkgreen);
}

.q-card {
  padding: var(--sp-4);
}

.q-card__question {
  margin-top: var(--sp-2);
  font-family: var(--font-title);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.75;
  letter-spacing: 0.03em;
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

.q-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-3);
}

.q-actions__next {
  margin-left: auto;
  min-width: 160px;
}

.q-note {
  text-align: center;
}

.summary {
  padding: var(--sp-5) var(--sp-4);
}

.summary__title {
  margin-top: var(--sp-2);
  font-family: var(--font-title);
  font-size: var(--fs-h2);
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--inkgreen-deep);
}

.summary__lead {
  margin-top: var(--sp-3);
}

.summary__badge {
  display: inline-block;
  margin-top: var(--sp-4);
  padding: 5px 12px;
  border-radius: var(--r-full);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--ink-soft);
  background: rgba(231, 229, 220, 0.8);
}

.summary__badge.is-all {
  color: var(--cinnabar);
  background: rgba(183, 92, 67, 0.1);
}

.summary__list {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  margin-top: var(--sp-4);
  padding-top: var(--sp-4);
  border-top: 1px dashed rgba(61, 64, 59, 0.16);
}

.summary__list li {
  display: flex;
  gap: var(--sp-3);
  font-size: var(--fs-sm);
  line-height: 1.7;
}

.summary__no {
  flex-shrink: 0;
  color: var(--gold);
  letter-spacing: 0.06em;
}

.summary__pick {
  color: var(--ink-soft);
}

.fade-enter-active {
  transition: opacity 320ms var(--ease-soft), transform 320ms var(--ease-out);
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
@media (min-width: 1024px) {
  .cultivation-game {
    max-width: 620px;
  }

  .option {
    padding: 15px 18px;
  }

  .q-card__question {
    font-size: 19px;
  }
}

@media (hover: hover) and (pointer: fine) {
  .option:hover {
    border-color: rgba(54, 89, 75, 0.35);
    background: rgba(250, 247, 239, 0.95);
  }
}
</style>
