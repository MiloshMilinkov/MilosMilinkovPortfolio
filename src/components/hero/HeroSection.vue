<script setup lang="ts">
import { site } from '../../data/site.ts'
import { useI18n } from '../../i18n/index.ts'
import ExternalLink from '../ui/ExternalLink.vue'
import Icon from '../ui/Icon.vue'
import Portrait from './Portrait.vue'

const { t } = useI18n()
</script>

<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="container hero__grid">
      <div class="hero__identity">
        <p class="hero__location"><Icon name="pin" />{{ t.about.location }}</p>
        <h1 id="hero-title">{{ t.hero.headline }}</h1>
        <p class="hero__role">{{ t.hero.roleLine }}</p>
      </div>
      <Portrait class="hero__portrait" />
      <div class="hero__intro">
        <p class="hero__lede">{{ t.hero.lead }}</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="#projects">{{ t.hero.primary }}<Icon name="down" /></a>
          <a class="btn btn--ghost" href="#contact">{{ t.hero.secondary }}</a>
        </div>
        <div class="hero__links">
          <a href="#experience">{{ t.nav.experience }}<Icon name="down" /></a>
          <ExternalLink :href="site.github">{{ t.contact.labels.github }}<Icon name="external" /></ExternalLink>
          <ExternalLink :href="site.linkedin">{{ t.contact.labels.linkedin }}<Icon name="external" /></ExternalLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: clip;
  padding-block: clamp(3.25rem, 5.2vw, 5rem);
  background: radial-gradient(ellipse 48% 95% at 80% 48%, rgb(var(--accent-deep-rgb) / 0.17), transparent);
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
  column-gap: clamp(2rem, 6vw, 5.5rem);
}

.hero__identity {
  align-self: end;
}

.hero__location {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
  font-size: var(--step--1);
  font-weight: 500;
  color: var(--muted);
}

.hero__location svg {
  width: 1.1em;
  height: 1.1em;
  color: var(--accent);
}

h1 {
  font-size: clamp(3.25rem, 7.1vw, 6.45rem);
  font-weight: 620;
  line-height: 1.02;
  letter-spacing: -0.065em;
}

h1::after {
  content: '';
  display: inline-block;
  width: 0.12em;
  height: 0.12em;
  margin-left: 0.045em;
  background: var(--accent);
  border-radius: 50%;
}

.hero__role {
  margin: var(--space-3) 0 0;
  color: var(--accent);
  font-size: clamp(1.22rem, 2.15vw, 1.95rem);
  line-height: 1.25;
  letter-spacing: -0.025em;
  font-weight: 500;
  text-wrap: balance;
}

.hero__lede {
  margin: var(--space-5) 0 0;
  max-width: 48ch;
  color: var(--muted);
  font-size: clamp(1.08rem, 1rem + 0.35vw, 1.32rem);
  line-height: 1.55;
}

.hero__actions,
.hero__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.hero__links {
  gap: 0 var(--space-5);
  margin-top: var(--space-4);
}

.hero__links a {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: 2.75rem;
  text-decoration: none;
  font-size: var(--step--1);
  font-weight: 500;
  color: var(--muted);
}

.hero__links svg {
  width: 1em;
  height: 1em;
}

.hero__links a:hover {
  color: var(--accent);
}

.hero__portrait {
  grid-column: 2;
  grid-row: 1 / 3;
  align-self: center;
  width: 95%;
  justify-self: center;
}

@media (max-width: 45.99rem) {
  .hero {
    padding-block: clamp(2rem, 9vw, 3rem) 2rem;
  }

  .hero__grid {
    grid-template-columns: minmax(0, 1fr) 27%;
    column-gap: var(--space-3);
  }

  .hero__identity {
    align-self: center;
  }

  h1 {
    font-size: clamp(2.1rem, 9.1vw, 4.1rem);
  }

  .hero__location {
    margin-bottom: var(--space-2);
  }

  .hero__role {
    font-size: clamp(1.05rem, 4.6vw, 1.45rem);
    margin-top: var(--space-2);
  }

  .hero__portrait {
    grid-row: 1;
    width: 100%;
  }

  .hero__intro {
    grid-column: 1 / -1;
  }

  .hero__actions {
    margin-top: var(--space-5);
    gap: var(--space-2);
  }

  .hero__actions .btn {
    padding-inline: 0.95em;
    font-size: 1rem;
  }

  .hero__links {
    column-gap: var(--space-4);
  }
}
@media (max-width: 21.99rem) {
  h1 {
    font-size: 8.9vw;
  }

  .hero__actions .btn {
    padding-inline: 0.75em;
    font-size: var(--step--1);
  }
}
</style>
