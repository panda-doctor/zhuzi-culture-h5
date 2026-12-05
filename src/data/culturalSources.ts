/**
 * 文化内容与素材来源登记表（对应《实施计划》4.4 内容审核表）
 * ------------------------------------------------------------------
 * 说明：
 * 1. 本项目为比赛原型，凡标注“待核验”的条目须在正式提交前，
 *    依据纸质文献、地方志或权威机构资料逐条复核并补齐页码；
 * 2. 不引用来源不明的网络转载文本，尤其不以网络版本确定
 *    “朱子家训”一类文本的作者归属；
 * 3. 状态说明：待核验 = 尚未完成正式复核；已核验 = 本项目原创或已比对；
 *    需修改 = 现有表述存在风险，提交前必须调整。
 */

export type ContentType = '史实' | '引文' | '解释' | '原创'
export type VerifyStatus = '待核验' | '已核验' | '需修改'
export type AssetRights = '自有原创' | '授权' | '可合法使用' | '待确认' | '不适用'

export interface CulturalSource {
  id: string
  title: string
  /** 用于 H5 的正文或使用说明 */
  content: string
  type: ContentType
  sourceName: string
  /** 链接或页码；未完成复核时写“待补” */
  citation: string
  status: VerifyStatus
  rights: AssetRights
  /** 出现位置 */
  usedIn: string
  note?: string
}

