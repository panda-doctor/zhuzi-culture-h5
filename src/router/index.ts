import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { useProgressStore } from '@/stores/progress'
import { showToast } from '@/composables/useToast'

/**
 * 使用 hash 路由：
 * 1) 静态托管（含 GitHub Pages、普通虚拟主机子目录）无需额外 rewrite 规则；
 * 2) 二维码扫码进入后刷新仍能定位到具体页面，降低现场演示风险。
 */
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/explore',
      name: 'explore',
      component: () => import('@/views/ExploreView.vue')
    },
    {
      path: '/chapter/:chapterId',
      name: 'chapter',
      component: () => import('@/views/ChapterView.vue')
    },
    {
      path: '/ceremony',
      name: 'ceremony',
      component: () => import('@/views/CeremonyView.vue')
    },
    {
      path: '/result',
      name: 'result',
      component: () => import('@/views/ResultView.vue')
    },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior() {
    return { top: 0, behavior: 'auto' }
  }
})

router.beforeEach((to) => {
  const progress = useProgressStore()

  // 四章未完成时不能进入最终仪式（F-10）
  if (to.name === 'ceremony' && !progress.allCompleted) {
    showToast('还需完成剩下的探索，才能开启数字开笔礼')
    return { name: 'explore' }
  }

  // 未完成仪式不能直接查看礼笺
  if (to.name === 'result' && !progress.ceremonyCompleted) {
    if (progress.allCompleted) {
      showToast('请先完成数字开笔礼')
      return { name: 'ceremony' }
    }
    showToast('四段探索尚未完成')
    return { name: 'explore' }
  }

  return true
})

export default router
