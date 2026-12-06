<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useProgressStore } from '@/stores/progress'
import { showToast, toastText, toastVisible } from '@/composables/useToast'
import AppShell from '@/components/layout/AppShell.vue'

const settings = useSettingsStore()
const progress = useProgressStore()

const shellClass = computed(() => ({
  'paper-grain': true,
  'reduce-motion': settings.reduceMotion
}))

onMounted(() => {
  if (!progress.storageOk) {
    showToast('当前浏览器无法保存进度，刷新后可能丢失', 4200)
  }
})
</script>

<template>
  <div class="app-root" :class="shellClass">
    <AppShell>
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </AppShell>

    <Transition name="toast">
      <div v-if="toastVisible" class="toast" role="status" aria-live="polite">
        {{ toastText }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.app-root {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
}

.toast {
  position: fixed;
  left: 50%;
  bottom: calc(96px + env(safe-area-inset-bottom, 0px));
  z-index: 90;
  transform: translateX(-50%);
  max-width: 300px;
  padding: 10px 18px;
  border-radius: var(--r-full);
  background: rgba(39, 64, 54, 0.92);
  color: #f4f0e5;
  font-size: var(--fs-sm);
  letter-spacing: 0.08em;
  line-height: 1.5;
  text-align: center;
  box-shadow: var(--shadow-2);
  backdrop-filter: blur(6px);
  pointer-events: none;
}

@media (min-width: 1024px) {
  .toast {
    left: auto;
    right: 40px;
    bottom: 40px;
    transform: none;
    max-width: 360px;
  }
  .toast-enter-from,
  .toast-leave-to {
    opacity: 0;
    transform: translateY(8px);
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 240ms var(--ease-soft), transform 240ms var(--ease-out);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>
