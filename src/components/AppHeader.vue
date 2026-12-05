<script setup lang="ts">
import { useRouter } from 'vue-router'
import { openMobileNav } from '@/composables/useMobileNav'

const props = withDefaults(
  defineProps<{
    title?: string
    showBack?: boolean
    /** 无历史记录时的返回目标 */
    fallback?: string
    /** 是否执行默认返回逻辑（需要自定义时设为 false） */
    defaultBack?: boolean
  }>(),
  {
    title: '',
    showBack: true,
    fallback: '/',
    defaultBack: true
  }
)

const emit = defineEmits<{ (e: 'back'): void }>()
const router = useRouter()

function onBack() {
  if (props.defaultBack) {
    if (window.history.length > 1) {
      router.back()
    } else {
      void router.push(props.fallback)
    }
  }
  emit('back')
}
</script>

<template>
  <header class="hdr">
    <div class="hdr__side">
      <button class="hdr__menu" type="button" aria-label="打开菜单" @click="openMobileNav()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </button>
      <button v-if="showBack" class="hdr__back" type="button" aria-label="返回" @click="onBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 5 8 12l7 7"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>

    <h1 class="hdr__title">{{ title }}</h1>

    <div class="hdr__side hdr__side--right">
      <slot name="right" />
    </div>
  </header>
</template>

<style scoped>
.hdr {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
  padding: calc(env(safe-area-inset-top, 0px) + 6px) var(--sp-2) 6px;
  min-height: var(--header-h);
  background: linear-gradient(180deg, rgba(245, 241, 231, 0.97) 30%, rgba(245, 241, 231, 0.72) 78%, rgba(245, 241, 231, 0));
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.hdr__side {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 0 0 auto;
}

.hdr__side--right {
  justify-content: flex-end;
}

.hdr__menu,
.hdr__back {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--r-full);
  color: var(--inkgreen);
  transition: background-color var(--dur-fast) var(--ease-soft);
}

.hdr__menu:active,
.hdr__back:active {
  background: rgba(168, 196, 177, 0.35);
}

.hdr__title {
  flex: 1;
  min-width: 0;
  font-family: var(--font-title);
  font-size: var(--fs-h3);
  font-weight: 500;
  letter-spacing: 0.16em;
  color: var(--inkgreen-deep);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (hover: hover) and (pointer: fine) {
  .hdr__menu:hover,
  .hdr__back:hover {
    background: rgba(168, 196, 177, 0.28);
  }
}

/* 桌面由 TopBar 接管，隐藏移动头部与菜单 */
@media (min-width: 1024px) {
  .hdr {
    display: none;
  }
}
</style>
