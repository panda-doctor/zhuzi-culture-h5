<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import SourcesDialog from '@/components/SourcesDialog.vue'
import LandscapeScene from '@/components/art/LandscapeScene.vue'
import ScrollFrame from '@/components/ui/ScrollFrame.vue'
import PhotoPlate from '@/components/ui/PhotoPlate.vue'
import StatBlock from '@/components/ui/StatBlock.vue'
import { CHAPTERS } from '@/data/chapters'
import { useProgressStore } from '@/stores/progress'
import { useSettingsStore } from '@/stores/settings'
import { useSound } from '@/composables/useSound'
import { openMobileNav } from '@/composables/useMobileNav'

const router = useRouter()
const progress = useProgressStore()
const settings = useSettingsStore()
const play = useSound()

const aboutOpen = ref(false)
const sourcesOpen = ref(false)
const entering = ref(false)

const soundLabel = computed(() => (settings.soundEnabled ? '声音已开' : '声音关闭'))

function enterExplore() {
  if (entering.value) return
  play('tap')
  if (settings.reduceMotion) {
    void router.push('/explore')
    return
  }
  entering.value = true
  window.setTimeout(() => {
    void router.push('/explore')
  }, 620)
}

function toggleSound() {
  settings.toggleSound()
  if (!settings.soundEnabled) return
  play('tap')
}
</script>

<template>
  <div class="home">
    <!-- 山水场景（手机端作为整屏背景） -->
    <div class="hero__art" aria-hidden="true">
      <LandscapeScene />
    </div>

    <!-- 移动端抽屉菜单（桌面由品牌栏接管） -->
    <button class="menu" type="button" aria-label="打开菜单" @click="openMobileNav()">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
      </svg>
    </button>

    <!-- 声音开关（桌面由品牌栏接管） -->
    <button class="sound" type="button" :aria-label="soundLabel" @click="toggleSound">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M11 5 6.5 9H3.5v6h3L11 19z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
        <template v-if="settings.soundEnabled">
          <path d="M15 8.5c1.6 1.8 1.6 5.2 0 7M17.8 6c3 3.4 3 8.6 0 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </template>
        <path v-else d="M15.5 9.5 20 14.5M20 9.5l-4.5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
      </svg>
      <span>{{ settings.soundEnabled ? '开' : '关' }}</span>
    </button>

    <!-- 主要内容 -->
    <div class="hero">
      <div class="hero__content">
        <p class="eyebrow hero__eyebrow">武夷山朱子文创设计大赛 · 数字文创</p>

        <h1 class="hero__title">
          <span>一方清塘</span>
          <span class="hero__title-rule" aria-hidden="true"><i /></span>
          <span>礼行五夫</span>
        </h1>

        <p class="hero__sub">穿越千年，与朱子进行一场数字对话</p>
        <p class="hero__lead">
          从半亩方塘出发，在五夫山水之间，<br />寻一份求知之心、修身之道与待人之礼。
        </p>

        <!-- 桌面：三步导览 -->
        <div class="hero__flow">
          <span>寻礼</span>
          <i aria-hidden="true" />
          <span>集印</span>
          <i aria-hidden="true" />
          <span>成笺</span>
        </div>

        <!-- 桌面：数据条 -->
        <div class="hero__stats">
          <StatBlock value="4" unit="处" label="文化场景" :divider="false" />
          <StatBlock value="4" unit="枚" label="主题印记" />
          <StatBlock value="约 5" unit="分钟" label="完整体验" />
        </div>
      </div>

      <!-- 桌面：竖幅画框 -->
      <div class="hero__plate">
        <ScrollFrame :rod="9" :padding="8">
          <PhotoPlate scene="home" ratio="4 / 5" :show-credit="false">
            <LandscapeScene />
          </PhotoPlate>
        </ScrollFrame>
        <p class="hero__plate-cap">五夫山水 · 半亩方塘意象</p>
      </div>

      <div class="hero__foot">
        <button class="btn btn--primary btn--block entry" type="button" @click="enterExplore">
          <span>入塘寻礼</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <div class="hero__links">
          <button type="button" class="link" @click="aboutOpen = true">作品介绍</button>
          <span class="hero__sep" aria-hidden="true" />
          <button type="button" class="link" @click="sourcesOpen = true">内容来源</button>
        </div>

        <button v-if="progress.completedCount > 0" class="resume" type="button" @click="enterExplore">
          已收集 {{ progress.completedCount }} / {{ CHAPTERS.length }} 枚印记 · 继续探索
        </button>
        <p v-else class="hero__tip">进度保存在本机，无需注册登录</p>
      </div>
    </div>

    <!-- 入塘涟漪 -->
    <Transition name="veil">
      <div v-if="entering" class="veil" aria-hidden="true">
        <span class="veil__ring" />
        <span class="veil__ring veil__ring--2" />
        <span class="veil__ring veil__ring--3" />
      </div>
    </Transition>

    <!-- 作品介绍 -->
    <Transition name="sheet">
      <div v-if="aboutOpen" class="sheet" role="dialog" aria-modal="true" @click.self="aboutOpen = false">
        <div class="sheet__panel">
          <div class="sheet__head">
            <div>
              <p class="eyebrow">作 品 介 绍</p>
              <h2 class="sheet__title">一方清塘 · 礼行五夫</h2>
            </div>
            <button class="sheet__close" type="button" aria-label="关闭" @click="aboutOpen = false">×</button>
          </div>

          <div class="sheet__body">
            <p class="t-body">
              这是一款以武夷山五夫朱子文化为主题的移动端 H5 数字文创作品。以半亩方塘为视觉起点，以五夫文化场景为探索线索，围绕“方塘问源、书院格物、紫阳修身、社仓济人”设计四个互动章节。
            </p>
            <p class="t-sm">
              用户通过诗句意象探索、知识排序、生活情境选择和互助主题分配，完成文化体验并收集四枚主题印记，最终参与数字开笔礼，生成专属清源礼笺。
            </p>

            <ul class="about-list">
              <li v-for="chapter in CHAPTERS" :key="chapter.id">
                <span class="about-list__no">{{ chapter.chapterNo }}</span>
                <span class="about-list__title">{{ chapter.title }}</span>
                <span class="about-list__theme">{{ chapter.theme }}</span>
              </li>
            </ul>

            <div class="about-note">
              <p class="t-xs">使用说明</p>
              <p class="t-sm">
                全程约 3–5 分钟，四个章节可自由选择顺序；进度保存在当前浏览器，清除浏览器数据后会丢失。声音默认关闭，可在首页主动开启。本作品不采集姓名、手机号等个人信息；数字开笔礼为原创互动仪式设计，不是历史复原。
              </p>
            </div>

            <button class="btn btn--ghost btn--sm btn--block" type="button" @click="sourcesOpen = true">
              查看内容与素材来源
            </button>
          </div>

          <button class="btn btn--primary btn--block btn--sm" type="button" @click="aboutOpen = false; enterExplore()">
            开始探索
          </button>
        </div>
      </div>
    </Transition>

    <SourcesDialog :open="sourcesOpen" @close="sourcesOpen = false" />
  </div>
