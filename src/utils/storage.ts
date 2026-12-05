/**
 * 本地存储封装
 * 统一处理：存储不可用（隐私模式/被拦截）、JSON 解析失败、版本不匹配
 */
import {
  createDefaultProgress,
  DEFAULT_SETTINGS,
  isValidProgress,
  isValidSettings,
  PROGRESS_VERSION,
  type AppSettings,
  type UserProgress
} from './validation'

const PROGRESS_KEY = 'zhuzi_h5_progress_v1'
const SETTINGS_KEY = 'zhuzi_h5_settings_v1'

export const STORAGE_KEYS = { PROGRESS_KEY, SETTINGS_KEY }

let storageAvailable: boolean | null = null

export function isStorageAvailable(): boolean {
  if (storageAvailable !== null) return storageAvailable
  try {
    const probe = '__zhuzi_probe__'
    window.localStorage.setItem(probe, '1')
    window.localStorage.removeItem(probe)
    storageAvailable = true
  } catch {
    storageAvailable = false
  }
  return storageAvailable
}

function readRaw(key: string): string | null {
  if (!isStorageAvailable()) return null
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeRaw(key: string, value: string): boolean {
  if (!isStorageAvailable()) return false
  try {
    window.localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}

/* ---------------- 进度 ---------------- */

export function loadProgress(): UserProgress {
  const raw = readRaw(PROGRESS_KEY)
  if (!raw) return createDefaultProgress()

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!isValidProgress(parsed)) return createDefaultProgress()
    // 版本升级占位：后续结构变化在此按 version 迁移
    if (parsed.version !== PROGRESS_VERSION) {
      return { ...createDefaultProgress(), ...parsed, version: PROGRESS_VERSION }
    }
    return parsed
  } catch {
    return createDefaultProgress()
  }
}

export function saveProgress(progress: UserProgress): boolean {
  return writeRaw(PROGRESS_KEY, JSON.stringify(progress))
}

export function clearProgress(): void {
  if (!isStorageAvailable()) return
  try {
    window.localStorage.removeItem(PROGRESS_KEY)
  } catch {
    /* 忽略 */
  }
}

/* ---------------- 偏好设置 ---------------- */

export function loadSettings(): AppSettings {
  const raw = readRaw(SETTINGS_KEY)
  if (!raw) return { ...DEFAULT_SETTINGS }
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!isValidSettings(parsed)) return { ...DEFAULT_SETTINGS }
    return { ...DEFAULT_SETTINGS, ...parsed }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function saveSettings(settings: AppSettings): boolean {
  return writeRaw(SETTINGS_KEY, JSON.stringify(settings))
}
