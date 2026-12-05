/**
 * 四章互动数据
 * ------------------------------------------------------------------
 * 所有情境题、排序流程、资源分配均为本项目的现代设计，
 * 不宣称是朱熹原典内容或历史事件复演。
 */

/* ============ 第一章：方塘问源 ============ */

export interface PoemLine {
  id: number
  text: string
  gloss: string
}

/** 诗句文本依据《观书有感二首·其一》通行版本；“那得”一作“哪得” */
export const POND_LINES: PoemLine[] = [
  {
    id: 1,
    text: '半亩方塘一鉴开，',
    gloss: '鉴：镜子。方塘像一面刚打开的清镜。'
  },
  {
    id: 2,
    text: '天光云影共徘徊。',
    gloss: '天光与云影一同落在水面，来回移动。'
  },
  {
    id: 3,
    text: '问渠那得清如许？\n为有源头活水来。',
    gloss: '渠：它，指方塘。为何这样清澈？因为源头不断有活水流来。'
  }
]

export interface Choice {
  id: string
  label: string
  feedback: string
  /** 是否为更接近主题的做法（不同选项均有解释，不作羞辱性评判） */
  best?: boolean
}

export const POND_QUESTION = {
  question: '面对一个一时想不明白的问题，哪种做法更接近“源头活水”？',
  options: [
    {
      id: 'a',
      label: '先背下答案，遇到同类问题直接套用',
      feedback: '记住结论能应急。但结论换一个情境就未必适用，水面容易重新变得浑浊。'
    },
    {
      id: 'b',
      label: '回看资料、向人请教，再自己试着验证一次',
      feedback: '答案不是终点。回看、请教、验证，让新的理解不断流进来，这才是“源头活水”。',
      best: true
    },
    {
      id: 'c',
      label: '先放下不管，等别人给出定论',
      feedback: '等待定论可以省力。但把判断完全交给别人，心里那方塘水就少了一次自己流动的机会。'
    }
  ] as Choice[]
}

/* ============ 第二章：书院格物 ============ */

export interface SortStep {
  id: string
  title: string
  char: string
  desc: string
}

/** 正确顺序即数组顺序：观察 → 提问 → 求证 */
export const ACADEMY_STEPS: SortStep[] = [
  { id: 'observe', title: '观察', char: '观', desc: '先留意事物与现象本身，不急着下结论。' },
  { id: 'ask', title: '提问', char: '问', desc: '找出让你困惑的地方，把它变成一个清楚的问题。' },
  { id: 'verify', title: '求证', char: '证', desc: '查阅资料、比较不同说法，再动手验证一次。' }
]

export const ACADEMY_HINT_WRONG = '顺序还可以再调整：先看清有什么，再问为什么，最后去确认。'
export const ACADEMY_HINT_REPEAT = '同一处顺序似乎反了：求证应该放在最后一步。'

/* ============ 第三章：紫阳修身 ============ */

export interface Scenario {
  id: string
  title: string
  question: string
  options: Choice[]
}

export const SCENARIOS: Scenario[] = [
  {
    id: 's1',
    title: '情境一 · 倾听',
    question: '家人正在认真表达意见，你同时收到一条手机消息。怎样的回应更显尊重？',
    options: [
      {
        id: 'a',
        label: '先放下手机，等家人说完再回应',
        feedback: '把注意力完整地交给对方，是最直接的尊重。消息可以稍后再看。',
        best: true
      },
      {
        id: 'b',
        label: '一边听一边快速回消息，两头都顾',
        feedback: '看似两头都在，对方却会察觉到注意力被分走。若确有急事，不妨说明一句，约一个具体的时间再谈。'
      },
      {
        id: 'c',
        label: '直接说明现在有事，稍后再聊',
        feedback: '坦白说明也是一种尊重。关键在语气与时间约定要具体，避免让对方觉得被敷衍。'
      }
    ]
  },
  {
    id: 's2',
    title: '情境二 · 守信',
    question: '你答应帮朋友一件事，却临时遇到困难。此时怎样处理更体现守信？',
    options: [
      {
        id: 'a',
        label: '第一时间说明情况，并给出可行的新方案',
        feedback: '守信不等于硬撑到底。及时说明、给出替代方案，让对方的安排不被耽误。',
        best: true
      },
      {
        id: 'b',
        label: '先拖一拖，希望问题自己解决',
        feedback: '拖到最后才说明，对方往往已没有调整的余地。越早沟通，损失越小。'
      },
      {
        id: 'c',
        label: '勉强答应，先应下来再说',
        feedback: '承诺超出能力时，兑现的概率会下降。先估量再答应，是对彼此时间的尊重。'
      }
    ]
  },
  {
    id: 's3',
    title: '情境三 · 分寸',
    question: '公共空间里有人明显需要帮助，你可以采取哪种行动？',
    options: [
      {
        id: 'a',
        label: '先询问对方是否需要帮助，再按其意愿行动',
        feedback: '询问让帮助变成“对方需要的样子”，既伸出手，也保留对方的自主。',
        best: true
      },
      {
        id: 'b',
        label: '直接上手，按自己的判断处理',
        feedback: '好意也需分寸。未经询问的介入，有时会让对方不适，甚至带来风险。'
      },
      {
        id: 'c',
        label: '担心尴尬，快步离开',
        feedback: '顾虑可以理解。至少可以告知现场工作人员，或在不远处留意是否需要协助。'
      }
    ]
  }
]

