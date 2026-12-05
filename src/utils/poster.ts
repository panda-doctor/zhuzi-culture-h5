/**
 * 清源礼笺海报生成
 * ------------------------------------------------------------------
 * 技术选择说明：
 * 未使用 html2canvas，而是用原生 Canvas 2D 逐层绘制。
 * 原因：HTML 导出方案依赖 DOM 样式还原、跨域图片与字体加载，在微信内置浏览器
 * 与部分 iOS 版本上失败率较高；Canvas 方案无跨域资源、无外部字体依赖，
 * 导出结果与设备字体渲染一致，更适合比赛现场演示的稳定要求。
 */
import { CHAPTERS } from '@/data/chapters'

const W = 750
const H = 1200

const COLOR = {
  paper: '#F4F0E5',
  paperLight: '#FAF7EF',
  bamboo: '#A8C4B1',
  inkgreen: '#36594B',
  inkgreenDeep: '#274036',
  cinnabar: '#B75C43',
  gold: '#B49A68',
  ink: '#3D403B',
  inkSoft: '#6B6E67',
  inkFaint: '#93968D'
}

const FONT_TITLE = '"Songti SC", "STSong", "Noto Serif SC", "SimSun", serif'
const FONT_BODY =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif'

export interface PosterOptions {
  blessing: string
  date?: Date
}

export type PosterResult =
  | { ok: true; dataUrl: string; fileName: string }
  | { ok: false; reason: string }

/* ---------------- 绘制辅助 ---------------- */

function measureSpaced(ctx: CanvasRenderingContext2D, text: string, spacing: number): number {
  let width = 0
  for (const ch of text) {
    width += ctx.measureText(ch).width + spacing
  }
  return Math.max(0, width - spacing)
}

function drawSpaced(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  spacing: number
) {
  ctx.save()
  // 逐字绘制：必须左对齐，否则每个字会被再次居中导致整体左移
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  const total = measureSpaced(ctx, text, spacing)
  let x = centerX - total / 2
  for (const ch of text) {
    ctx.fillText(ch, x, y)
    x += ctx.measureText(ch).width + spacing
  }
  ctx.restore()
}

function drawPaperTexture(ctx: CanvasRenderingContext2D) {
  ctx.save()
  for (let i = 0; i < 2600; i += 1) {
    const x = Math.random() * W
    const y = Math.random() * H
    ctx.fillStyle = 'rgba(61, 64, 59, 0.028)'
    ctx.fillRect(x, y, 1.4, 1.4)
  }
  ctx.restore()
}

function drawFrame(ctx: CanvasRenderingContext2D) {
  ctx.save()
  ctx.strokeStyle = COLOR.gold
  ctx.lineWidth = 2
  ctx.globalAlpha = 0.55
  ctx.strokeRect(36, 36, W - 72, H - 72)

  ctx.globalAlpha = 0.28
  ctx.lineWidth = 1
  ctx.strokeRect(48, 48, W - 96, H - 96)

  // 四角短线装饰
  ctx.globalAlpha = 0.5
  ctx.lineWidth = 2.5
  const arm = 26
  const corners: Array<[number, number, number, number]> = [
    [36, 36, 1, 1],
    [W - 36, 36, -1, 1],
    [36, H - 36, 1, -1],
    [W - 36, H - 36, -1, -1]
  ]
  for (const [x, y, dx, dy] of corners) {
    ctx.beginPath()
    ctx.moveTo(x, y + dy * arm)
    ctx.lineTo(x, y)
    ctx.lineTo(x + dx * arm, y)
    ctx.stroke()
  }
  ctx.restore()
}

