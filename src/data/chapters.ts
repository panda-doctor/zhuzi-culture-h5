/**
 * 四个文化章节的配置
 * ------------------------------------------------------------------
 * 内容边界（务必遵守）：
 * 1. intro / cultureCard 中的诗句为核验文本，现代解释属于本项目转译；
 * 2. 历史沿革类表述统一标注“以地方志与研究资料核验为准”，见 culturalSources.ts；
 * 3. 不得把本项目原创的情境题、祝语标注为朱熹原话。
 */

export type SceneVariant = 'pond' | 'academy' | 'pavilion' | 'granary'
export type StampMotif = 'ripple' | 'scroll' | 'bamboo' | 'grain'

export interface ChapterConfig {
  id: string
  order: number
  /** 章节名，如：方塘问源 */
  title: string
  /** 眉题，如：第一章 */
  chapterNo: string
  /** 地点正式名称 */
  locationName: string
  /** 主题关键词 */
  theme: string
  /** 地图卡片上的一句话介绍 */
  description: string
  /** 文化导语 80—150 字 */
  intro: string
  /** 互动引导 50—100 字 */
  guide: string
  /** 完成后的文化解读卡 100—180 字 */
  cultureCard: string
  stampName: string
  stampChar: string
  stampMotif: StampMotif
  scene: SceneVariant
  route: string
  /** 地图热点位置（相对地图画布的百分比） */
  hotspot: { x: number; y: number }
  /** 该章内容是否仍待进一步核验 */
  pendingVerify?: boolean
}

export const CHAPTERS: ChapterConfig[] = [
  {
    id: 'fangtang',
    order: 1,
    title: '方塘问源',
    chapterNo: '第一章',
    locationName: '半亩方塘',
    theme: '求知 · 源头活水',
    description: '一池清水映见天地，也映见不断求索的心。',
    intro:
      '五夫里有一方不大的池塘。朱熹曾以《观书有感》写下半亩方塘的清澈，天光与云影在水面来回徘徊。水面之所以清亮，不只因为它安静，更因为总有活水从源头而来。求知的道理常被这样比喻：持续阅读、不断追问，心里的水才不会停在一处。',
    guide:
      '轻点方塘的水面，让涟漪荡开，看看水里映出的诗句。读完三句之后，再回答一个关于“如何求知”的小问题。',
    cultureCard:
      '《观书有感二首·其一》以方塘为喻：“半亩方塘一鉴开，天光云影共徘徊。问渠那得清如许？为有源头活水来。”其中“源头活水”常被理解为持续读书与思考带来的新知。本页把这一意象转化为现代求知情境：诗句为核验文本，情境选项与解释属于本项目的现代转译，并非朱熹原话。',
    stampName: '源头印记',
    stampChar: '源',
    stampMotif: 'ripple',
    scene: 'pond',
    route: '/chapter/fangtang',
    hotspot: { x: 27, y: 30 }
  },
  {
    id: 'shuyuan',
    order: 2,
    title: '书院格物',
    chapterNo: '第二章',
    locationName: '兴贤书院',
    theme: '观察 · 提问 · 求证',
    description: '面对未知，先观察，再提问，继而求证。',
    intro:
      '兴贤书院位于五夫镇兴贤村，是当地重要的教化场所。据地方资料记载，其与朱子讲学传统关系密切，具体沿革仍以地方志与研究资料核验为准。书院中的学习并不止于记诵结论，更强调面对事物时先看一看、再问一问、最后设法证实。',
    guide:
      '下面三张卡片组成一次完整的探究流程。请按你认为合理的顺序依次点选，把它们排成一条从发现到证实的路径。',
    cultureCard:
      '“格物致知”出自《礼记·大学》一系的思想脉络，朱熹对此有系统讨论，强调即物而穷其理。本页把这一观念转译为“观察—提问—求证”的现代学习流程，方便在手机上体验；这一三步排序是本项目的教学化设计，并非朱熹原典规定的固定步骤。书院历史沿革请以地方志与权威资料为准。',
    stampName: '问学印记',
    stampChar: '学',
    stampMotif: 'scroll',
    scene: 'academy',
    route: '/chapter/shuyuan',
    hotspot: { x: 72, y: 45 },
    pendingVerify: true
  },
  {
    id: 'ziyang',
    order: 3,
    title: '紫阳修身',
    chapterNo: '第三章',
    locationName: '紫阳楼',
    theme: '尊重 · 守信 · 自我约束',
    description: '礼不只在典籍之中，也在每一次倾听与守信里。',
    intro:
      '紫阳楼位于五夫镇，与朱熹青少年时期在此生活、求学的经历相关。在朱熹的讨论中，“礼”并不只是仪节形式，也指向日常的敬与让：对人存敬，对事有守，对己有节。把这份分寸放到今天，就是一次认真听完的对话、一句兑现的承诺、一次顾及他人的行动。',
    guide:
      '下面有三道现代生活情境题。每题选择一个你更可能采取的做法，选完会看到对应的说明，没有惩罚性的评判。',
    cultureCard:
      '“修身”是朱子学的重要议题，强调在日常言行中约束与涵养自己。本页的三道情境题全部为本项目原创的现代生活设计，用于讨论尊重、守信与分寸感，不代表朱熹本人的原典案例，也不构成道德评判。涉及“朱子家训”类文本时，须先核验版本与作者归属，本作品不引用来源不明的网络版本。',
    stampName: '修身印记',
    stampChar: '修',
    stampMotif: 'bamboo',
    scene: 'pavilion',
    route: '/chapter/ziyang',
    hotspot: { x: 30, y: 65 }
  },
  {
    id: 'shecang',
    order: 4,
    title: '社仓济人',
    chapterNo: '第四章',
    locationName: '朱子社仓',
    theme: '关怀 · 公平 · 互助',
    description: '一份善意可以汇成一份力量。',
    intro:
      '南宋乾道年间，崇安一带遭遇灾荒，粮价腾贵。据史料记载，朱熹于乾道七年（1171）在五夫里推动设立社仓，以借贷的方式帮助乡里度过青黄不接之时，其后社仓之法渐推及多地。制度的细节与地方沿革，仍应以地方志与研究资料核验为准。',
    guide:
      '下面是一个现代设计的模拟情境：六枚“社仓米筹”要分给三户人家。不同分法会带来不同结果，请先自己判断，再看结果说明。',
    cultureCard:
      '社仓是一种以乡里为单位、在丰年储粮、在荒年借贷赈济的制度设想，朱熹在五夫里推动的实践被视为其代表。本页的三户人家与米筹分配均为现代模拟，不是历史事件复演；结果说明只呈现不同分法的取舍，不作道德高下评判。真实制度内容请以《朱子全书》相关文献与地方志记载核验。',
    stampName: '仁爱印记',
    stampChar: '仁',
    stampMotif: 'grain',
    scene: 'granary',
    route: '/chapter/shecang',
    hotspot: { x: 68, y: 79 },
    pendingVerify: true
  }
]

export const CHAPTER_IDS = CHAPTERS.map((c) => c.id)

export function getChapterById(id: string): ChapterConfig | undefined {
  return CHAPTERS.find((c) => c.id === id)
}

/** 礼笺祝语备选：均为本项目现代设计，不标注为朱熹原句 */
export const BLESSINGS = ['明理笃行', '修身有礼', '温润向善', '好学不倦', '知行相济'] as const

export type Blessing = (typeof BLESSINGS)[number]
