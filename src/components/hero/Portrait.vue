<script setup lang="ts">
import { useI18n } from '../../i18n/index.ts'
import ResponsiveImage from '../ui/ResponsiveImage.vue'

const { t } = useI18n()
</script>

<template>
  <div class="portrait">
    <!-- The offset contours follow the two long corners of the photograph. -->
    <svg viewBox="0 0 400 460" class="portrait__lines" aria-hidden="true" focusable="false">
      <path
        v-for="i in 9"
        :key="i"
        :transform="`translate(${i * 8}, ${i * -4})`"
        d="M30 0 H240 Q400 0 400 160 V436"
      />
      <path
        v-for="i in 6"
        :key="i"
        :transform="`translate(${i * -7}, ${i * 4})`"
        d="M0 24 V300 Q0 460 160 460 H370"
      />
    </svg>
    <ResponsiveImage
      base="portrait"
      :widths="[400, 506]"
      sizes="(min-width: 76rem) 384px, (min-width: 46rem) 32vw, 27vw"
      :alt="t.hero.portraitAlt"
      :width="506"
      :height="633"
      eager
    />
  </div>
</template>

<style scoped>
.portrait {
  position: relative;
  aspect-ratio: 400 / 460;
}

.portrait__lines {
  position: absolute;
  inset: 0;
  overflow: visible;
  fill: none;
  stroke: rgb(var(--accent-rgb) / 0.34);
  stroke-width: 1;
}

.portrait :deep(picture),
.portrait :deep(img) {
  width: 100%;
  height: 100%;
}

.portrait :deep(picture) {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 6% 40% 6% 40% / 5% 35% 5% 35%;
}

.portrait :deep(img) {
  object-fit: cover;
  object-position: center 25%;
}
</style>
