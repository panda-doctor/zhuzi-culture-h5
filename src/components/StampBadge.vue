<script setup lang="ts">
import { computed } from 'vue'
import type { ChapterConfig } from '@/data/chapters'

const props = withDefaults(
  defineProps<{
    chapter: ChapterConfig
    collected: boolean
    /** 直径（px） */
    size?: number
    showName?: boolean
    /** 刚获得时的弹入动画 */
    pop?: boolean
    /** 未收集时的弱化显示 */
    muted?: boolean
  }>(),
  { size: 56, showName: false, pop: false, muted: true }
)

const styleVars = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`
}))
</script>

<template>
  <div class="stamp" :class="{ 'is-on': collected, 'is-pop': pop && collected }">
    <div class="stamp__badge" :style="styleVars">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle
          class="stamp__ring"
          cx="50"
          cy="50"
          r="46"
          fill="none"
          :stroke-width="collected ? 3 : 2"
        />
        <circle
          class="stamp__ring stamp__ring--inner"
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke-width="1"
        />
        <text
          class="stamp__char"
          x="50"
          y="53"
          text-anchor="middle"
          dominant-baseline="middle"
        >
          {{ chapter.stampChar }}
        </text>

        <g class="stamp__motif">
          <template v-if="chapter.stampMotif === 'ripple'">
            <path d="M36 72q7-6 14 0t14 0" fill="none" stroke-width="1.8" />
          </template>
          <template v-else-if="chapter.stampMotif === 'scroll'">
            <line x1="37" y1="70" x2="63" y2="70" stroke-width="1.6" />
            <line x1="43" y1="75" x2="57" y2="75" stroke-width="1.2" />
          </template>
          <template v-else-if="chapter.stampMotif === 'bamboo'">
            <path d="M41 67v9M50 65v11M59 67v9" fill="none" stroke-width="1.6" />
          </template>
          <template v-else>
            <circle cx="42" cy="72" r="1.7" />
            <circle cx="50" cy="69" r="1.7" />
            <circle cx="58" cy="72" r="1.7" />
          </template>
        </g>
      </svg>
    </div>
    <span v-if="showName" class="stamp__name">{{ chapter.stampName }}</span>
  </div>
</template>

<style scoped>
.stamp {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.stamp__badge {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--dur) var(--ease-out);
}

.stamp__badge svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* 未收集 */
.stamp__ring {
  stroke: rgba(61, 64, 59, 0.26);
  stroke-dasharray: 4 4;
  transition: stroke var(--dur) var(--ease-soft);
}

.stamp__ring--inner {
  stroke: rgba(61, 64, 59, 0.14);
  stroke-dasharray: 2 5;
}

.stamp__char {
  font-family: var(--font-title);
  font-size: 36px;
  fill: rgba(61, 64, 59, 0.38);
  transition: fill var(--dur) var(--ease-soft);
}

.stamp__motif {
  stroke: rgba(61, 64, 59, 0.24);
  fill: rgba(61, 64, 59, 0.24);
  transition: stroke var(--dur) var(--ease-soft), fill var(--dur) var(--ease-soft);
}

/* 已点亮 */
.stamp.is-on .stamp__ring {
  stroke: var(--cinnabar);
  stroke-dasharray: none;
  filter: drop-shadow(0 1px 2px rgba(183, 92, 67, 0.18));
}

.stamp.is-on .stamp__ring--inner {
  stroke: rgba(183, 92, 67, 0.4);
  stroke-dasharray: 2 5;
}

.stamp.is-on .stamp__char {
  fill: var(--cinnabar);
}

.stamp.is-on .stamp__motif {
  stroke: rgba(183, 92, 67, 0.62);
  fill: rgba(183, 92, 67, 0.62);
}

.stamp__name {
  font-size: var(--fs-xs);
  letter-spacing: 0.08em;
  color: var(--ink-faint);
}

.stamp.is-on .stamp__name {
  color: var(--cinnabar);
}

@keyframes stamp-pop {
  0% { transform: scale(0.4); opacity: 0; }
  55% { transform: scale(1.12); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}

.stamp.is-pop .stamp__badge {
  animation: stamp-pop 720ms var(--ease-out) both;
}
</style>
