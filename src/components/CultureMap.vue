<script setup lang="ts">
import { ref } from 'vue'
import type { ChapterConfig } from '@/data/chapters'

const photoReady = ref(false)
const photoFailed = ref(false)

const props = withDefaults(
  defineProps<{
    chapters: ChapterConfig[]
    completed: string[]
    /** 高亮当前可去的下一处 */
    highlightId?: string
    /** 桌面端：当前在右侧栏被选中的地点 */
    activeId?: string
  }>(),
  { highlightId: '', activeId: '' }
)

const emit = defineEmits<{ (e: 'select', chapter: ChapterConfig): void }>()

function isDone(chapter: ChapterConfig): boolean {
  return props.completed.includes(chapter.id)
}
</script>

<template>
  <div class="map">
    <svg class="map__bg" viewBox="0 0 360 500" aria-hidden="true">
      <rect width="360" height="500" fill="#F4F0E5" />

      <!-- 远山 -->
      <path
        d="M0 176v-56c40-34 74-10 104-34 32-24 58 12 88 26 30-30 52-44 78-26 28 20 58-12 90 4v86z"
        fill="#A8C4B1"
        fill-opacity=".22"
      />
      <!-- 中景山 -->
      <path
        d="M0 208v-48c46-30 82-6 118-28 34-22 62 14 96 24 32-24 58-28 84-12 26 16 44 0 62 8v56z"
        fill="#A8C4B1"
        fill-opacity=".36"
      />
      <!-- 近景山 -->
      <path
        d="M0 238v-36c54-22 96-4 134-20 36-16 66 10 102 16 28 6 78 2 124 14v26z"
        fill="#36594B"
        fill-opacity=".14"
      />

      <!-- 日影 -->
      <circle cx="300" cy="86" r="26" fill="#B75C43" fill-opacity=".07" />
      <circle cx="300" cy="86" r="26" fill="none" stroke="#B49A68" stroke-opacity=".28" />

      <!-- 地 -->
      <rect y="236" width="360" height="264" fill="#A8C4B1" fill-opacity=".1" />

      <!-- 溪流 -->
      <path
        d="M318 226c-18 58-68 66-96 106-28 40-68 46-98 82-20 24-28 52-30 86"
        fill="none"
        stroke="#A8C4B1"
        stroke-opacity=".32"
        stroke-width="34"
        stroke-linecap="round"
      />
      <path
        d="M318 226c-18 58-68 66-96 106-28 40-68 46-98 82-20 24-28 52-30 86"
        fill="none"
        stroke="#FAF7EF"
        stroke-opacity=".5"
        stroke-width="2"
        stroke-dasharray="10 14"
      />

      <!-- 寻礼路径 -->
      <path
        d="M97 150C170 128 240 168 259 225c-49 37-111 43-151 100-16 33 68 47 137 70"
        fill="none"
        stroke="#B49A68"
        stroke-opacity=".55"
        stroke-width="1.4"
        stroke-dasharray="4 8"
        stroke-linecap="round"
      />

      <!-- 半亩方塘 -->
      <ellipse cx="87" cy="163" rx="34" ry="12" fill="#FAF7EF" fill-opacity=".8" />
      <ellipse cx="87" cy="163" rx="34" ry="12" fill="none" stroke="#B49A68" stroke-opacity=".5" />
      <ellipse cx="87" cy="164" rx="20" ry="6" fill="none" stroke="#B49A68" stroke-opacity=".3" />

      <!-- 树丛 -->
      <g fill="#36594B" fill-opacity=".14">
        <ellipse cx="42" cy="268" rx="24" ry="12" />
        <ellipse cx="28" cy="256" rx="15" ry="8" />
        <ellipse cx="214" cy="300" rx="26" ry="12" />
        <ellipse cx="322" cy="366" rx="22" ry="11" />
        <ellipse cx="60" cy="430" rx="26" ry="12" />
      </g>
      <g stroke="#36594B" stroke-opacity=".16">
        <path d="M42 280v18M214 312v16M322 378v18M60 442v18" />
      </g>

      <!-- 屋舍点缀 -->
      <g fill="#36594B" fill-opacity=".16" stroke="#36594B" stroke-opacity=".22">
        <path d="M282 286c6-1 9-6 12-12h18c3 6 6 11 12 12-8-3-13-3-21-3s-13 0-21 3z" />
        <path d="M292 286v12M300 286v12M308 286v12" fill="none" stroke-width="1" />
      </g>

      <!-- 淡边框 -->
      <rect x="0.5" y="0.5" width="359" height="499" fill="none" stroke="#B49A68" stroke-opacity=".28" />
    </svg>

    <img
      v-if="!photoFailed"
      class="map__photo"
      :class="{ 'is-ready': photoReady }"
      src="/images/wufu-map.jpg"
      alt=""
      aria-hidden="true"
      @load="photoReady = true"
      @error="photoFailed = true"
    />

    <button
      v-for="chapter in chapters"
      :key="chapter.id"
      class="hotspot"
      :class="{
        'is-done': isDone(chapter),
        'is-next': highlightId === chapter.id && !isDone(chapter),
        'is-active': activeId === chapter.id
      }"
      type="button"
      :style="{ left: `${chapter.hotspot.x}%`, top: `${chapter.hotspot.y}%` }"
      :aria-label="`${chapter.locationName}，${isDone(chapter) ? '已完成' : '未探索'}`"
      @click="emit('select', chapter)"
    >
      <span class="hotspot__pin">
        <span class="hotspot__char">{{ chapter.stampChar }}</span>
      </span>
      <span class="hotspot__label">{{ chapter.locationName }}</span>
      <span class="hotspot__state">{{ isDone(chapter) ? '已点亮' : '待探索' }}</span>
    </button>
  </div>
