import { describe, it, expect } from 'vitest'
import { buildGranaryResult } from './questions'

describe('buildGranaryResult', () => {
  it('三家都有米筹且两家满需时给出「兼顾」结论', () => {
    const r = buildGranaryResult({ jia: 3, yi: 2, bing: 1 })
    expect(r.headline).toBe('一次兼顾急难与长远的分配')
  })

  it('三家都有米筹但仅一家满需时给出「三家都得到了照应」', () => {
    const r = buildGranaryResult({ jia: 2, yi: 1, bing: 3 })
    expect(r.headline).toBe('三家都得到了照应')
  })

  it('有一家未分到时给出「集中照顾了一部分人」', () => {
    const r = buildGranaryResult({ jia: 3, yi: 2, bing: 0 })
    expect(r.headline).toBe('集中照顾了一部分人')
  })

  it('两家未分到时给出「把米筹押在了一处」', () => {
    const r = buildGranaryResult({ jia: 6, yi: 0, bing: 0 })
    expect(r.headline).toBe('把米筹押在了一处')
  })

  it('陈家未分到时给出风险提示', () => {
    const r = buildGranaryResult({ jia: 0, yi: 2, bing: 4 })
    expect(r.points.some((p) => p.includes('风险最高'))).toBe(true)
  })

  it('返回 points 与 closing 非空', () => {
    const r = buildGranaryResult({ jia: 3, yi: 2, bing: 1 })
    expect(r.points.length).toBeGreaterThan(0)
    expect(r.closing.length).toBeGreaterThan(0)
  })
})
