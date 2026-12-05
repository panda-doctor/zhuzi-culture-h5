<script setup lang="ts">
/**
 * 墨迹分隔：一条渐隐细线 + 中心菱形，替代全站单一线条
 */
withDefaults(
  defineProps<{
    tone?: 'gold' | 'ink'
    /** 是否显示中心菱形 */
    mark?: boolean
  }>(),
  { tone: 'gold', mark: true }
)
</script>

<template>
  <div class="ink-divider" :class="`ink-divider--${tone}`" role="presentation">
    <span class="ink-divider__line" />
    <span v-if="mark" class="ink-divider__mark" aria-hidden="true" />
    <span class="ink-divider__line ink-divider__line--right" />
  </div>
</template>

<style scoped>
.ink-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.ink-divider__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-line));
}

.ink-divider__line--right {
  background: linear-gradient(90deg, var(--gold-line), transparent);
}

.ink-divider__mark {
  width: 5px;
  height: 5px;
  flex-shrink: 0;
  transform: rotate(45deg);
  background: var(--gold);
  opacity: 0.85;
}

.ink-divider--ink .ink-divider__line {
  background: linear-gradient(90deg, transparent, rgba(61, 64, 59, 0.18));
}

.ink-divider--ink .ink-divider__line--right {
  background: linear-gradient(90deg, rgba(61, 64, 59, 0.18), transparent);
}

.ink-divider--ink .ink-divider__mark {
  background: rgba(61, 64, 59, 0.26);
}
</style>