</template>

<style scoped>
.map {
  position: relative;
  width: 100%;
  aspect-ratio: 360 / 500;
  border-radius: var(--r-lg);
  overflow: hidden;
  box-shadow: var(--shadow-2);
  background: var(--paper);
}

.map__bg {
  width: 100%;
  height: 100%;
  display: block;
}

.map__photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity var(--dur-fast) var(--ease-out);
  pointer-events: none;
}

.map__photo.is-ready {
  opacity: 1;
}

.hotspot {
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 0;
  width: 92px;
  min-height: 44px;
  -webkit-tap-highlight-color: transparent;
  transition: transform var(--dur-fast) var(--ease-out);
}

.hotspot:active {
  transform: translate(-50%, -50%) scale(0.94);
}

.hotspot__pin {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(250, 247, 239, 0.94);
  border: 1.5px dashed rgba(61, 64, 59, 0.35);
  box-shadow: 0 2px 8px rgba(61, 64, 59, 0.1);
}

.hotspot__char {
  font-family: var(--font-title);
  font-size: 20px;
  color: var(--ink-soft);
  transform: translateY(1px);
}

.hotspot__label {
  font-family: var(--font-title);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--inkgreen-deep);
  background: rgba(250, 247, 239, 0.82);
  padding: 1px 7px;
  border-radius: var(--r-full);
  white-space: nowrap;
  backdrop-filter: blur(2px);
}

.hotspot__state {
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--ink-faint);
}

/* 已完成：朱砂点亮 */
.hotspot.is-done .hotspot__pin {
  border: 1.5px solid var(--cinnabar);
  background: rgba(250, 247, 239, 0.98);
  box-shadow: 0 2px 10px rgba(183, 92, 67, 0.22);
}

.hotspot.is-done .hotspot__char {
  color: var(--cinnabar);
}

.hotspot.is-done .hotspot__state {
  color: var(--cinnabar);
}

/* 待去的一处：呼吸光圈 */
.hotspot.is-next .hotspot__pin::after {
  content: "";
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1px solid rgba(54, 89, 75, 0.35);
  animation: hotspot-pulse 2.6s var(--ease-soft) infinite;
}

.hotspot.is-next .hotspot__pin {
  border-color: rgba(54, 89, 75, 0.55);
}

@keyframes hotspot-pulse {
  0% { transform: scale(0.9); opacity: 0.7; }
  70% { transform: scale(1.18); opacity: 0; }
  100% { transform: scale(1.18); opacity: 0; }
}

/* 选中（桌面右栏联动） */
.hotspot.is-active .hotspot__pin {
  border-style: solid;
  border-color: var(--gold);
  background: var(--paper-raise);
  box-shadow: 0 0 0 4px rgba(180, 154, 104, 0.16), 0 8px 18px -10px rgba(30, 42, 36, 0.4);
}

.hotspot.is-active .hotspot__label {
  background: var(--inkgreen);
  color: var(--paper-raise);
}

/* 桌面：悬停放大与金线光圈 */
@media (hover: hover) and (pointer: fine) {
  .hotspot:hover {
    transform: translate(-50%, -50%) scale(1.06);
  }

  .hotspot:hover .hotspot__pin {
    border-color: rgba(54, 89, 75, 0.6);
    box-shadow: 0 0 0 6px rgba(168, 196, 177, 0.28), 0 8px 18px -10px rgba(30, 42, 36, 0.4);
  }
}

@media (min-width: 1024px) {
  .hotspot__pin {
    width: 48px;
    height: 48px;
  }

  .hotspot__char {
    font-size: 22px;
  }

  .hotspot__label {
    font-size: 13px;
    padding: 2px 9px;
  }

  .hotspot__state {
    font-size: 10.5px;
  }
}
</style>
