<script setup lang="ts">
import type { SceneVariant } from '@/data/chapters'

const props = withDefaults(
  defineProps<{
    variant: SceneVariant
    label?: string
    /** 静态渲染（减少动态效果时使用） */
    still?: boolean
  }>(),
  { label: '', still: false }
)
</script>

<template>
  <div class="scene" :class="[`scene--${props.variant}`, { 'is-still': props.still }]">
    <!-- 方塘：半亩方塘 -->
    <svg v-if="variant === 'pond'" viewBox="0 0 360 220" role="img" :aria-label="label || '半亩方塘场景'">
      <rect width="360" height="220" fill="#FCF9F0" />
      <circle cx="286" cy="52" r="20" fill="#E58B68" fill-opacity=".12" />

      <path
        d="M0 118V98c30-26 55-8 80-26 28-20 50 10 78 22 28-26 48-38 72-22 28 18 62-8 90 6 16 10 30 2 40 6v34z"
        fill="#A8C4B1"
        fill-opacity=".34"
      />
      <path
        d="M0 132v-14c40-16 70 2 104-8 36-12 64 10 100 4 36-8 68 8 102-2 26-8 42 2 54-2v22z"
        fill="#A8C4B1"
        fill-opacity=".5"
      />

      <path d="M0 152c50-12 100 2 150-4 50-6 110 8 210-2v74H0z" fill="#CFDFD4" fill-opacity=".85" />

      <g stroke="#FFFFFF" stroke-opacity=".7" fill="none" stroke-linecap="round">
        <path d="M28 168c44-6 88-6 132 0" />
        <path d="M170 182c40-5 80-5 120 0" />
        <path d="M50 198c40-5 76-5 116 0" />
        <path d="M204 202c26-4 54-4 80 0" />
      </g>

      <ellipse cx="180" cy="178" rx="148" ry="30" fill="none" stroke="#B49A68" stroke-opacity=".45" />
      <ellipse cx="180" cy="180" rx="104" ry="18" fill="none" stroke="#B49A68" stroke-opacity=".3" />
      <ellipse cx="180" cy="182" rx="62" ry="10" fill="none" stroke="#B49A68" stroke-opacity=".2" />

      <!-- 荷叶 -->
      <path d="M52 180c0-9 9-15 18-15s18 6 18 15c0 4-6 5-18 5s-18-1-18-5z" fill="#3F6354" fill-opacity=".55" />
      <path d="M52 180c6-9 14-13 18-13" fill="none" stroke="#FAF7EF" stroke-opacity=".45" />
      <path d="M246 188c0-8 8-13 16-13s16 5 16 13c0 3-5 4-16 4s-16-1-16-4z" fill="#3F6354" fill-opacity=".45" />
      <path d="M196 198c0-6 6-10 12-10s12 4 12 10c0 3-4 4-12 4s-12-1-12-4z" fill="#3F6354" fill-opacity=".34" />

      <!-- 芦苇 -->
      <g stroke="#36594B" stroke-opacity=".3" fill="none" stroke-linecap="round">
        <path d="M328 192c-2-16 2-28 8-38" />
        <path d="M336 194c-1-14 4-24 12-32" />
        <path d="M320 193c0-10-4-18-10-24" />
      </g>

      <!-- 小舟 -->
      <path d="M132 186c8 5 22 5 32 0" fill="none" stroke="#36594B" stroke-opacity=".32" stroke-linecap="round" />
    </svg>

    <!-- 书院：兴贤书院 -->
    <svg v-else-if="variant === 'academy'" viewBox="0 0 360 220" role="img" :aria-label="label || '兴贤书院场景'">
      <rect width="360" height="220" fill="#FCF9F0" />
      <path
        d="M0 112V96c34-22 58-6 84-22 26-18 48 8 76 20 26-22 46-32 70-18 26 16 60-8 86 4 14 8 32 2 44 6v26z"
        fill="#A8C4B1"
        fill-opacity=".3"
      />

      <!-- 屋顶 -->
      <path d="M52 108q42-4 56-48h144q14 44 56 48-36-14-68-16H120q-32 2-68 16z" fill="#36594B" fill-opacity=".3" />
      <path d="M108 60h144" stroke="#36594B" stroke-opacity=".45" stroke-width="1.4" />
      <path d="M52 108q32-10 56-14" fill="none" stroke="#36594B" stroke-opacity=".3" />

      <!-- 建筑主体 -->
      <rect x="120" y="102" width="120" height="58" fill="#FAF7EF" fill-opacity=".85" />
      <rect x="120" y="102" width="120" height="58" fill="none" stroke="#36594B" stroke-opacity=".3" />
      <g stroke="#36594B" stroke-opacity=".38" stroke-width="1.6">
        <path d="M128 102v58M160 102v58M200 102v58M232 102v58" />
      </g>

      <!-- 门与窗 -->
      <rect x="168" y="118" width="24" height="42" fill="#36594B" fill-opacity=".22" />
      <g stroke="#36594B" stroke-opacity=".22">
        <path d="M138 114h16v14h-16zM206 114h16v14h-16zM138 136h16v14h-16zM206 136h16v14h-16z" fill="none" />
      </g>

      <!-- 台基 -->
      <rect x="112" y="160" width="136" height="8" fill="#A8C4B1" fill-opacity=".5" />
      <path d="M96 170h168" stroke="#36594B" stroke-opacity=".28" />
      <path d="M120 176h120" stroke="#36594B" stroke-opacity=".16" />

      <!-- 松影 -->
      <g fill="#36594B" fill-opacity=".16">
        <ellipse cx="42" cy="120" rx="30" ry="16" />
        <ellipse cx="30" cy="104" rx="20" ry="12" />
        <ellipse cx="322" cy="116" rx="26" ry="14" />
      </g>
      <path d="M42 136v34M322 130v40" stroke="#36594B" stroke-opacity=".22" />

      <path d="M0 206h360" stroke="#B49A68" stroke-opacity=".35" />
    </svg>

    <!-- 紫阳楼 -->
    <svg v-else-if="variant === 'pavilion'" viewBox="0 0 360 220" role="img" :aria-label="label || '紫阳楼场景'">
      <rect width="360" height="220" fill="#FCF9F0" />
      <path
        d="M0 126v-16c38-20 66-4 96-18 28-14 52 8 82 16 30-20 54-26 80-12 24 14 62-6 102 8v22z"
        fill="#A8C4B1"
        fill-opacity=".3"
      />

      <!-- 二层屋顶 -->
      <path d="M118 92q34-4 46-34h32q12 30 46 34-26-10-50-12h-24q-24 2-50 12z" fill="#36594B" fill-opacity=".3" />
      <path d="M164 58h32" stroke="#36594B" stroke-opacity=".42" stroke-width="1.4" />

      <!-- 二层 -->
      <rect x="136" y="86" width="88" height="34" fill="#FAF7EF" fill-opacity=".85" />
      <g stroke="#36594B" stroke-opacity=".3">
        <path d="M136 86h88v34h-88z" fill="none" />
        <path d="M152 92h16v12h-16zM172 92h16v12h-16zM192 92h16v12h-16z" fill="none" />
      </g>

      <!-- 一层屋檐 -->
      <path d="M104 128q34-2 50-8h52q16 6 50 8-30-12-52-14h-48q-22 2-52 14z" fill="#36594B" fill-opacity=".26" />

      <!-- 一层 -->
      <rect x="120" y="128" width="120" height="56" fill="#FAF7EF" fill-opacity=".85" />
      <rect x="120" y="128" width="120" height="56" fill="none" stroke="#36594B" stroke-opacity=".3" />
      <g stroke="#36594B" stroke-opacity=".34" stroke-width="1.6">
        <path d="M128 128v56M168 128v56M192 128v56M232 128v56" />
      </g>
      <rect x="168" y="142" width="24" height="42" fill="#36594B" fill-opacity=".2" />
      <rect x="136" y="140" width="18" height="16" fill="none" stroke="#36594B" stroke-opacity=".24" />
      <rect x="206" y="140" width="18" height="16" fill="none" stroke="#36594B" stroke-opacity=".24" />

      <!-- 台基与石阶 -->
      <rect x="110" y="184" width="140" height="7" fill="#A8C4B1" fill-opacity=".5" />
      <path d="M172 191h16v14h-16z" fill="none" stroke="#36594B" stroke-opacity=".2" />
      <path d="M0 208h360" stroke="#B49A68" stroke-opacity=".3" />

      <!-- 竹丛 -->
      <g stroke="#36594B" stroke-opacity=".3" fill="none" stroke-linecap="round">
        <path d="M42 208c-4-40 2-70 6-96M58 208c0-34 6-62 14-84M28 208c-2-28 2-50 6-68" stroke-width="1.6" />
        <path d="M48 132c-8-6-16-6-22-2M62 140c8-6 16-8 24-6M52 158c-10 2-14 8-16 14" stroke-width="1.2" />
      </g>
    </svg>

    <!-- 朱子社仓 -->
    <svg v-else viewBox="0 0 360 220" role="img" :aria-label="label || '朱子社仓场景'">
      <rect width="360" height="220" fill="#FCF9F0" />
      <path
        d="M0 118V102c36-18 62-4 92-16 28-12 50 8 78 14 28-16 52-22 78-8 24 12 60-6 96 4v22z"
        fill="#A8C4B1"
        fill-opacity=".3"
      />

      <!-- 仓房屋顶 -->
      <path d="M96 106 180 62l84 44-12 8H108z" fill="#36594B" fill-opacity=".26" />
      <path d="M96 106 180 62l84 44" fill="none" stroke="#36594B" stroke-opacity=".4" stroke-width="1.4" />
      <g stroke="#36594B" stroke-opacity=".16">
        <path d="M112 100l58-30M140 104l52-27M172 106l46-24" />
      </g>

      <!-- 仓身 -->
      <rect x="108" y="114" width="144" height="66" fill="#FAF7EF" fill-opacity=".85" />
      <rect x="108" y="114" width="144" height="66" fill="none" stroke="#36594B" stroke-opacity=".3" />
      <g stroke="#36594B" stroke-opacity=".18">
        <path d="M108 132h144M108 150h144" />
      </g>
      <rect x="162" y="134" width="36" height="46" fill="#36594B" fill-opacity=".2" />
      <path d="M162 134h36" stroke="#36594B" stroke-opacity=".4" stroke-width="1.4" />

      <!-- 米袋 -->
      <g fill="#FAF7EF" fill-opacity=".9" stroke="#B49A68" stroke-opacity=".55">
        <path d="M64 186c0-10 6-16 14-16s14 6 14 16c0 8-6 12-14 12s-14-4-14-12z" />
        <path d="M84 182c0-8 5-14 12-14s12 6 12 14c0 7-5 10-12 10s-12-3-12-10z" />
      </g>
      <g fill="#B49A68" fill-opacity=".35">
        <ellipse cx="72" cy="176" rx="7" ry="2" />
        <ellipse cx="91" cy="172" rx="6" ry="2" />
      </g>

      <!-- 篱笆 -->
      <g stroke="#36594B" stroke-opacity=".22" stroke-linecap="round">
        <path d="M262 186v-22M278 188v-24M294 186v-20M310 188v-22" />
        <path d="M254 174h62M254 184h62" />
      </g>

      <!-- 田垄 -->
      <g stroke="#36594B" stroke-opacity=".14" fill="none">
        <path d="M0 196c40-8 78-6 112 2M0 206c46-8 84-4 120 4" />
      </g>
      <path d="M0 214h360" stroke="#B49A68" stroke-opacity=".28" />
    </svg>

    <div v-if="label" class="scene__label">{{ label }}</div>
  </div>
</template>

<style scoped>
.scene {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: var(--r-lg);
  background: #fcf9f0;
}

.scene svg {
  width: 100%;
  height: auto;
  display: block;
}

.scene__label {
  position: absolute;
  left: 14px;
  bottom: 12px;
  padding: 3px 10px;
  border-radius: var(--r-full);
  font-size: var(--fs-xs);
  letter-spacing: 0.14em;
  color: var(--inkgreen-deep);
  background: rgba(250, 247, 239, 0.72);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(180, 154, 104, 0.3);
}

/* 轻微呼吸：仅在允许动效时显示 */
.scene:not(.is-still) svg path[fill-opacity='.3'] {
  animation: scene-breathe 9s var(--ease-soft) infinite alternate;
}

@keyframes scene-breathe {
  from { opacity: 0.86; }
  to { opacity: 1; }
}
</style>