</template>

<style scoped>
.home {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  overflow: hidden;
  background:
    radial-gradient(90% 60% at 50% 0%, #faf7ef 0%, rgba(244, 240, 229, 0) 70%),
    var(--paper);
}

.hero__art {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 64%;
  z-index: 0;
}

.hero__art :deep(svg) {
  width: 100%;
  height: 100%;
  display: block;
}

.sound {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 14px);
  right: var(--sp-4);
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 34px;
  padding: 0 12px;
  border-radius: var(--r-full);
  color: var(--inkgreen);
  background: rgba(250, 247, 239, 0.7);
  border: 1px solid rgba(54, 89, 75, 0.18);
  font-size: 11px;
  letter-spacing: 0.1em;
  backdrop-filter: blur(6px);
}

.menu {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 14px);
  left: var(--sp-4);
  z-index: 4;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--r-full);
  color: var(--inkgreen);
  background: rgba(250, 247, 239, 0.7);
  border: 1px solid rgba(54, 89, 75, 0.18);
  backdrop-filter: blur(6px);
}

.hero {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  padding: calc(env(safe-area-inset-top, 0px) + 62px) var(--sp-5)
    calc(env(safe-area-inset-bottom, 0px) + 22px);
}

.hero__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 40px;
}

.hero__eyebrow {
  animation: rise-in 700ms var(--ease-out) both;
}

.hero__title {
  margin-top: var(--sp-5);
  display: flex;
  flex-direction: column;
  font-family: var(--font-title);
  font-size: 44px;
  font-weight: 600;
  line-height: 1.32;
  letter-spacing: 0.18em;
  color: var(--inkgreen-deep);
  animation: rise-in 900ms 80ms var(--ease-out) both;
}

.hero__title-rule {
  display: flex;
  align-items: center;
  height: 26px;
  padding-left: 0.18em;
}

