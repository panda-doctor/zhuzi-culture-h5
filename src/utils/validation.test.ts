import { describe, it, expect } from 'vitest'
import {
  createDefaultProgress,
  DEFAULT_BLESSING,
  isValidBlessing,
  isValidProgress,
  isValidSettings,
  normalizeProgress,
  type UserProgress
} from './validation'

const VALID_IDS = ['fangtang', 'shuyuan', 'ziyang', 'shecang']

function makeProgress(overrides: Partial<UserProgress> = {}): UserProgress {
  return { ...createDefaultProgress(), ...overrides }
}

describe('isValidBlessing', () => {
  it('合法祝语返回 true', () => {
    expect(isValidBlessing('明理笃行')).toBe(true)
    expect(isValidBlessing('知行相济')).toBe(true)
  })

  it('非法或空祝语返回 false', () => {
    expect(isValidBlessing('')).toBe(false)
    expect(isValidBlessing('hacked')).toBe(false)
  })
})

describe('normalizeProgress', () => {
  it('过滤未知章节 id 并去重', () => {
    const out = normalizeProgress(
      makeProgress({ completedChapters: ['fangtang', 'unknown', 'fangtang'] }),
      VALID_IDS
    )
    expect(out.completedChapters).toEqual(['fangtang'])
  })

  it('非法祝语回落到默认值', () => {
    const out = normalizeProgress(makeProgress({ selectedBlessing: 'hacked' }), VALID_IDS)
    expect(out.selectedBlessing).toBe(DEFAULT_BLESSING)
  })

  it('空祝语回落到默认值', () => {
    const out = normalizeProgress(makeProgress({ selectedBlessing: '' }), VALID_IDS)
    expect(out.selectedBlessing).toBe(DEFAULT_BLESSING)
  })

  it('合法祝语保留', () => {
    const out = normalizeProgress(makeProgress({ selectedBlessing: '温润向善' }), VALID_IDS)
    expect(out.selectedBlessing).toBe('温润向善')
  })
})

describe('isValidProgress / isValidSettings', () => {
  it('合法进度通过校验', () => {
    expect(isValidProgress(createDefaultProgress())).toBe(true)
  })

  it('非法进度不通过', () => {
    expect(isValidProgress({})).toBe(false)
    expect(isValidProgress(null)).toBe(false)
  })

  it('设置校验', () => {
    expect(isValidSettings({ sound: false, reduceMotion: false })).toBe(true)
    expect(isValidSettings({ sound: 'yes', reduceMotion: false })).toBe(false)
  })
})
