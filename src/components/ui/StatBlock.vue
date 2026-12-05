<script setup lang="ts">
/**
 * 数据信息块：数值 + 单位 + 说明
 * 桌面封面用于「四章 / 四印 / 约五分钟」这类轻量信息条
 */
withDefaults(
  defineProps<{
    value: string
    unit?: string
    label: string
    /** 竖向分隔线（在一条信息带中除首项外开启） */
    divider?: boolean
  }>(),
  { unit: '', divider: true }
)
</script>

<template>
  <div class="stat" :class="{ 'stat--divider': divider }">
    <p class="stat__value">
      {{ value }}<span v-if="unit" class="stat__unit">{{ unit }}</span>
    </p>
    <p class="stat__label">{{ label }}</p>
  </div>
</template>

<style scoped>
.stat {
  position: relative;
  padding-left: 18px;
}

.stat--divider::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 1px;
  background: linear-gradient(180deg, transparent, rgba(61, 64, 59, 0.16), transparent);
}

.stat__value {
  font-family: var(--font-title);
  font-size: 26px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: 0.04em;
  color: var(--inkgreen-deep);
}

.stat__unit {
  margin-left: 3px;
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-4);
}

.stat__label {
  margin-top: 6px;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--ink-4);
}
</style>
