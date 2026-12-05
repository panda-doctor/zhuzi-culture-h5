<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  buildGranaryResult,
  GRANARY_TOKENS,
  HOUSEHOLDS,
  type GranaryResult
} from '@/data/questions'
import { useSound } from '@/composables/useSound'

const emit = defineEmits<{ (e: 'complete'): void }>()
const play = useSound()

const allocation = ref<Record<string, number>>(
  HOUSEHOLDS.reduce<Record<string, number>>((acc, item) => {
    acc[item.id] = 0
    return acc
  }, {})
)
const submitted = ref(false)
const result = ref<GranaryResult | null>(null)

const usedTokens = computed(() =>
  Object.values(allocation.value).reduce((sum, n) => sum + n, 0)
)
const remaining = computed(() => GRANARY_TOKENS - usedTokens.value)
const canSubmit = computed(() => remaining.value === 0)

function add(householdId: string) {
  if (submitted.value || remaining.value <= 0) return
  const household = HOUSEHOLDS.find((item) => item.id === householdId)
  if (!household) return
  if (allocation.value[householdId] >= household.need) return
  allocation.value[householdId] += 1
  play('tap')
}

function reduce(householdId: string) {
  if (submitted.value) return
  if (allocation.value[householdId] <= 0) return
  allocation.value[householdId] -= 1
  play('tap')
}

function submit() {
  if (!canSubmit.value || submitted.value) return
  result.value = buildGranaryResult(allocation.value)
  submitted.value = true
  play('success')
}

function redo() {
  HOUSEHOLDS.forEach((item) => {
    allocation.value[item.id] = 0
  })
  submitted.value = false
  result.value = null
}
</script>

<template>
  <div class="granary-game">
    <div class="tokens card card--bamboo">
      <div class="tokens__head">
        <span class="tokens__label">社仓米筹</span>
        <span class="tokens__count">
          剩余 <strong>{{ remaining }}</strong> / {{ GRANARY_TOKENS }}
        </span>
      </div>
      <div class="tokens__row" aria-hidden="true">
        <span
          v-for="n in GRANARY_TOKENS"
          :key="n"
          class="token-dot"
          :class="{ 'is-used': n > remaining }"
        />
      </div>
      <p class="t-xs tokens__note">轻点下方人家即可投一枚米筹，点“−”可收回。</p>
    </div>

    <div class="houses">
      <div
        v-for="household in HOUSEHOLDS"
        :key="household.id"
        class="house"
        :class="{ 'is-empty': allocation[household.id] === 0, 'is-full': allocation[household.id] >= household.need }"
      >
        <div class="house__main" role="button" tabindex="0" @click="add(household.id)" @keydown.enter.prevent="add(household.id)">
          <div class="house__top">
            <span class="house__name">{{ household.name }}</span>
            <span class="tag tag--cinnabar">{{ household.brief }}</span>
          </div>
          <p class="house__story">{{ household.story }}</p>
          <div class="house__meter">
            <span class="house__need">需 {{ household.need }} 枚</span>
            <span class="house__dots" aria-hidden="true">
              <i
                v-for="n in household.need"
                :key="n"
                :class="{ 'is-filled': n <= allocation[household.id] }"
              />
            </span>
          </div>
        </div>

        <div class="house__side">
          <button
            class="house__btn"
            type="button"
            :disabled="allocation[household.id] <= 0 || submitted"
            :aria-label="`收回一枚，${household.name}`"
            @click.stop="reduce(household.id)"
          >
            −
          </button>
          <span class="house__num" aria-live="polite">{{ allocation[household.id] }}</span>
          <button
            class="house__btn"
            type="button"
            :disabled="allocation[household.id] >= household.need || submitted || remaining === 0"
            :aria-label="`投一枚，${household.name}`"
            @click.stop="add(household.id)"
          >
            ＋
          </button>
        </div>
      </div>
    </div>

    <div v-if="!submitted" class="granary-actions">
      <button class="btn btn--primary btn--block btn--sm" type="button" :disabled="!canSubmit" @click="submit">
        {{ canSubmit ? '分配完成，看看结果' : `还有 ${remaining} 枚米筹待分配` }}
      </button>
      <button class="btn btn--text btn--sm" type="button" :disabled="usedTokens === 0" @click="redo">
        清空重分
      </button>
    </div>

    <div v-else-if="result" class="result card rise-in">
      <p class="eyebrow">分 配 之 后</p>
      <h3 class="result__title">{{ result.headline }}</h3>

      <ul class="result__points">
        <li v-for="(point, i) in result.points" :key="i">
          <span class="result__bullet" aria-hidden="true" />
          {{ point }}
        </li>
      </ul>

      <p class="t-sm result__closing">{{ result.closing }}</p>

      <p class="t-xs result__note">此情境为本项目现代模拟，不是历史事件复演，也不作道德高下评判。</p>

      <button class="btn btn--primary btn--block btn--sm result__action" type="button" @click="emit('complete')">
        点亮仁爱印记
      </button>
      <button class="btn btn--text btn--sm result__redo" type="button" @click="redo">
        换一种分法再看看
      </button>
    </div>
  </div>
