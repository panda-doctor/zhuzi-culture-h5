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
import { isValidBlessing, normalizeProgress, type UserProgress } from '@/utils/validation'

export const useProgressStore = defineStore('progress', () => {
  const state = ref<UserProgress>(normalizeProgress(loadProgress(), CHAPTER_IDS))
  const storageOk = ref(isStorageAvailable())

  function persist() {
    state.value.updatedAt = new Date().toISOString()
    storageOk.value = saveProgress(state.value)
  }

  /* ---------------- 只读状态 ---------------- */
  const completedChapters = computed(() => state.value.completedChapters)
  const selectedBlessing = computed(() => state.value.selectedBlessing)
  const ceremonyCompleted = computed(() => state.value.ceremonyCompleted)

  const completedCount = computed(() => completedChapters.value.length)
  const totalCount = computed(() => CHAPTERS.length)
  const allCompleted = computed(() => completedCount.value >= totalCount.value)

  /** 下一个未完成章节：用于“继续上次探索” */
  const nextChapter = computed(() => CHAPTERS.find((c) => !completedChapters.value.includes(c.id)) ?? null)

  function isCompleted(chapterId: string): boolean {
    return completedChapters.value.includes(chapterId)
  }

  /* ---------------- 写入 ---------------- */

  /** 完成章节：返回 true 表示本次新增了印记 */
  function completeChapter(chapterId: string): boolean {
    const chapter = getChapterById(chapterId)
    if (!chapter) return false
    if (state.value.completedChapters.includes(chapterId)) return false
    state.value.completedChapters.push(chapterId)
    persist()
    return true
  }

  function setBlessing(blessing: string) {
    if (!isValidBlessing(blessing)) return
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

  /** 重新体验：清空进度并恢复默认值 */
  function reset() {
    clearProgress()
    state.value = normalizeProgress(loadProgress(), CHAPTER_IDS)
    state.value.ceremonyCompleted = false
    persist()
  }

  return {
    state,
    storageOk,
    completedChapters,
    selectedBlessing,
    ceremonyCompleted,
    completedCount,
    totalCount,
    allCompleted,
    nextChapter,
    isCompleted,
    completeChapter,
    setBlessing,
    completeCeremony,
    reset
  }
})
