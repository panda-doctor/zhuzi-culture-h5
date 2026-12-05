/**
 * 轻提示音：使用 Web Audio API 实时合成，不加载音频文件
 * 音量极低，默认关闭，由用户在设置中主动开启。
 */

export type ToneKind = 'tap' | 'success' | 'seal'

let audioCtx: AudioContext | null = null

type AudioContextCtor = typeof AudioContext

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor }
  const Ctor = w.AudioContext ?? w.webkitAudioContext
  if (!Ctor) return null

  if (!audioCtx) {
    try {
      audioCtx = new Ctor()
    } catch {
      return null
    }
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => undefined)
  }
  return audioCtx
}

function pluck(
  ctx: AudioContext,
  freq: number,
  startAt: number,
  duration: number,
  peak: number,
  type: OscillatorType = 'sine'
) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.0001, startAt)
  gain.gain.exponentialRampToValueAtTime(peak, startAt + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(startAt)
  osc.stop(startAt + duration + 0.02)
}

export function playTone(kind: ToneKind, enabled: boolean): void {
  if (!enabled) return
  const ctx = getContext()
  if (!ctx) return
  const now = ctx.currentTime + 0.01

  try {
    if (kind === 'tap') {
      pluck(ctx, 784, now, 0.09, 0.028, 'sine')
    } else if (kind === 'success') {
      pluck(ctx, 587.33, now, 0.16, 0.045, 'sine')
      pluck(ctx, 880, now + 0.1, 0.28, 0.038, 'sine')
      pluck(ctx, 1174.66, now + 0.2, 0.3, 0.022, 'sine')
    } else {
      pluck(ctx, 196, now, 0.22, 0.055, 'triangle')
      pluck(ctx, 98, now + 0.02, 0.3, 0.04, 'sine')
    }
  } catch {
    /* 音频失败不影响交互 */
  }
}