</template>

<style scoped>
.granary-game {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

.tokens {
  padding: var(--sp-4);
}

.tokens__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--sp-3);
}

.tokens__label {
  font-family: var(--font-title);
  font-size: 16px;
  letter-spacing: 0.16em;
  color: var(--inkgreen-deep);
}

.tokens__count {
  font-size: var(--fs-xs);
  letter-spacing: 0.06em;
  color: var(--ink-soft);
}

.tokens__count strong {
  font-size: 16px;
  color: var(--cinnabar);
  padding: 0 2px;
}

.tokens__row {
  display: flex;
  gap: 8px;
  margin: var(--sp-3) 0 var(--sp-2);
}

.token-dot {
  flex: 1;
  height: 8px;
  border-radius: 4px;
  background: rgba(250, 247, 239, 0.9);
  border: 1px solid rgba(180, 154, 104, 0.5);
  transition: background-color var(--dur) var(--ease-soft), opacity var(--dur) var(--ease-soft);
}

.token-dot.is-used {
  background: rgba(180, 154, 104, 0.35);
  border-color: transparent;
  opacity: 0.45;
}

.tokens__note {
  color: var(--ink-faint);
}

.houses {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.house {
  display: flex;
  align-items: stretch;
  gap: var(--sp-2);
  padding: var(--sp-3);
  border-radius: var(--r-md);
  border: 1px solid var(--mist-line);
  background: var(--paper-light);
  box-shadow: var(--shadow-1);
  transition: border-color var(--dur) var(--ease-soft), background-color var(--dur) var(--ease-soft);
}

.house.is-full {
  border-color: rgba(54, 89, 75, 0.4);
  background: rgba(168, 196, 177, 0.18);
}

.house__main {
  flex: 1;
  min-width: 0;
  padding-right: var(--sp-2);
  cursor: pointer;
}

.house__top {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}

.house__name {
  font-family: var(--font-title);
  font-size: 16px;
  letter-spacing: 0.1em;
  color: var(--inkgreen-deep);
}

.house__story {
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.7;
  color: var(--ink-soft);
}

.house__meter {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  margin-top: 8px;
}

.house__need {
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--ink-faint);
}

.house__dots {
  display: inline-flex;
  gap: 5px;
}

.house__dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1px solid rgba(180, 154, 104, 0.6);
  background: transparent;
  transition: background-color var(--dur) var(--ease-soft);
}

.house__dots i.is-filled {
  background: var(--gold);
  border-color: var(--gold);
}

.house__side {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex-shrink: 0;
  padding-left: var(--sp-2);
  border-left: 1px dashed rgba(61, 64, 59, 0.14);
}

.house__btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: var(--inkgreen);
  background: rgba(168, 196, 177, 0.28);
  font-size: 16px;
  line-height: 1;
  transition: opacity var(--dur) var(--ease-soft), background-color var(--dur) var(--ease-soft);
}

.house__btn:disabled {
  opacity: 0.32;
  background: rgba(231, 229, 220, 0.8);
}

.house__num {
  font-family: var(--font-title);
  font-size: 16px;
  color: var(--cinnabar);
}

.granary-actions {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  align-items: center;
}

.result {
  padding: var(--sp-4);
}

.result__title {
  margin-top: var(--sp-2);
  font-family: var(--font-title);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--inkgreen-deep);
}

.result__points {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  margin: var(--sp-3) 0;
}

.result__points li {
  display: flex;
  gap: 8px;
  font-size: 13px;
  line-height: 1.75;
  color: var(--ink);
}

.result__bullet {
  flex-shrink: 0;
  width: 5px;
  height: 5px;
  margin-top: 9px;
  border-radius: 50%;
  background: var(--gold);
}

.result__closing {
  padding: var(--sp-3);
  border-radius: var(--r-md);
  background: rgba(231, 229, 220, 0.55);
}

.result__note {
  margin-top: var(--sp-3);
  color: var(--ink-faint);
}

.result__action {
  margin-top: var(--sp-4);
}

.result__redo {
  width: 100%;
  margin-top: var(--sp-2);
}
</style>