export const CULTIVATION_SUMMARY =
  '礼不在典籍的高处，而在具体的分寸里：听见别人把话说完，答应的事尽力兑现，伸手之前先问一句。三次选择没有打分，重要的是把这份分寸带到明天真正发生的场景里。'

/* ============ 第四章：社仓济人 ============ */

export interface Household {
  id: string
  name: string
  /** 需求权重：需要的米筹数 */
  need: number
  /** 卡片上的困境摘要 */
  brief: string
  story: string
}

export const GRANARY_TOKENS = 6

export const HOUSEHOLDS: Household[] = [
  {
    id: 'jia',
    name: '陈家',
    need: 3,
    brief: '断粮三日',
    story: '三口之家，储粮已尽，家中尚有幼童。'
  },
  {
    id: 'yi',
    name: '翁媪',
    need: 2,
    brief: '行动不便',
    story: '两位老人独居，行动不便，米缸见底。'
  },
  {
    id: 'bing',
    name: '林户',
    need: 2,
    brief: '尚缺种子',
    story: '家中有劳力，眼下尚可支撑，但缺来年种子。'
  }
]

export interface GranaryResult {
  headline: string
  points: string[]
  closing: string
}

/** 根据分配结果生成不评价道德高下、但说明取舍的结果解读 */
export function buildGranaryResult(allocation: Record<string, number>): GranaryResult {
  const get = (id: string) => allocation[id] ?? 0
  const coverage = (h: Household) => Math.min(get(h.id), h.need) / h.need

  const empty = HOUSEHOLDS.filter((h) => get(h.id) === 0)
  const full = HOUSEHOLDS.filter((h) => get(h.id) >= h.need)
  const coveredRatio =
    HOUSEHOLDS.reduce((sum, h) => sum + coverage(h), 0) / HOUSEHOLDS.length

  let headline: string
  if (empty.length === 0 && full.length >= 2) {
    headline = '一次兼顾急难与长远的分配'
  } else if (empty.length === 0) {
    headline = '三家都得到了照应'
  } else if (empty.length === 1) {
    headline = '集中照顾了一部分人'
  } else {
    headline = '把米筹押在了一处'
  }

  const points: string[] = []

  if (get('jia') >= 3) {
    points.push('陈家断粮已三日，三枚米筹基本补上了最急的缺口。')
  } else if (get('jia') > 0) {
    points.push('陈家只得到部分接济，短期餐食仍有缺口，可能需要邻里再帮一把。')
  } else {
    points.push('陈家最急，却未得到米筹；这样的分法在真实情境里风险最高。')
  }

  if (get('yi') > 0) {
    points.push('行动不便的老人获得接济，少了自行筹粮的困难。')
  } else {
    points.push('翁媪没有分到米筹，独居老人自行筹粮最为吃力。')
  }

  if (get('bing') > 0) {
    points.push('为林户留下种子，来年的收成有了着落，属于对长远的照应。')
  } else {
    points.push('林户未得米筹，来年种子无着，眼前尚可支撑但后续更紧。')
  }

  if (coveredRatio === 1) {
    points.push('六枚米筹正好覆盖三家所需，但这样的好运气在真实灾年并不常有。')
  } else {
    points.push('米筹少于总需求，取舍无法避免；公开的标准比临时的心情更能让人接受。')
  }

  return {
    headline,
    points,
    closing:
      '如果把规则事先讲清楚——先救急难、再顾老弱、同时留住来年的种子——分配会更容易被理解。这也是社仓类制度真正困难的地方。'
  }
}
