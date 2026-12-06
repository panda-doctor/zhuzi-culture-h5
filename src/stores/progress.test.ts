import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

vi.mock('@/utils/storage', () => ({
  isStorageAvailable: vi.fn(() => true),
  loadProgress: vi.fn(() => ({
    version: 1,
    completedChapters: [],
    selectedBlessing: '明理笃行',
    ceremonyCompleted: false,
    updatedAt: new Date().toISOString()
  })),
  saveProgress: vi.fn(() => true),
  clearProgress: vi.fn()
}))

import { useProgressStore } from './progress'

describe('progress store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('completeChapter 幂等：重复完成不重复计数', () => {
    const s = useProgressStore()
    expect(s.completeChapter('fangtang')).toBe(true)
    expect(s.completeChapter('fangtang')).toBe(false)
    expect(s.completedCount).toBe(1)
    expect(s.isCompleted('fangtang')).toBe(true)
  })

  it('未知章节 id 不增加进度', () => {
    const s = useProgressStore()
    expect(s.completeChapter('unknown')).toBe(false)
    expect(s.completedCount).toBe(0)
  })

  it('完成四章后 allCompleted 为 true', () => {
    const s = useProgressStore()
    for (const id of ['fangtang', 'shuyuan', 'ziyang', 'shecang']) s.completeChapter(id)
    expect(s.allCompleted).toBe(true)
    expect(s.completedCount).toBe(4)
  })

  it('未集齐四枚时 completeCeremony 拒绝', () => {
    const s = useProgressStore()
    s.completeChapter('fangtang')
    expect(s.completeCeremony()).toBe(false)
    expect(s.ceremonyCompleted).toBe(false)
  })

  it('集齐四枚后 completeCeremony 成功且幂等', () => {
    const s = useProgressStore()
    for (const id of ['fangtang', 'shuyuan', 'ziyang', 'shecang']) s.completeChapter(id)
    expect(s.completeCeremony()).toBe(true)
    expect(s.completeCeremony()).toBe(true)
    expect(s.ceremonyCompleted).toBe(true)
  })

  it('setBlessing 拒绝非法祝语', () => {
    const s = useProgressStore()
    s.setBlessing('hacked')
    expect(s.selectedBlessing).not.toBe('hacked')
    s.setBlessing('温润向善')
    expect(s.selectedBlessing).toBe('温润向善')
  })
})
