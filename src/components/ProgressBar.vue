<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    completed: number
    total: number
    /** 是否隐藏百分数 */
    compact?: boolean
  }>(),
  { compact: false }
)

const percent = computed(() =>
  props.total === 0 ? 0 : Math.round((props.completed / props.total) * 100)
)
</script>

<template>
  <div class="progress">
    <div class="progress__head">
      <span class="progress__label">
        已收集 <strong>{{ completed }}</strong> / {{ total }} 枚文化印记
      </span>
      <span v-if="!compact" class="progress__percent">{{ percent }}%</span>
    </div>
    <div
      class="progress__track"
      role="progressbar"
      :aria-valuenow="completed"
      aria-valuemin="0"
      :aria-valuemax="total"
    >
      <div class="progress__fill" :style="{ width: `${percent}%` }" />
      <span
        v-for="n in total"
        :key="n"
        class="progress__dot"
        :class="{ 'is-done': n <= completed }"
        :style="{ left: `${(n / total) * 100}%` }"
      />
    </div>
  </div>
</template>

<style scoped>
.progress {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.progress__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--sp-3);
}

.progress__label {
  font-size: var(--fs-sm);
  color: var(--ink-soft);
  letter-spacing: 0.06em;
}

.progress__label strong {
  font-family: var(--font-title);
  font-size: 17px;
  color: var(--inkgreen);
  font-weight: 600;
  padding: 0 2px;
}

.progress__percent {
  font-size: var(--fs-xs);
  color: var(--ink-faint);
  letter-spacing: 0.1em;
}

.progress__track {
  position: relative;
  height: 3px;
  border-radius: 2px;
  background: rgba(61, 64, 59, 0.1);
  overflow: visible;
}

.progress__fill {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--bamboo), var(--inkgreen));
  transition: width var(--dur-slow) var(--ease-out);
}

.progress__dot {
  position: absolute;
  top: 50%;
  width: 7px;
  height: 7px;
  margin-left: -3.5px;
  border-radius: 50%;
  background: var(--paper);
  border: 1px solid rgba(61, 64, 59, 0.22);
  transform: translateY(-50%);
  transition: background-color var(--dur) var(--ease-soft), border-color var(--dur) var(--ease-soft);
}

.progress__dot.is-done {
  background: var(--gold);
  border-color: rgba(180, 154, 104, 0.9);
}
</style>
