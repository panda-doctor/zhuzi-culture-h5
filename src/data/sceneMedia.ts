/**
 * 实景照片注册表
 * ------------------------------------------------------------------
 * 素材策略：
 * 1. 全部照片由作者本人拍摄或取得明确授权后放入 public/images/scenes/；
 * 2. enabled 默认为 false，仓库在无素材状态下照常构建与演示，页面自动回退为手绘插画；
 * 3. 补齐授权信息（credit / license）后再把对应条目的 enabled 改为 true。
 *
 * 建议规格：长边 ≤1600px、单张 ≤200KB、jpg 或 webp、竖幅 4:5 或 3:2。
 */
export type SceneId = 'home' | 'fangtang' | 'shuyuan' | 'ziyang' | 'shecang'

export interface SceneMedia {
  id: SceneId
  /** 相对路径（放在 public/ 下，构建后直接以 /images/... 访问） */
  src: string
  alt: string
  /** 摄影者与拍摄地点 */
  credit: string
  license: '自有' | '授权' | '待补充'
  enabled: boolean
}

const basePath = '/images/scenes'

export const SCENE_MEDIA: Record<SceneId, SceneMedia> = {
  home: {
    id: 'home',
    src: `${basePath}/wufu-panorama.jpg`,
    alt: '五夫镇山水全景',
    credit: '待补充：摄影者 / 拍摄地点',
    license: '待补充',
    enabled: false
  },
  fangtang: {
    id: 'fangtang',
    src: `${basePath}/fangtang.jpg`,
    alt: '半亩方塘实景',
    credit: '待补充：摄影者 / 拍摄地点',
    license: '待补充',
    enabled: false
  },
  shuyuan: {
    id: 'shuyuan',
    src: `${basePath}/xingxian-shuyuan.jpg`,
    alt: '兴贤书院实景',
    credit: '待补充：摄影者 / 拍摄地点',
    license: '待补充',
    enabled: false
  },
  ziyang: {
    id: 'ziyang',
    src: `${basePath}/ziyang-lou.jpg`,
    alt: '紫阳楼实景',
    credit: '待补充：摄影者 / 拍摄地点',
    license: '待补充',
    enabled: false
  },
  shecang: {
    id: 'shecang',
    src: `${basePath}/shecang.jpg`,
    alt: '五夫社仓实景',
    credit: '待补充：摄影者 / 拍摄地点',
    license: '待补充',
    enabled: false
  }
}

/** 取可用照片；未启用时返回 null，调用方回退到插画 */
export function getSceneMedia(id: SceneId): SceneMedia | null {
  const media = SCENE_MEDIA[id]
  return media && media.enabled ? media : null
}
