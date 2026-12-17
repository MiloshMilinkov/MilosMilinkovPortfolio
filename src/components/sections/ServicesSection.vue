<script setup lang="ts">
import { services } from '../../data/services.ts'
import { useI18n } from '../../i18n/index.ts'
import Icon from '../ui/Icon.vue'
import SectionHeading from '../ui/SectionHeading.vue'
import ServiceArt from '../ui/ServiceArt.vue'

const { t } = useI18n()
</script>

<template>
  <section id="services" class="section services" aria-labelledby="services-title">
    <div class="container">
      <SectionHeading id="services-title" :title="t.services.title" :lede="t.services.lede" />

      <ul class="services__grid">
        <li v-for="id in services" :key="id" class="service">
          <div class="service__art"><ServiceArt :kind="id" /></div>
          <h3>{{ t.services.items[id].title }}</h3>
          <p class="service__summary">{{ t.services.items[id].summary }}</p>
          <ul class="service__includes check-list" :aria-label="t.services.includesLabel(t.services.items[id].title)">
            <li v-for="item in t.services.items[id].includes" :key="item"><Icon name="check" />{{ item }}</li>
          </ul>
        </li>
      </ul>

      <div class="services__cta">
        <p>{{ t.services.ctaText }}</p>
        <a class="btn btn--primary" href="#contact">{{ t.services.ctaButton }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
  list-style: none;
}

.services {
  padding-bottom: 0;
}

.service {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 30%;
  align-content: start;
  align-items: center;
  gap: var(--space-3);
  padding: clamp(1.125rem, 2.25vw, 2rem);
  border-radius: var(--radius);
  background: var(--surface);
}

.service__art {
  grid-area: 1 / 2;
}

.service__summary,
.service__includes {
  grid-column: 1 / -1;
}

.service__summary {
  font-size: 1rem;
  margin: 0;
  color: var(--muted);
}

.service__includes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-2) var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
  font-size: var(--step--1);
}

.services__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-4);
  padding-top: var(--space-5);
}

.services__cta p {
  margin: 0;
  color: var(--muted);
  max-width: 52ch;
}

@media (max-width: 49.99rem) {
  .services__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 25rem), (50rem <= width < 60rem) {
  .service__includes {
    grid-template-columns: 1fr;
  }
}
</style>