function drawMountains(ctx: CanvasRenderingContext2D) {
  ctx.save()

  // 远山：主峰更高，形成层叠的山水关系
  ctx.beginPath()
  ctx.moveTo(0, 638)
  ctx.lineTo(0, 470)
  ctx.bezierCurveTo(60, 420, 105, 468, 150, 392)
  ctx.bezierCurveTo(180, 344, 214, 372, 248, 414)
  ctx.bezierCurveTo(284, 456, 308, 400, 344, 372)
  ctx.bezierCurveTo(392, 332, 428, 396, 470, 426)
  ctx.bezierCurveTo(520, 458, 556, 396, 600, 372)
  ctx.bezierCurveTo(652, 342, 700, 404, 750, 422)
  ctx.lineTo(750, 638)
  ctx.closePath()
  ctx.fillStyle = 'rgba(168, 196, 177, 0.4)'
  ctx.fill()

  // 中景
  ctx.beginPath()
  ctx.moveTo(0, 638)
  ctx.lineTo(0, 556)
  ctx.bezierCurveTo(50, 512, 96, 548, 146, 508)
  ctx.bezierCurveTo(196, 470, 236, 514, 286, 538)
  ctx.bezierCurveTo(336, 562, 372, 496, 424, 470)
  ctx.bezierCurveTo(470, 448, 516, 502, 566, 522)
  ctx.bezierCurveTo(616, 542, 700, 500, 750, 514)
  ctx.lineTo(750, 638)
  ctx.closePath()
  ctx.fillStyle = 'rgba(140, 176, 158, 0.52)'
  ctx.fill()

  // 近景山脊
  ctx.beginPath()
  ctx.moveTo(0, 638)
  ctx.lineTo(0, 600)
  ctx.bezierCurveTo(70, 580, 130, 614, 190, 598)
  ctx.bezierCurveTo(250, 582, 300, 616, 356, 606)
  ctx.bezierCurveTo(420, 594, 480, 620, 540, 602)
  ctx.bezierCurveTo(600, 584, 680, 612, 750, 594)
  ctx.lineTo(750, 638)
  ctx.closePath()
  ctx.fillStyle = 'rgba(54, 89, 75, 0.24)'
  ctx.fill()

  // 山体皴线：少量引导线，避免纯色块
  ctx.save()
  ctx.strokeStyle = 'rgba(54, 89, 75, 0.11)'
  ctx.lineWidth = 1.4
  const strokes: Array<[number, number, number, number]> = [
    [214, 392, 200, 470],
    [236, 420, 250, 478],
    [352, 380, 340, 462],
    [470, 430, 486, 486],
    [604, 380, 590, 462]
  ]
  for (const [x1, y1, x2, y2] of strokes) {
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
  }
  ctx.restore()

  // 云雾
  ctx.globalAlpha = 0.55
  const mists: Array<[number, number, number]> = [
    [500, 460, 0.4],
    [556, 560, 0.3],
    [604, 380, 0.22]
  ]
  for (const [y, w, alpha] of mists) {
    const grd = ctx.createLinearGradient(0, y - 14, 0, y + 14)
    grd.addColorStop(0, 'rgba(250, 247, 239, 0)')
    grd.addColorStop(0.5, `rgba(250, 247, 239, ${alpha})`)
    grd.addColorStop(1, 'rgba(250, 247, 239, 0)')
    ctx.fillStyle = grd
    ctx.fillRect(375 - w / 2, y - 14, w, 28)
  }
  ctx.restore()
}

function drawPavilion(ctx: CanvasRenderingContext2D, cx: number, baseY: number, s: number) {
  ctx.save()
  ctx.fillStyle = 'rgba(54, 89, 75, 0.3)'
  ctx.strokeStyle = 'rgba(54, 89, 75, 0.42)'
  ctx.lineWidth = 1.6 * s

  // 屋顶
  ctx.beginPath()
  ctx.moveTo(cx - 48 * s, baseY - 22 * s)
  ctx.quadraticCurveTo(cx - 22 * s, baseY - 40 * s, cx, baseY - 46 * s)
  ctx.quadraticCurveTo(cx + 22 * s, baseY - 40 * s, cx + 48 * s, baseY - 22 * s)
  ctx.quadraticCurveTo(cx + 30 * s, baseY - 17 * s, cx, baseY - 20 * s)
  ctx.quadraticCurveTo(cx - 30 * s, baseY - 17 * s, cx - 48 * s, baseY - 22 * s)
  ctx.closePath()
  ctx.fill()

  // 檐柱
  ctx.beginPath()
  ctx.moveTo(cx - 30 * s, baseY - 21 * s)
  ctx.lineTo(cx - 30 * s, baseY)
  ctx.moveTo(cx + 30 * s, baseY - 21 * s)
  ctx.lineTo(cx + 30 * s, baseY)
  ctx.moveTo(cx, baseY - 20 * s)
  ctx.lineTo(cx, baseY)
  ctx.stroke()

  // 台基
  ctx.beginPath()
  ctx.moveTo(cx - 40 * s, baseY)
  ctx.lineTo(cx + 40 * s, baseY)
  ctx.stroke()
  ctx.restore()
}