.hero__title-rule i {
  width: 46px;
  height: 1px;
  background: linear-gradient(90deg, var(--gold), rgba(180, 154, 104, 0.1));
  position: relative;
}

.hero__title-rule i::after {
  content: "";
  position: absolute;
  right: -3px;
  top: -2.5px;
  width: 6px;
  height: 6px;
  background: var(--gold);
  transform: rotate(45deg);
  opacity: 0.85;
}

.hero__sub {
  margin-top: var(--sp-5);
  font-family: var(--font-title);
  font-size: 16px;
  letter-spacing: 0.14em;
  color: var(--inkgreen);
  animation: rise-in 900ms 180ms var(--ease-out) both;
}

.hero__lead {
  margin-top: var(--sp-3);
  font-size: 13px;
  line-height: 1.95;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
  animation: rise-in 900ms 260ms var(--ease-out) both;
}

.hero__foot {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  align-items: stretch;
  animation: rise-in 900ms 340ms var(--ease-out) both;
}

.entry {
  height: 52px;
  font-family: var(--font-title);
  font-size: 17px;
  letter-spacing: 0.3em;
}

.hero__links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-2);
}

.link {
  font-size: var(--fs-xs);
  letter-spacing: 0.12em;
  color: var(--ink-soft);
  padding: 6px 8px;
  transition: color var(--dur-fast) var(--ease-soft);
}

.link:hover {
  color: var(--inkgreen);
}

.hero__sep {
  width: 1px;
  height: 10px;
  background: rgba(61, 64, 59, 0.2);
}

.resume {
  text-align: center;
  font-size: var(--fs-xs);
  letter-spacing: 0.08em;
  color: var(--cinnabar);
  padding: 4px;
}

.hero__tip {
  text-align: center;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--ink-faint);
}

/* 桌面专属元素默认隐藏 */
.hero__plate,
.hero__flow,
.hero__stats {
  display: none;
}

/* 涟漪过渡 */
.veil {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.veil__ring {
  position: absolute;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: rgba(54, 89, 75, 0.1);
  border: 1px solid rgba(54, 89, 75, 0.18);
  animation: veil-expand 620ms var(--ease-out) forwards;
}

.veil__ring--2 {
  animation-delay: 100ms;
  background: rgba(54, 89, 75, 0.16);
}
.veil__ring--3 {
  animation-delay: 200ms;
  background: rgba(39, 64, 54, 0.28);
}

@keyframes veil-expand {
  from {
    transform: scale(0.1);
    opacity: 0.2;
  }
  to {
    transform: scale(5.2);
    opacity: 1;
  }
}

.veil-enter-active {
  transition: opacity 120ms linear;
}
.veil-enter-from {
  opacity: 0.4;
}

/* 弹层 */
.sheet {
  position: fixed;
  inset: 0;
  z-index: 85;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgba(39, 45, 42, 0.45);
  backdrop-filter: blur(2px);
}

.sheet__panel {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  width: 100%;
  max-width: var(--shell-max);
  max-height: 88vh;
  max-height: 88dvh;
  padding: var(--sp-5) var(--sp-5) calc(var(--sp-4) + env(safe-area-inset-bottom, 0px));
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  background: var(--paper-light);
}

.sheet__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--sp-4);
}

.sheet__title {
  margin-top: 6px;
  font-family: var(--font-title);
  font-size: var(--fs-h2);
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--inkgreen-deep);
}

.sheet__close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(231, 229, 220, 0.7);
  color: var(--ink-soft);
  font-size: 14px;
}

.sheet__body {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  -webkit-overflow-scrolling: touch;
}

.about-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: var(--sp-3);
  border-radius: var(--r-md);
  background: rgba(168, 196, 177, 0.14);
}

.about-list li {
  display: flex;
  align-items: baseline;
  gap: var(--sp-3);
  font-size: 13px;
}

.about-list__no {
  flex-shrink: 0;
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--gold);
}

.about-list__title {
  font-family: var(--font-title);
  letter-spacing: 0.1em;
  color: var(--inkgreen-deep);
}

.about-list__theme {
  margin-left: auto;
  font-size: 11px;
  color: var(--ink-faint);
  letter-spacing: 0.02em;
}

.about-note {
  padding: var(--sp-3);
  border-radius: var(--r-md);
  border-left: 2px solid var(--gold);
  background: rgba(231, 229, 220, 0.5);
}

.about-note .t-xs {
  color: var(--gold);
  letter-spacing: 0.14em;
  margin-bottom: 4px;
}

