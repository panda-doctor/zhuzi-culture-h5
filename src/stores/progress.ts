/**
 * 探索进度状态
 * 业务规则（对应《实施计划》10.4）：
 * 1. 一个章节只计一次完成，重复进入不重复发放印记；
 * 2. 四章全部完成才开放最终仪式；
 * 3. 任一章节允许重复浏览；
 * 4. 重置后印记、仪式与成果状态回到初始值。
 */
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { CHAPTER_IDS, CHAPTERS, getChapterById } from '@/data/chapters'
import { clearProgress, isStorageAvailable, loadProgress, saveProgress } from '@/utils/storage'
import { normalizeProgress, type UserProgress } from '@/utils/validation'

export const useProgressStore = defineStore('progress', () => {
  const state = ref<UserProgress>(normalizeProgress(loadProgress(), CHAPTER_IDS))
  const storageOk = ref(isStorageAvailable())

  function persist() {
    state.value.updatedAt = new Date().toISOString()
    storageOk.value = saveProgress(state.value)
  }

  /* ---------------- 只读状态 ---------------- */
  const completedChapters = computed(() => state.value.completedChapters)
  const collectedStamps = computed(() => state.value.collectedStamps)
  const selectedBlessing = computed(() => state.value.selectedBlessing)
  const ceremonyCompleted = computed(() => state.value.ceremonyCompleted)
  const posterCreated = computed(() => state.value.posterCreated)

  const completedCount = computed(() => completedChapters.value.length)
  const totalCount = computed(() => CHAPTERS.length)
  const allCompleted = computed(() => completedCount.value >= totalCount.value)
  const progressRatio = computed(() =>
    totalCount.value === 0 ? 0 : completedCount.value / totalCount.value
  )

  /** 下一个未完成章节：用于“继续上次探索” */
  const nextChapter = computed(() => CHAPTERS.find((c) => !completedChapters.value.includes(c.id)) ?? null)

  /** 已收集的印记对应的章节 */
  const collectedChapterList = computed(() =>
    CHAPTERS.filter((c) => completedChapters.value.includes(c.id))
  )

  function isCompleted(chapterId: string): boolean {
    return completedChapters.value.includes(chapterId)
  }

  function hasStamp(stampName: string): boolean {
    return collectedStamps.value.includes(stampName)
  }

  /* ---------------- 写入 ---------------- */

  /** 完成章节：返回 true 表示本次新增了印记 */
  function completeChapter(chapterId: string): boolean {
    const chapter = getChapterById(chapterId)
    if (!chapter) return false

    let changed = false
    if (!state.value.completedChapters.includes(chapterId)) {
      state.value.completedChapters.push(chapterId)
      changed = true
    }
    if (!state.value.collectedStamps.includes(chapter.stampName)) {
      state.value.collectedStamps.push(chapter.stampName)
      changed = true
    }
    if (changed) persist()
    return changed
  }

  function setBlessing(blessing: string) {
    if (!blessing) return
    state.value.selectedBlessing = blessing
    persist()
  }

  /** 完成仪式：四章未全部完成时拒绝 */
  function completeCeremony(): boolean {
    if (!allCompleted.value) return false
    if (!state.value.ceremonyCompleted) {
      state.value.ceremonyCompleted = true
      persist()
    }
    return true
  }

  function markPosterCreated() {
    if (state.value.posterCreated) return
    state.value.posterCreated = true
    persist()
  }

  /** 重新体验：清空进度并恢复默认值 */
  function reset() {
    clearProgress()
    state.value = normalizeProgress(loadProgress(), CHAPTER_IDS)
    // loadProgress 在清除后必然返回默认值，此处再兜底一次
    if (state.value.completedChapters.length > 0) {
      state.value.completedChapters = []
      state.value.collectedStamps = []
    }
    state.value.ceremonyCompleted = false
    state.value.posterCreated = false
    persist()
  }

  return {
    state,
    storageOk,
    completedChapters,
    collectedStamps,
    selectedBlessing,
    ceremonyCompleted,
    posterCreated,
    completedCount,
    totalCount,
    allCompleted,
    progressRatio,
    nextChapter,
    collectedChapterList,
    isCompleted,
    hasStamp,
    completeChapter,
    setBlessing,
    completeCeremony,
    markPosterCreated,
    reset
  }
})