function drawPond(ctx: CanvasRenderingContext2D) {
  ctx.save()

  // 水面：以略带波动的岸线覆盖山脚，避免直线硬边
  ctx.beginPath()
  ctx.moveTo(0, 646)
  ctx.bezierCurveTo(140, 634, 250, 652, 375, 644)
  ctx.bezierCurveTo(505, 636, 620, 650, 750, 640)
  ctx.lineTo(750, 720)
  ctx.lineTo(0, 720)
  ctx.closePath()
  const shore = ctx.createLinearGradient(0, 634, 0, 714)
  shore.addColorStop(0, 'rgba(222, 233, 224, 0.98)')
  shore.addColorStop(0.5, 'rgba(230, 237, 229, 0.88)')
  shore.addColorStop(1, 'rgba(244, 240, 229, 0)')
  ctx.fillStyle = shore
  ctx.fill()

  // 涟漪
  ctx.strokeStyle = 'rgba(250, 247, 239, 0.8)'
  ctx.lineWidth = 1.8
  ctx.lineCap = 'round'
  const ripples: Array<[number, number, number]> = [
    [375, 662, 132],
    [420, 678, 96],
    [330, 692, 74]
  ]
  for (const [cx, y, halfW] of ripples) {
    ctx.beginPath()
    ctx.moveTo(cx - halfW, y)
    ctx.quadraticCurveTo(cx, y + 7, cx + halfW, y)
    ctx.stroke()
  }

  // 塘岸
  ctx.strokeStyle = 'rgba(180, 154, 104, 0.42)'
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.ellipse(375, 670, 232, 16, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.ellipse(375, 672, 150, 10, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}

function drawStamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  char: string
): void {
  ctx.save()
  ctx.translate(cx, cy)

  ctx.beginPath()
  ctx.arc(0, 0, 48, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(183, 92, 67, 0.06)'
  ctx.fill()

  ctx.strokeStyle = 'rgba(183, 92, 67, 0.88)'
  ctx.lineWidth = 2.6
  ctx.beginPath()
  ctx.arc(0, 0, 47, 0, Math.PI * 2)
  ctx.stroke()

  ctx.globalAlpha = 0.4
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(0, 0, 38, 0, Math.PI * 2)
  ctx.stroke()

  ctx.globalAlpha = 1
  ctx.fillStyle = COLOR.cinnabar
  ctx.font = `600 34px ${FONT_TITLE}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(char, 0, 2)
  ctx.restore()
}

function drawSeal(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, char: string) {
  ctx.save()
  ctx.translate(x + size / 2, y + size / 2)
  ctx.rotate((-5 * Math.PI) / 180)
  ctx.strokeStyle = 'rgba(183, 92, 67, 0.85)'
  ctx.lineWidth = 3
  ctx.strokeRect(-size / 2, -size / 2, size, size)
  ctx.fillStyle = COLOR.cinnabar
  ctx.font = `600 ${Math.round(size * 0.52)}px ${FONT_TITLE}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(char, 0, 2)
  ctx.restore()
}

function formatDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/* ---------------- 主渲染 ---------------- */

export function renderPoster(options: PosterOptions): PosterResult {
  try {
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')
    if (!ctx) return { ok: false, reason: '当前浏览器不支持画布绘制' }

    // 纸底
    ctx.fillStyle = COLOR.paper
    ctx.fillRect(0, 0, W, H)
    drawPaperTexture(ctx)
    drawFrame(ctx)

    // 顶部信息
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = 'rgba(107, 110, 103, 0.8)'
    ctx.font = `400 19px ${FONT_BODY}`
    drawSpaced(ctx, '武夷山朱子文创设计大赛 · 数字文创', 375, 112, 3)

    ctx.fillStyle = COLOR.inkgreenDeep
    ctx.font = `600 48px ${FONT_TITLE}`
    drawSpaced(ctx, '一方清塘·礼行五夫', 375, 176, 2)

    ctx.fillStyle = COLOR.inkSoft
    ctx.font = `400 20px ${FONT_TITLE}`
    drawSpaced(ctx, '穿越千年，与朱子进行一场数字对话', 375, 224, 1)

    // 分隔线 + 中心菱形
    ctx.save()
    ctx.strokeStyle = 'rgba(180, 154, 104, 0.55)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(255, 262)
    ctx.lineTo(495, 262)
    ctx.stroke()
    ctx.fillStyle = 'rgba(180, 154, 104, 0.8)'
    ctx.beginPath()
    ctx.moveTo(375, 257)
    ctx.lineTo(381, 262)
    ctx.lineTo(375, 267)
    ctx.lineTo(369, 262)
    ctx.closePath()
    ctx.fill()
    ctx.restore()

    // 山水场景
    drawMountains(ctx)
    drawPavilion(ctx, 150, 604, 1)
    drawPavilion(ctx, 610, 592, 0.68)
    drawPond(ctx)

    // 清源礼笺题签
    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(180, 154, 104, 0.9)'
    ctx.font = `400 28px ${FONT_TITLE}`
    drawSpaced(ctx, '清源礼笺', 375, 720, 10)

    // 祝语
    ctx.fillStyle = COLOR.inkgreenDeep
    ctx.font = `600 68px ${FONT_TITLE}`
    drawSpaced(ctx, options.blessing || '明理笃行', 375, 782, 12)

    ctx.fillStyle = 'rgba(147, 150, 141, 0.95)'
    ctx.font = `400 16px ${FONT_BODY}`
    drawSpaced(ctx, '本项目现代设计祝语', 375, 826, 2)

    // 分隔线
    ctx.strokeStyle = 'rgba(180, 154, 104, 0.4)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(300, 858)
    ctx.lineTo(450, 858)
    ctx.stroke()

    // 四枚印记
    const stamps = CHAPTERS.map((c) => ({ char: c.stampChar, name: c.stampName }))
    const startX = 375 - ((stamps.length - 1) * 150) / 2
    stamps.forEach((stamp, i) => {
      drawStamp(ctx, startX + i * 150, 918, stamp.char)
      ctx.fillStyle = COLOR.inkSoft
      ctx.font = `400 16px ${FONT_BODY}`
      drawSpaced(ctx, stamp.name, startX + i * 150, 986, 1)
    })

    // 主题句
    ctx.fillStyle = 'rgba(54, 89, 75, 0.9)'
    ctx.font = `400 19px ${FONT_TITLE}`
    drawSpaced(ctx, '四枚印记，四段寻礼', 375, 1042, 3)

    ctx.fillStyle = 'rgba(147, 150, 141, 0.95)'
    ctx.font = `400 15px ${FONT_BODY}`
    drawSpaced(ctx, `${formatDate(options.date ?? new Date())}  ·  五夫山水之间`, 375, 1078, 1)

    ctx.fillStyle = 'rgba(147, 150, 141, 0.8)'
    ctx.font = `400 13px ${FONT_BODY}`
    drawSpaced(ctx, '数字开笔礼 · 本项目原创互动仪式设计', 375, 1110, 1)

    ctx.fillStyle = 'rgba(180, 154, 104, 0.85)'
    ctx.font = `400 12px ${FONT_BODY}`
    drawSpaced(ctx, '长按图片可保存至相册', 375, 1140, 1)

    // 右下角名章
    drawSeal(ctx, 604, 1036, 72, '礼')

    const dataUrl = canvas.toDataURL('image/png')
    const fileName = `一方清塘_清源礼笺_${formatDate(options.date ?? new Date()).replace(/-/g, '')}.png`
    return { ok: true, dataUrl, fileName }
  } catch (error) {
    return {
      ok: false,
      reason: error instanceof Error ? error.message : '海报生成失败'
    }
  }
}

export function isIOS(): boolean {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent
  return /iPad|iPhone|iPod/.test(ua) || (ua.includes('Macintosh') && 'ontouchend' in document)
}

export function isWeChat(): boolean {
  if (typeof navigator === 'undefined') return false
  return /MicroMessenger/i.test(navigator.userAgent)
}

/** 触发下载；返回是否尝试了下载（iOS / 微信内通常无法直接下载，需长按保存） */
export function triggerDownload(dataUrl: string, fileName: string): boolean {
  try {
    const link = document.createElement('a')
    link.href = dataUrl
    link.download = fileName
    link.rel = 'noopener'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    return true
  } catch {
    return false
  }
}
