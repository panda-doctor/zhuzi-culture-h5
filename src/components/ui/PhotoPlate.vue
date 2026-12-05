<script setup lang="ts">
/**
 * 实景照片槽
 * - 照片未启用（enabled: false）或加载失败时，回退到默认插槽内容
 * - 统一施加青绿叠色与纸纹遮罩，避免与水墨插画风格割裂
 */
import { computed, ref } from 'vue'
import { getSceneMedia, type SceneId } from '@/data/sceneMedia'

const props = withDefaults(
  defineProps<{
    scene: SceneId
    /** 画幅比例，如 4/5、3/2 */
    ratio?: string
    /** 是否显示题签与授权说明 */
    showCredit?: boolean
  }>(),
  { ratio: '4 / 5', showCredit: true }
)

const failed = ref(false)
const media = computed(() => getSceneMedia(props.scene))
const usable = computed(() => Boolean(media.value) && !failed.value)
</script>

<template>
  <figure class="plate" :style="{ aspectRatio: ratio }">
    <div class="plate__frame">
      <img
        v-if="usable && media"
        class="plate__img"
        :src="media.src"
        :alt="media.alt"
        loading="lazy"
        decoding="async"
        @error="failed = true"
      />
      <div v-else class="plate__fallback">
        <slot />
      </div>

      <template v-if="usable">
        <span class="plate__warm" aria-hidden="true" />
        <span class="plate__grain" aria-hidden="true" />
      </template>
    </div>

    <figcaption v-if="showCredit && media" class="plate__credit">
      {{ media.alt }}　·　{{ media.credit }}（{{ media.license }}）
    </figcaption>
  </figure>
</template>

<style scoped>
.plate {
  position: relative;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.plate__frame {
  position: relative;
  flex: 1;
  overflow: hidden;
  border-radius: var(--r-md);
  background: var(--paper-sunken);
  box-shadow: inset 0 0 0 1px rgba(180, 154, 104, 0.24);
}

.plate__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.82) contrast(1.02);
}

.plate__fallback {
  position: absolute;
  inset: 0;
}

.plate__fallback > * {
  width: 100%;
  height: 100%;
}

/* 青绿叠色：让照片进入水墨色调 */
.plate__warm {
  position: absolute;
  inset: 0;
  background: linear-gradient(150deg, rgba(54, 89, 75, 0.18), rgba(39, 64, 54, 0.1) 55%, rgba(183, 92, 67, 0.08));
  mix-blend-mode: multiply;
  pointer-events: none;
}

/* 纸纹遮罩 */
.plate__grain {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(rgba(61, 64, 59, 0.06) 0.6px, transparent 0.7px),
    radial-gradient(rgba(250, 247, 239, 0.18) 0.6px, transparent 0.7px);
  background-size: 4px 4px, 7px 7px;
  opacity: 0.7;
  pointer-events: none;
}

.plate__credit {
  font-size: 10.5px;
  letter-spacing: 0.06em;
  line-height: 1.6;
  color: var(--ink-4);
  text-align: right;
}
</style>
