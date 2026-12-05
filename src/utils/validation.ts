/**
 * 本地数据校验
 * 目的：即使 localStorage 被手工修改、残留旧版本数据或写入中断，
 * 应用也不能崩溃，统一回落到默认进度。
 */

export interface UserProgress {
  version: number
  completedChapters: string[]
  collectedStamps: string[]
  selectedBlessing: string
  ceremonyCompleted: boolean
  posterCreated: boolean
  updatedAt: string
}

export const PROGRESS_VERSION = 1
export const DEFAULT_BLESSING = '明理笃行'

export function createDefaultProgress(): UserProgress {
  return {
    version: PROGRESS_VERSION,
    completedChapters: [],
    collectedStamps: [],
    selectedBlessing: DEFAULT_BLESSING,
    ceremonyCompleted: false,
    posterCreated: false,
    updatedAt: new Date().toISOString()
  }
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

/** 宽松校验：shape 正确即视为可用，多余字段丢弃由调用方整理 */
export function isValidProgress(value: unknown): value is UserProgress {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  return (
    typeof v.version === 'number' &&
    isStringArray(v.completedChapters) &&
    isStringArray(v.collectedStamps) &&
    typeof v.selectedBlessing === 'string' &&
    typeof v.ceremonyCompleted === 'boolean' &&
    typeof v.posterCreated === 'boolean' &&
    typeof v.updatedAt === 'string'
  )
}

/** 把任意合法但可能含脏数据的进度收敛为安全结构 */
export function normalizeProgress(value: UserProgress, validChapterIds: string[]): UserProgress {
  const unique = (arr: string[]) => Array.from(new Set(arr))
  return {
    version: PROGRESS_VERSION,
    completedChapters: unique(value.completedChapters).filter((id) => validChapterIds.includes(id)),
    collectedStamps: unique(value.collectedStamps),
    selectedBlessing: value.selectedBlessing || DEFAULT_BLESSING,
    ceremonyCompleted: Boolean(value.ceremonyCompleted),
    posterCreated: Boolean(value.posterCreated),
    updatedAt: value.updatedAt || new Date().toISOString()
  }
}

export interface AppSettings {
  sound: boolean
  reduceMotion: boolean
}

export const DEFAULT_SETTINGS: AppSettings = {
  sound: false,
  reduceMotion: false
}

export function isValidSettings(value: unknown): value is AppSettings {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  return typeof v.sound === 'boolean' && typeof v.reduceMotion === 'boolean'
}