export const CULTURAL_SOURCES: CulturalSource[] = [
  {
    id: 'CULT-001',
    title: '《观书有感二首·其一》诗句文本',
    content:
      '半亩方塘一鉴开，天光云影共徘徊。问渠那得清如许？为有源头活水来。',
    type: '引文',
    sourceName: '《晦庵先生朱文公文集》通行点校本（具体卷次与页码待补）',
    citation: '待补：需核对纸本点校本卷次、页码；“那得”一作“哪得”',
    status: '待核验',
    rights: '不适用',
    usedIn: '第一章 方塘问源'
  },
  {
    id: 'CULT-002',
    title: '“源头活水”的常见理解',
    content:
      '以方塘之清比喻持续读书思考带来的新知，属后世常见解读，本项目据此转译为现代求知情境。',
    type: '解释',
    sourceName: '本项目整理（参考常见注本释义，版本待核验）',
    citation: '待补',
    status: '待核验',
    rights: '不适用',
    usedIn: '第一章 完成页解读卡'
  },
  {
    id: 'CULT-003',
    title: '朱熹与五夫里',
    content:
      '朱熹少年时期随父迁居崇安五夫里，在此生活、求学，五夫成为其重要的成长之地。',
    type: '史实',
    sourceName: '朱熹年谱、地方志相关记载（版本待核验）',
    citation: '待补：建议核对年谱所记迁居年份与地点',
    status: '待核验',
    rights: '不适用',
    usedIn: '第一章、第三章导语'
  },
  {
    id: 'CULT-004',
    title: '兴贤书院名称与位置',
    content: '兴贤书院位于武夷山市五夫镇兴贤村，为当地重要教化场所。',
    type: '史实',
    sourceName: '武夷山市地方志、文旅主管部门公开资料',
    citation: '待补：需以正式出版物或政府网站原文复核',
    status: '待核验',
    rights: '不适用',
    usedIn: '第二章 书院格物'
  },
  {
    id: 'CULT-005',
    title: '兴贤书院与朱子讲学传统',
    content:
      '据地方资料记载，兴贤书院与朱子讲学传统关系密切；本项目表述保留“据地方资料记载”限定语。',
    type: '史实',
    sourceName: '地方文史资料（待补具体文献）',
    citation: '待补',
    status: '需修改',
    rights: '不适用',
    usedIn: '第二章 导语',
    note: '提交前须以权威史料确认书院沿革，避免把“讲学之地”写成确定史实。'
  },
  {
    id: 'CULT-006',
    title: '紫阳楼位置与沿革',
    content:
      '紫阳楼位于武夷山市五夫镇，与朱熹青少年时期在此生活、求学相关。',
    type: '史实',
    sourceName: '地方志与文旅公开资料（待补具体文献）',
    citation: '待补',
    status: '待核验',
    rights: '不适用',
    usedIn: '第三章 紫阳修身'
  },
  {
    id: 'CULT-007',
    title: '朱子社仓创设时间',
    content:
      '南宋乾道年间崇安一带遭遇灾荒，朱熹于乾道七年（1171）在五夫里推动设立社仓。',
    type: '史实',
    sourceName: '朱熹年谱、社仓记一类文献（版本待核验）',
    citation: '待补：需核对创设年份与名称',
    status: '待核验',
    rights: '不适用',
    usedIn: '第四章 社仓济人'
  },
  {
    id: 'CULT-008',
    title: '社仓制度的基本设想',
    content:
      '以乡里为单位，丰年储粮、荒年借贷赈济，并由乡里共同参与管理。',
    type: '解释',
    sourceName: '本项目据常见研究综述整理',
    citation: '待补',
    status: '待核验',
    rights: '不适用',
    usedIn: '第四章 完成页解读卡'
  },
  {
    id: 'CULT-009',
    title: '“格物致知”与朱熹的讨论',
    content:
      '“格物致知”出自《礼记·大学》一系脉络，朱熹对此有系统讨论，强调即物而穷其理。',
    type: '解释',
    sourceName: '《大学章句》相关讨论（版本与页码待补）',
    citation: '待补',
    status: '待核验',
    rights: '不适用',
    usedIn: '第二章 完成页解读卡'
  },
  {
    id: 'CULT-010',
    title: '“朱子家训”文本与作者归属',
    content:
      '网络流传的“朱子家训”存在多种版本与作者归属问题，本项目不引用任何未核验文本。',
    type: '史实',
    sourceName: '待核验：须比对权威整理本与相关研究',
    citation: '待补',
    status: '需修改',
    rights: '不适用',
    usedIn: '全站：不引用',
    note: '若后续需要引用，必须先确认版本、作者与出处，不得使用网络转载版本。'
  },
  {
    id: 'CULT-011',
    title: '数字开笔礼互动设计',
    content:
      '四枚印记汇聚、落印、择祝语等流程为本项目原创的数字仪式设计，不是对某一历史开笔礼的复原。',
    type: '原创',
    sourceName: '本项目设计',
    citation: '本项目原创',
    status: '已核验',
    rights: '自有原创',
    usedIn: '最终仪式'
  },
  {
    id: 'CULT-012',
    title: '现代情境题与礼笺祝语',
    content:
      '修身情境三题、社仓模拟分配、五条祝语（明理笃行、修身有礼、温润向善、好学不倦、知行相济）均为本项目原创现代文案。',
    type: '原创',
    sourceName: '本项目设计',
    citation: '本项目原创',
    status: '已核验',
    rights: '自有原创',
    usedIn: '第三章、第四章、成果礼笺',
    note: '不标注为朱熹原句，不宣称是历史案例。'
  },
  {
    id: 'ASSET-001',
    title: '场景插画（首页山水、方塘、书院、紫阳楼、社仓、地图）',
    content: '全部由本项目使用 SVG 与 CSS 手工绘制，不含第三方图片素材。',
    type: '原创',
    sourceName: '本项目绘制',
    citation: '本项目原创',
    status: '已核验',
    rights: '自有原创',
    usedIn: '首页、地图、章节场景、礼笺'
  },
  {
    id: 'ASSET-002',
    title: '四枚文化印记图案',
    content: '印章图形与字形组合为原创设计。',
    type: '原创',
    sourceName: '本项目绘制',
    citation: '本项目原创',
    status: '已核验',
    rights: '自有原创',
    usedIn: '地图、章节完成页、仪式、礼笺'
  },
  {
    id: 'ASSET-003',
    title: '字体使用',
    content:
      '标题使用系统宋体/衬线字体族（Songti SC、STSong、SimSun 等），正文使用系统无衬线字体，不加载外部字体文件。',
    type: '原创',
    sourceName: '操作系统内置字体',
    citation: '不适用',
    status: '已核验',
    rights: '可合法使用',
    usedIn: '全站',
    note: '避免外部字体授权与加载体积问题；不同设备的宋体字形会有差异。'
  },
  {
    id: 'ASSET-004',
    title: '音效',
    content:
      '页面提示音由 Web Audio API 实时合成，不使用音频文件，音量为轻提示级别，默认关闭、需用户主动开启。',
    type: '原创',
    sourceName: '本项目合成',
    citation: '本项目原创',
    status: '已核验',
    rights: '自有原创',
    usedIn: '全站轻提示音'
  }
]

export function getSourcesByIds(ids: string[]): CulturalSource[] {
  return CULTURAL_SOURCES.filter((s) => ids.includes(s.id))
}

export const STATUS_TONE: Record<VerifyStatus, string> = {
  待核验: '待核验',
  已核验: '已核验',
  需修改: '需修改'
}
