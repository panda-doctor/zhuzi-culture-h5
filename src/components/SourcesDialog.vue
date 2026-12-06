<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import { CULTURAL_SOURCES } from '@/data/culturalSources'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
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
  <!-- Teleport 到 body：避免被品牌栏/工作区的 stacking context 压在内容之下 -->
  <Teleport to="body">
    <Transition name="sheet">
      <div v-if="open" class="sheet" role="dialog" aria-modal="true" aria-label="内容与素材来源" @click.self="emit('close')">
      <div class="sheet__panel">
        <div class="sheet__head">
          <div>
            <p class="eyebrow">内容审核</p>
            <h2 class="sheet__title">内容与素材来源</h2>
          </div>
          <button class="sheet__close" type="button" aria-label="关闭" @click="emit('close')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <p class="t-xs sheet__intro">
          本作品为参赛原型，标注“待核验”的条目须在正式提交前依据纸本资料复核；“需修改”条目在提交前必须调整表述。原创互动文案不标注为朱熹原句。
        </p>

        <div class="sheet__body">
          <article v-for="item in CULTURAL_SOURCES" :key="item.id" class="src">
            <div class="src__top">
              <span class="src__id">{{ item.id }}</span>
              <span class="src__title">{{ item.title }}</span>
            </div>
            <div class="src__tags">
              <span class="tag">{{ item.type }}</span>
              <span
                class="tag"
                :class="{
                  'tag--gold': item.status === '待核验',
                  'tag--cinnabar': item.status === '需修改'
                }"
              >
                {{ item.status }}
              </span>
              <span class="tag tag--gold">{{ item.rights }}</span>
            </div>
            <p class="src__content">{{ item.content }}</p>
            <dl class="src__meta">
              <div>
                <dt>来源</dt>
                <dd>{{ item.sourceName }}</dd>
              </div>
              <div>
                <dt>出处</dt>
                <dd>{{ item.citation }}</dd>
              </div>
              <div>
                <dt>位置</dt>
                <dd>{{ item.usedIn }}</dd>
              </div>
              <div v-if="item.note">
                <dt>备注</dt>
                <dd>{{ item.note }}</dd>
              </div>
            </dl>
          </article>
        </div>

        <div class="sheet__foot">
          <button class="btn btn--ghost btn--block btn--sm" type="button" @click="emit('close')">关闭</button>
        </div>
      </div>
    </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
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
  width: 100%;
  max-width: var(--shell-max);
  max-height: 86vh;
  max-height: 86dvh;
  padding: var(--sp-5) var(--sp-5) calc(var(--sp-4) + env(safe-area-inset-bottom, 0px));
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  background: var(--paper-light);
  box-shadow: 0 -12px 32px rgba(39, 64, 54, 0.18);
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
  letter-spacing: 0.1em;
  color: var(--inkgreen-deep);
}

.sheet__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  color: var(--ink-soft);
  background: rgba(231, 229, 220, 0.7);
}

.sheet__intro {
  margin-top: var(--sp-3);
  padding: var(--sp-3);
  border-radius: var(--r-md);
  background: rgba(231, 229, 220, 0.55);
}

.sheet__body {
  flex: 1;
  overflow-y: auto;
  margin: var(--sp-4) calc(var(--sp-5) * -1) 0;
  padding: 0 var(--sp-5) var(--sp-2);
  -webkit-overflow-scrolling: touch;
}

.src {
  padding: var(--sp-3) 0;
  border-bottom: 1px solid var(--mist-line);
}

.src__top {
  display: flex;
  align-items: baseline;
  gap: var(--sp-2);
}

.src__id {
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--gold);
  flex-shrink: 0;
}

.src__title {
  font-size: 14px;
  font-weight: 600;
  color: var(--inkgreen-deep);
  line-height: 1.5;
}

.src__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0;
}

.src__content {
  font-size: var(--fs-sm);
  line-height: 1.75;
  color: var(--ink);
}

.src__meta {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: var(--fs-xs);
  line-height: 1.7;
  color: var(--ink-faint);
}

.src__meta div {
  display: flex;
  gap: 8px;
}

.src__meta dt {
  flex-shrink: 0;
  color: var(--gold);
  letter-spacing: 0.08em;
}

.sheet__foot {
  padding-top: var(--sp-3);
}

.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 240ms var(--ease-soft);
}
.sheet-enter-active .sheet__panel,
.sheet-leave-active .sheet__panel {
  transition: transform 280ms var(--ease-out);
}
.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}
.sheet-enter-from .sheet__panel,
.sheet-leave-to .sheet__panel {
  transform: translateY(24px);
}

/* 桌面：居中对话框，两栏阅读来源条目 */
@media (min-width: 1024px) {
  .sheet {
    align-items: center;
    padding: 40px;
  }

  .sheet__panel {
    max-width: 780px;
    max-height: 84vh;
    max-height: 84dvh;
    border-radius: var(--r-lg);
    box-shadow: var(--shadow-4);
  }

  .sheet__body {
    padding-inline: 8px;
    margin-inline: -8px;
  }

  .src {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    padding: 16px 0;
  }

  .sheet-enter-from .sheet__panel,
  .sheet-leave-to .sheet__panel {
    transform: translateY(12px) scale(0.98);
  }
}
</style>