.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 240ms var(--ease-soft);
}
.sheet-enter-active .sheet__panel,
.sheet-leave-active .sheet__panel {
  transition: transform 300ms var(--ease-out);
}
.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}
.sheet-enter-from .sheet__panel,
.sheet-leave-to .sheet__panel {
  transform: translateY(28px);
}

@media (max-height: 680px) {
  .hero {
    padding-top: calc(env(safe-area-inset-top, 0px) + 50px);
  }
  .hero__title {
    font-size: 38px;
  }
  .hero__content {
    padding-top: 22px;
  }
}

/* 平板：单列但放宽版心，控制背景插画高度避免比例失真 */
@media (min-width: 640px) and (max-width: 1023px) {
  .hero {
    padding-inline: 48px;
  }

  .hero__art {
    height: 54%;
  }

  .hero__content {
    padding-top: 24px;
  }

  .hero__title {
    font-size: 56px;
  }

  .hero__lead {
    max-width: 460px;
    font-size: 14px;
  }

  .sound {
    right: 48px;
  }
}

/* 桌面品牌栏出现后，隐藏移动端抽屉入口 */
@media (min-width: 1024px) {
  .menu {
    display: none;
  }
}

/* ===========================================================
   桌面：左侧文案 + 右侧竖幅画框
   =========================================================== */
@media (min-width: 1200px) {
  .home {
    min-height: auto;
    overflow: visible;
    background: transparent;
  }

  .hero__art,
  .sound {
    display: none;
  }

  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.04fr) minmax(320px, 0.7fr);
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      "content plate"
      "content plate"
      "foot plate";
    align-items: start;
    gap: 0 clamp(40px, 4vw, 64px);
    min-height: calc(100vh - var(--topbar-h) - 56px);
    min-height: calc(100dvh - var(--topbar-h) - 56px);
    padding: 20px 0 56px;
  }

  .hero__content {
    grid-area: content;
    justify-content: center;
    padding-top: 0;
  }

  /* 顶栏已显示赛事眉题，正文不再重复 */
  .hero__eyebrow {
    display: none;
  }

  .hero__title {
    margin-top: 22px;
    flex-direction: row;
    align-items: center;
    gap: 0;
    font-size: var(--fs-display-lg);
    line-height: 1.24;
    letter-spacing: 0.14em;
    white-space: nowrap;
  }

  .hero__title-rule {
    height: auto;
    padding: 0 20px;
  }

  .hero__title-rule i {
    width: 56px;
  }

  .hero__sub {
    margin-top: 22px;
    font-size: 17px;
    letter-spacing: 0.16em;
  }

  .hero__lead {
    max-width: 430px;
    font-size: 14px;
    line-height: 2.05;
  }

  .hero__flow {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 30px;
    font-family: var(--font-title);
    font-size: 13px;
    letter-spacing: 0.22em;
    color: var(--inkgreen);
  }

  .hero__flow i {
    width: 22px;
    height: 1px;
    background: linear-gradient(90deg, rgba(180, 154, 104, 0.2), var(--gold));
  }

  .hero__stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, auto));
    gap: 0;
    margin-top: 34px;
    max-width: 440px;
    padding-top: 22px;
    border-top: 1px solid rgba(61, 64, 59, 0.1);
  }

  .hero__foot {
    grid-area: foot;
    margin-top: 34px;
    max-width: 400px;
    align-self: end;
  }

  .entry {
    width: auto;
    align-self: flex-start;
    min-width: 248px;
    padding: 0 40px;
    letter-spacing: 0.24em;
  }

  .hero__links {
    justify-content: flex-start;
  }

  .resume,
  .hero__tip {
    text-align: left;
  }

  .hero__plate {
    grid-area: plate;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 14px;
    align-self: center;
    min-width: 0;
    animation: rise-in 900ms 220ms var(--ease-out) both;
  }

  .hero__plate-cap {
    font-size: 10.5px;
    letter-spacing: 0.18em;
    color: var(--ink-4);
    text-align: right;
  }

  /* 弹层改为居中对话框 */
  .sheet {
    align-items: center;
    padding: 40px;
  }

  .sheet__panel {
    max-width: 600px;
    max-height: 84vh;
    max-height: 84dvh;
    border-radius: var(--r-lg);
    box-shadow: var(--shadow-4);
    padding: 28px 32px 24px;
  }

  .sheet-enter-from .sheet__panel,
  .sheet-leave-to .sheet__panel {
    transform: translateY(14px) scale(0.98);
  }
}
</style>
