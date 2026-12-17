<script setup lang="ts">
import { site } from '../../data/site.ts'
import { LOCALES, localeInfo, useI18n } from '../../i18n/index.ts'
import Icon from '../ui/Icon.vue'

const { t, locale } = useI18n()
const otherLocales = LOCALES.filter((l) => l !== locale)
</script>

<template>
  <section id="hosting" class="hosting container" aria-labelledby="hosting-title">
    <div class="hosting__panel">
      <div>
        <h2 id="hosting-title">{{ t.hosting.title }}</h2>
        <p>{{ t.hosting.lede }}</p>
      </div>
      <div class="hosting__guides">
        <a class="btn btn--ghost" :href="site.guide(locale)" download type="application/pdf">
          <Icon name="download" />{{ t.hosting.guideButton }}
        </a>
        <p>
          {{ t.hosting.guideOther }}
          <a
            v-for="l in otherLocales"
            :key="l"
            :href="site.guide(l)"
            :hreflang="localeInfo[l].htmlLang"
            :lang="localeInfo[l].htmlLang"
            download
            type="application/pdf"
          >{{ localeInfo[l].name }}</a>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hosting {
  padding-bottom: var(--space-7);
}

.hosting__panel {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-5);
  padding: clamp(1.25rem, 3vw, 2.5rem);
  border-radius: var(--radius);
  background: var(--surface);
}

.hosting__panel > :first-child {
  flex: 1 1 28rem;
}

h2 {
  font-size: var(--step-2);
}

p {
  margin: var(--space-3) 0 0;
  color: var(--muted);
}

.hosting__guides {
  max-width: 100%;
}

.hosting__guides .btn {
  text-align: center;
  font-size: 1rem;
}

.hosting__guides p {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--space-3);
  font-size: var(--step--1);
}

.hosting__guides p a {
  padding-block: var(--space-1);
}
</style>
