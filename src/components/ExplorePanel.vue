<script setup lang="ts">
/**
 * 探索页右栏（桌面专用）
 * 上：四处地点清单；下：当前选中地点的内联详情与进入操作。
 * 移动端仍使用底部抽屉，两套 DOM 由断点条件渲染，不会同时出现在无障碍树中。
 */
import { computed } from 'vue'
import StampBadge from '@/components/StampBadge.vue'
import type { ChapterConfig } from '@/data/chapters'

const props = defineProps<{
  chapters: ChapterConfig[]
  completed: string[]
  /** 当前选中的地点 id */
  activeId: string
  /** 下一处可去的地点 id */
  nextId: string
}>()

const emit = defineEmits<{
  (e: 'select', chapter: ChapterConfig): void
  (e: 'enter', chapter: ChapterConfig): void
}>()

const active = computed(() => props.chapters.find((c) => c.id === props.activeId) ?? null)

function isDone(chapter: ChapterConfig): boolean {
  return props.completed.includes(chapter.id)
}
</script>

<template>
  <aside class="panel paper-sheet">
    <p class="panel__cap">四 处 礼 迹</p>
    <h3 class="panel__title">择一处，入五夫</h3>
    <p class="panel__hint">四个章节可自由选择顺序，完成的印记会在地图上点亮。</p>

    <ul class="places">
      <li v-for="(chapter, index) in chapters" :key="chapter.id">
        <button
          class="place"
          :class="{
            'is-active': chapter.id === activeId,
            'is-done': isDone(chapter),
            'is-next': chapter.id === nextId
          }"
          type="button"
          :aria-pressed="chapter.id === activeId"
          @click="emit('select', chapter)"
        >
          <span class="place__no">0{{ index + 1 }}</span>
          <span class="place__body">
            <span class="place__name">{{ chapter.title }}</span>
            <span class="place__loc">{{ chapter.locationName }}　·　{{ chapter.theme }}</span>
          </span>
          <span class="place__state">{{ isDone(chapter) ? '已点亮' : '待探索' }}</span>
        </button>
      </li>
    </ul>

    <div v-if="active" :key="active.id" class="detail ink-in">
      <div class="detail__head">
        <StampBadge :chapter="active" :collected="isDone(active)" :size="48" :pop="isDone(active)" />
        <div class="detail__meta">
          <p class="detail__name">{{ active.locationName }}</p>
          <p class="detail__stamp">{{ active.stampName }}</p>
        </div>
      </div>

      <p class="detail__desc">{{ active.description }}</p>

      <button class="btn btn--primary btn--block btn--sm" type="button" @click="emit('enter', active)">
        {{ isDone(active) ? '再次进入浏览' : '进入探索' }}
      </button>
    </div>

    <div v-else class="detail detail--empty">
      <p class="t-sm">轻点地图上的印迹，或从上方清单选择一处地点，这里会展开它的介绍。</p>
    </div>

    <p class="panel__note">地图为文化体验示意，非真实比例导航图。</p>
  </aside>
</template>

<style scoped>
.panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 26px 24px 22px;
}

.panel__cap {
  font-size: 10px;
  letter-spacing: 0.26em;
  color: var(--gold);
}

.panel__title {
  font-family: var(--font-title);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--inkgreen-deep);
}

.panel__hint {
  font-size: 12px;
  line-height: 1.8;
  color: var(--ink-3);
}

.places {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 8px;
}

.place {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 10px;
  border-radius: 10px;
  text-align: left;
  transition: background-color var(--dur) var(--ease-soft), transform var(--dur) var(--ease-out);
}

.place:hover {
  background: rgba(168, 196, 177, 0.16);
}

.place.is-active {
  background: rgba(168, 196, 177, 0.26);
  box-shadow: inset 0 0 0 1px rgba(54, 89, 75, 0.16);
}

.place__no {
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--gold);
}

.place__body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.place__name {
  font-family: var(--font-title);
  font-size: 14.5px;
  letter-spacing: 0.1em;
  color: var(--inkgreen-deep);
}

.place__loc {
  font-size: 10.5px;
  letter-spacing: 0.02em;
  color: var(--ink-4);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.place__state {
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--ink-4);
}

.place.is-done .place__state {
  color: var(--cinnabar);
}

.place.is-next .place__no {
  color: var(--cinnabar);
}

.detail {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 10px;
  padding: 16px;
  border-radius: var(--r-md);
  background: linear-gradient(160deg, rgba(168, 196, 177, 0.26), rgba(250, 247, 239, 0.6));
  border: 1px solid rgba(54, 89, 75, 0.1);
}

.detail--empty {
  min-height: 128px;
  justify-content: center;
  border-style: dashed;
  background: rgba(231, 229, 220, 0.36);
}

.detail__head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.detail__meta {
  min-width: 0;
}

.detail__name {
  font-family: var(--font-title);
  font-size: 16px;
  letter-spacing: 0.08em;
  color: var(--inkgreen-deep);
}

.detail__stamp {
  margin-top: 2px;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--cinnabar);
}

.detail__desc {
  font-size: 12.5px;
  line-height: 1.9;
  color: var(--ink-2);
}

.panel__note {
  margin-top: auto;
  padding-top: 8px;
  font-size: 10px;
  line-height: 1.7;
  letter-spacing: 0.04em;
  color: var(--ink-4);
}
</style>
