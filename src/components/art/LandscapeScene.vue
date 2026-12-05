<script setup lang="ts">
/**
 * 山水插画（首屏主视觉）
 * 全部为手工绘制的 SVG 路径，不含第三方图片素材。
 * 由首页抽出，便于桌面端竖幅画框与照片回退共用同一幅画面。
 */
withDefaults(
  defineProps<{
    /** 构图：竖幅（3:4）或横幅（3:2） */
    variant?: 'portrait' | 'wide'
  }>(),
  { variant: 'portrait' }
)
</script>

<template>
  <svg
    class="landscape"
    :class="`landscape--${variant}`"
    :viewBox="variant === 'wide' ? '0 60 360 300' : '0 0 360 400'"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="五夫山水示意：远山、云雾、方塘与亭台"
  >
    <rect width="360" height="460" fill="#F3EFE2" />
    <circle cx="284" cy="66" r="30" fill="#B75C43" fill-opacity=".08" />
    <circle cx="284" cy="66" r="30" fill="none" stroke="#B49A68" stroke-opacity=".25" />

    <!-- 远山 -->
    <path
      d="M0 176v-46c42-36 76-8 108-34 34-26 60 14 92 28 30-32 54-46 82-28 28 20 56-14 78 0v80z"
      fill="#A8C4B1"
      fill-opacity=".3"
    />
    <!-- 中景 -->
    <path
      d="M0 232v-44c48-32 84-6 120-28 36-22 64 16 98 26 32-24 58-30 84-14 26 16 42 0 58 8v52z"
      fill="#A8C4B1"
      fill-opacity=".46"
    />
    <!-- 近景 -->
    <path
      d="M0 272v-36c56-24 98-4 136-22 38-16 68 12 104 18 30 6 80 2 120 16v24z"
      fill="#36594B"
      fill-opacity=".16"
    />

    <!-- 云雾 -->
    <ellipse class="mist mist--a" cx="150" cy="212" rx="150" ry="12" fill="#FAF7EF" fill-opacity=".72" />
    <ellipse class="mist mist--b" cx="250" cy="246" rx="120" ry="10" fill="#FAF7EF" fill-opacity=".6" />

    <!-- 亭台 -->
    <g transform="translate(14, 2)" fill="#36594B" fill-opacity=".3" stroke="#36594B" stroke-opacity=".34">
      <path d="M76 238c9-1 14-7 18-17h28c4 10 9 16 18 17-11-4-19-5-32-5s-21 1-32 5z" />
      <path d="M92 238v16M106 238v16M120 238v16M104 238v16" fill="none" stroke-width="1.1" />
      <path d="M88 254h36" fill="none" stroke-width="1.2" />
    </g>

    <!-- 水面 -->
    <path d="M0 282c60-14 110 4 170-4 60-8 130 6 190-4v126H0z" fill="#CFDFD4" fill-opacity=".85" />
    <g stroke="#FFFFFF" stroke-opacity=".6" fill="none" stroke-linecap="round">
      <path d="M30 306c46-8 92-8 138 0" />
      <path d="M188 318c34-6 70-6 104 0" />
      <path d="M62 340c40-7 76-7 116 0" />
      <path d="M196 360c28-5 58-5 86 0" />
      <path d="M40 372c34-6 64-6 98 0" />
    </g>

    <!-- 荷叶 -->
    <g fill="#36594B" fill-opacity=".22">
      <path d="M52 330c0-12 12-19 24-19s24 7 24 19c0 6-8 7-24 7s-24-1-24-7z" />
      <path d="M246 368c0-9 9-15 19-15s19 6 19 15c0 4-7 5-19 5s-19-1-19-5z" />
      <path d="M150 392c0-8 8-13 16-13s16 5 16 13c0 4-6 4-16 4s-16 0-16-4z" />
    </g>

    <!-- 芦苇 -->
    <g stroke="#36594B" stroke-opacity=".28" fill="none" stroke-linecap="round">
      <path d="M326 386c-2-18 2-32 8-44M336 388c-1-16 4-28 12-36M316 388c0-12-4-20-10-28" />
    </g>

    <!-- 小舟 -->
    <g stroke="#36594B" stroke-opacity=".32" fill="none" stroke-linecap="round">
      <path d="M120 352c10 6 30 6 40 0" />
      <path d="M132 352v-10M146 352v-8" />
    </g>
  </svg>
</template>

<style scoped>
.landscape {
  display: block;
  width: 100%;
  height: 100%;
}

.mist--a {
  animation: mist-drift 16s var(--ease-soft) infinite alternate;
}

.mist--b {
  animation: mist-drift 22s var(--ease-soft) infinite alternate-reverse;
}

@keyframes mist-drift {
  from {
    transform: translateX(-18px);
    opacity: 0.55;
  }
  to {
    transform: translateX(18px);
    opacity: 0.85;
  }
}
</style>
