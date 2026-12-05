<script setup lang="ts">
/**
 * 卷轴画框
 * 上下轴杆 + 内嵌画心，用于桌面竖幅插画 / 实景照片，营造中式装裱感。
 */
withDefaults(
  defineProps<{
    /** 轴杆粗细（px） */
    rod?: number
    /** 画心内边距 */
    padding?: number
    /** 画心比例 */
    ratio?: string
  }>(),
  { rod: 10, padding: 10, ratio: 'auto' }
)
</script>

<template>
  <div class="scroll">
    <span class="scroll__rod" :style="{ height: `${rod}px` }" aria-hidden="true">
      <i class="scroll__cap scroll__cap--l" />
      <i class="scroll__cap scroll__cap--r" />
    </span>

    <div class="scroll__body" :style="{ padding: `${padding}px`, aspectRatio: ratio }">
      <slot />
    </div>

    <span class="scroll__rod" :style="{ height: `${rod}px` }" aria-hidden="true">
      <i class="scroll__cap scroll__cap--l" />
      <i class="scroll__cap scroll__cap--r" />
    </span>
  </div>
</template>

<style scoped>
.scroll {
  display: flex;
  flex-direction: column;
  width: 100%;
}

/* 轴杆：木色渐层 + 两端轴头 */
.scroll__rod {
  position: relative;
  width: 100%;
  border-radius: 2px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0) 45%),
    linear-gradient(90deg, #b9a071, #d8c8a4 42%, #c0a97c 100%);
  box-shadow:
    0 1px 2px rgba(84, 66, 38, 0.22),
    inset 0 0 0 1px rgba(120, 96, 58, 0.18);
}

.scroll__cap {
  position: absolute;
  top: -3px;
  width: 6px;
  height: calc(100% + 6px);
  border-radius: 2px;
  background: linear-gradient(180deg, #8f7a52, #6f5c3c);
  box-shadow: 0 1px 2px rgba(60, 46, 26, 0.3);
}

.scroll__cap--l {
  left: -4px;
}

.scroll__cap--r {
  right: -4px;
}

/* 画心：宣纸底 + 细金边 */
.scroll__body {
  position: relative;
  margin: 0 4px;
  background: var(--paper-raise);
  box-shadow:
    inset 0 0 0 1px rgba(180, 154, 104, 0.35),
    0 14px 32px -22px rgba(30, 42, 36, 0.4);
  overflow: hidden;
}

.scroll__body :deep(svg),
.scroll__body :deep(img) {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
