/**
 * 页面语境：由路由推导标题、面包屑与返回目标
 * 桌面顶栏与品牌栏共用，避免两处各写一套映射
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getChapterById } from '@/data/chapters'

export interface PageContext {
  title: string
  crumb: string
  backTarget: string
  showBack: boolean
}

export function usePageContext() {
  const route = useRoute()

  const chapter = computed(() => {
    const id = String(route.params.chapterId ?? '')
    return id ? getChapterById(id) : null
  })

  const context = computed<PageContext>(() => {
    if (chapter.value) {
      return {
        // 页面主标题 = 章节名（如「方塘问源」），场景名作为插画标签，避免两个同级标题竞争
        title: chapter.value.title,
        crumb: `${chapter.value.chapterNo} · ${chapter.value.theme}`,
        backTarget: '/explore',
        showBack: true
      }
    }
    if (route.path.startsWith('/explore')) {
      return { title: '五夫寻礼图', crumb: '寻礼之图', backTarget: '/', showBack: true }
    }
    if (route.path.startsWith('/ceremony')) {
      return { title: '数字开笔礼', crumb: '四印相聚 · 落印成礼', backTarget: '/explore', showBack: true }
    }
    if (route.path.startsWith('/result')) {
      return { title: '清源礼笺', crumb: '礼成 · 留笺', backTarget: '/ceremony', showBack: true }
    }
    return { title: '一方清塘 · 礼行五夫', crumb: '武夷山朱子文创设计大赛 · 数字文创', backTarget: '/', showBack: false }
  })

  return {
    chapter,
    title: computed(() => context.value.title),
    crumb: computed(() => context.value.crumb),
    backTarget: computed(() => context.value.backTarget),
    showBack: computed(() => context.value.showBack)
  }
}
