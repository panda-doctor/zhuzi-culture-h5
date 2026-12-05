<script setup lang="ts">
/**
 * 篆刻印章
 * 用于品牌栏、章节完成、礼笺成果页等强调位。
 * 图形与字形组合均为本项目原创设计，不含第三方印章素材。
 */
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    char: string
    /** 边长（px） */
    size?: number
    tone?: 'cinnabar' | 'ink' | 'gold'
    /** 轻微倾斜，模拟手工盖印 */
    tilt?: boolean
  }>(),
  { size: 56, tone: 'cinnabar', tilt: true }
)

const styleVars = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`
}))

const charStyle = computed(() => ({
  fontSize: `${Math.round(props.size * 0.52)}px`
}))

const inset = computed(() => `${Math.max(3, Math.round(props.size * 0.09))}px`)
</script>

<template>
  <span
    class="seal"
    :class="[`seal--${tone}`, { 'seal--tilt': tilt }]"
    :style="styleVars"
    aria-hidden="true"
  >
    <span class="seal__frame" :style="{ inset }" />
    <span class="seal__char" :style="charStyle">{{ char }}</span>
  </span>
</template>

<style scoped>
.seal {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 4px;
  color: #fbf6ea;
  background:
    radial-gradient(120% 90% at 20% 10%, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0) 55%),
    linear-gradient(150deg, #b95f45 0%, #a34a34 100%);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.25) inset,
    0 6px 14px -8px rgba(150, 62, 42, 0.55);
  isolation: isolate;
}

/* 斑驳：极轻的颗粒与缺墨感 */
.seal::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-image:
    radial-gradient(rgba(251, 246, 234, 0.35) 0.6px, transparent 0.7px),
    radial-gradient(rgba(120, 40, 24, 0.35) 0.6px, transparent 0.7px);
  background-size: 5px 5px, 7px 7px;
  background-position: 1px 2px, 3px 1px;
  opacity: 0.45;
  pointer-events: none;
}

.seal--tilt {
  transform: rotate(-1.6deg);
}

.seal--ink {
  color: #f2ecda;
  background: linear-gradient(150deg, #3d6053 0%, #2a4239 100%);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.18) inset, 0 6px 14px -8px rgba(30, 42, 36, 0.6);
}

.seal--gold {
  color: #3a3020;
  background: linear-gradient(150deg, #d9c8a2 0%, #bfa87c 100%);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.4) inset, 0 6px 14px -8px rgba(150, 126, 82, 0.5);
}

.seal__frame {
  position: absolute;
  border: 1px solid rgba(251, 246, 234, 0.55);
  border-radius: 2px;
  pointer-events: none;
}

.seal__char {
  position: relative;
  font-family: var(--font-title);
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
  transform: translateY(1px);
  text-shadow: 0 0 1px rgba(0, 0, 0, 0.12);
}
</style>
