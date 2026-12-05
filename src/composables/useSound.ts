import { useSettingsStore } from '@/stores/settings'
import { playTone, type ToneKind } from '@/utils/audio'

/** 统一入口：只有用户在设置中开启声音后才会发声 */
export function useSound() {
  const settings = useSettingsStore()
  return (kind: ToneKind = 'tap') => playTone(kind, settings.soundEnabled)
}
