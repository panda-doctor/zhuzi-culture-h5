<script setup lang="ts">
const props = defineProps<{
  /** 相对容器的百分比坐标 */
  x: number
  y: number
  /** 涟漪尺寸（px） */
  size?: number
}>()

const emit = defineEmits<{ (e: 'done'): void }>()

const size = props.size ?? 160
</script>

<template>
  <span
    class="ripple"
    :style="{
      left: `${x}%`,
      top: `${y}%`,
      width: `${size}px`,
      height: `${size}px`
    }"
    aria-hidden="true"
    @animationend="emit('done')"
  >
    <span class="ripple__ring" />
    <span class="ripple__ring ripple__ring--delay" />
  </span>
</template>

<style scoped>
.ripple {
  position: absolute;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.ripple__ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(250, 247, 239, 0.9);
  box-shadow: 0 0 12px rgba(250, 247, 239, 0.35);
  animation: ripple-out 1100ms var(--ease-out) forwards;
}

.ripple__ring--delay {
  animation-delay: 180ms;
  border-color: rgba(180, 154, 104, 0.75);
}

@keyframes ripple-out {
  0% {
    transform: scale(0.18);
    opacity: 0.85;
  }
  70% {
    opacity: 0.35;
  }
  100% {
    transform: scale(1.15);
    opacity: 0;
  }
}
</style>
