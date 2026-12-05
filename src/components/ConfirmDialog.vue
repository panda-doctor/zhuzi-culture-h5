<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
    message?: string
    confirmText?: string
    cancelText?: string
    /** 危险操作：确认按钮使用朱砂色 */
    danger?: boolean
  }>(),
  {
    title: '',
    message: '',
    confirmText: '确定',
    cancelText: '取消',
    danger: false
  }
)

const emit = defineEmits<{ (e: 'confirm'): void; (e: 'cancel'): void }>()

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('cancel')
}

watch(
  () => props.open,
  (open) => {
    if (open) window.addEventListener('keydown', onKeydown)
    else window.removeEventListener('keydown', onKeydown)
  }
)

onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <!-- Teleport 到 body：脱离品牌栏（isolation: isolate）等 stacking context，
       保证遮罩与面板始终覆盖全站内容 -->
  <Teleport to="body">
    <Transition name="dlg">
      <div v-if="open" class="dlg" role="dialog" aria-modal="true" @click.self="emit('cancel')">
        <div class="dlg__panel">
          <h2 v-if="title" class="dlg__title">{{ title }}</h2>
          <p v-if="message" class="dlg__message">{{ message }}</p>
          <div class="dlg__actions">
            <button class="btn btn--ghost btn--sm" type="button" @click="emit('cancel')">
              {{ cancelText }}
            </button>
            <button
              class="btn btn--sm"
              :class="danger ? 'btn--danger' : 'btn--primary'"
              type="button"
              @click="emit('confirm')"
            >
              {{ confirmText }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dlg {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--sp-6);
  background: rgba(39, 45, 42, 0.42);
  backdrop-filter: blur(2px);
}

.dlg__panel {
  width: 100%;
  max-width: 320px;
  padding: var(--sp-5) var(--sp-5) var(--sp-4);
  border-radius: var(--r-lg);
  background: var(--paper-light);
  border: 1px solid rgba(180, 154, 104, 0.35);
  box-shadow: var(--shadow-3);
}

.dlg__title {
  font-family: var(--font-title);
  font-size: var(--fs-h3);
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--inkgreen-deep);
  text-align: center;
}

.dlg__message {
  margin-top: var(--sp-2);
  font-size: var(--fs-sm);
  line-height: 1.8;
  color: var(--ink-soft);
  text-align: center;
}

.dlg__actions {
  display: flex;
  gap: var(--sp-3);
  margin-top: var(--sp-5);
}

.dlg__actions .btn {
  flex: 1;
}

.btn--danger {
  color: #faf7ef;
  background: linear-gradient(150deg, var(--cinnabar), #9c4a34);
  box-shadow: 0 8px 18px rgba(156, 74, 52, 0.24);
}

.dlg-enter-active,
.dlg-leave-active {
  transition: opacity 220ms var(--ease-soft);
}
.dlg-enter-active .dlg__panel,
.dlg-leave-active .dlg__panel {
  transition: transform 240ms var(--ease-out), opacity 220ms var(--ease-soft);
}
.dlg-enter-from,
.dlg-leave-to {
  opacity: 0;
}
.dlg-enter-from .dlg__panel,
.dlg-leave-to .dlg__panel {
  opacity: 0;
  transform: scale(0.94) translateY(8px);
}

@media (min-width: 1024px) {
  .dlg__panel {
    max-width: 400px;
    padding: 28px 30px 24px;
    box-shadow: var(--shadow-4);
  }
}
</style>
