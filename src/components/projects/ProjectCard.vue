<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '../../data/types.ts'
import { type CardSize, resolveProjectLink } from '../../lib/projectLinks.ts'
import ExternalLink from '../ui/ExternalLink.vue'
import Icon from '../ui/Icon.vue'
import ResponsiveImage from '../ui/ResponsiveImage.vue'
import SchematicArt from '../ui/SchematicArt.vue'
import StatusBadge from '../ui/StatusBadge.vue'
import { useI18n } from '../../i18n/index.ts'

/** Image `sizes` per card size; must match the column breakpoints in ProjectsSection. */
const half = '(min-width: 44rem) 47vw, calc(100vw - 2rem)'

const props = withDefaults(defineProps<{ project: Project; size?: CardSize }>(), { size: 'medium' })
const emit = defineEmits<{ preview: [project: Project] }>()
const { t } = useI18n()
const sizes = computed(() => {
  if (props.project.ownApp) return `(min-width: 60rem) 640px, ${half}`
  return props.size === 'large' ? `(min-width: 76rem) 564px, ${half}` : `(min-width: 60rem) 370px, ${half}`
})
const text = computed(() => t.projects.items[props.project.id]!)
const link = computed(() => resolveProjectLink(props.project, t.projects.links))
/** Live websites sit in a browser frame that shows their address. */
const host = computed(() => (props.project.liveUrl ? new URL(props.project.liveUrl).host : null))

/**
 * A click anywhere on the card follows its primary link (the brief: "when clicked,
 * take the user to that website"). Keyboard and screen-reader users get the one
 * real link; clicks on links, buttons, the features toggle or while selecting text are left alone.
 */
function onCardClick(event: MouseEvent) {
  if (!link.value.primary) return
  const target = event.target as HTMLElement
  if (target.closest('a, button, details') || window.getSelection()?.toString()) return
  ;(event.currentTarget as HTMLElement).querySelector<HTMLAnchorElement>('.project__primary')?.click()
}
</script>

<template>
  <article
    class="project card"
    :class="[
      `project--${size}`,
      { 'project--linked': link.primary, 'project--compact': !project.image, 'project--feature': project.ownApp },
    ]"
    @click="onCardClick"
  >
    <div class="project__media">
      <div v-if="host" class="browser-bar" aria-hidden="true">
        <span class="browser-bar__dots"><i /><i /><i /></span>
        <span class="browser-bar__url"><Icon name="lock" /><span class="browser-bar__host">{{ host }}</span></span>
      </div>
      <div class="project__shot">
        <ResponsiveImage
          v-if="project.image"
          :base="`projects/${project.image}`"
          :widths="[640, 960, 1280]"
          :sizes="sizes"
          :alt="(project.desktop || project.ownApp ? t.projects.appScreenshotAlt : t.projects.screenshotAlt)(project.title)"
          :width="1280"
          :height="800"
        />
        <SchematicArt v-else :seed="project.id" />
        <button
          v-if="project.image"
          class="project__expand"
          type="button"
          :aria-label="t.projects.enlarge(project.title)"
          aria-haspopup="dialog"
          @click="emit('preview', project)"
        >
          <Icon name="expand" />
        </button>
      </div>
    </div>

    <div class="project__body">
      <p class="project__meta">
        <StatusBadge :status="project.status" />
        <span class="project__kind">{{ text.kind }}</span>
        <span v-if="text.year ?? project.year" class="project__year">{{ text.year ?? project.year }}</span>
      </p>
      <h4 class="project__title">{{ project.title }}</h4>
      <p class="project__summary">{{ text.summary }}</p>
      <!-- Large cards list their features; smaller cards fold them away to keep the grid easy to scan. -->
      <component :is="size === 'large' ? 'div' : 'details'" v-if="text.highlights.length" class="project__features">
        <summary v-if="size !== 'large'">{{ t.projects.highlightsLabel }}<span class="sr-only"> · {{ project.title }}</span></summary>
        <ul class="project__highlights check-list">
          <li v-for="(h, i) in text.highlights" :key="i"><Icon name="check" />{{ h }}</li>
        </ul>
      </component>

      <div class="project__footer">
        <p v-if="link.note" class="project__note">{{ link.note }}</p>
        <div v-if="link.primary || link.secondary" class="project__actions">
          <ExternalLink
            v-if="link.primary"
            :href="link.primary.href"
            class="project__primary"
          >
            {{ link.primary.label }}<span class="sr-only"> · {{ project.title }}</span><Icon name="external" />
          </ExternalLink>
          <ExternalLink v-if="link.secondary" :href="link.secondary.href" class="project__secondary">
            {{ link.secondary.label }}<span class="sr-only"> · {{ project.title }}</span>
          </ExternalLink>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  transition: border-color 0.2s;
}

.project--linked {
  cursor: pointer;
}

.project--linked:hover,
.project--linked:focus-within {
  border-color: rgb(var(--accent-rgb) / 0.4);
}

/* Media: a screenshot (in a browser frame for live sites) or generated art. */
.project__media {
  position: relative;
  overflow: hidden;
  background: var(--surface-2);
  box-shadow: 0 0 0 1px var(--border);
}

.browser-bar {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 2.25rem;
  padding: 0 var(--space-3);
  background: var(--surface-3);
  border-bottom: 1px solid var(--border);
}

.browser-bar__dots {
  display: inline-flex;
  gap: 6px;
  flex: none;
}

.browser-bar__dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.18);
}

.browser-bar__dots i:first-child {
  background: var(--dot-close);
}

.browser-bar__dots i:nth-child(2) {
  background: var(--dot-min);
}

.browser-bar__dots i:last-child {
  background: var(--mint);
}

.browser-bar__url {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  min-width: 0;
  max-width: 100%;
  margin-inline: auto;
  padding: 0.15em 0.65em;
  overflow: hidden;
  border-radius: 999px;
  background: rgb(0 0 0 / 0.22);
  color: var(--muted);
  font-size: 0.75rem;
  white-space: nowrap;
}

.browser-bar__host {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 22rem), (60rem <= width < 73rem) {
  .browser-bar__dots {
    display: none;
  }
}

.browser-bar__url :deep(svg) {
  width: 0.85em;
  height: 0.85em;
  flex: none;
  color: var(--mint);
}

.project__shot {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.project__shot :deep(picture),
.project__shot :deep(img) {
  width: 100%;
  height: 100%;
}

.project__shot :deep(img) {
  object-fit: cover;
  object-position: top;
  transition: transform 0.35s var(--ease-out);
}

.project__expand {
  position: absolute;
  right: var(--space-2);
  bottom: var(--space-2);
  width: 2.75rem;
  height: 2.75rem;
  display: grid;
  place-items: center;
  cursor: zoom-in;
  background: rgb(var(--bg-rgb) / 0.88);
  color: var(--text);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
}

.project__expand svg {
  width: 1.25rem;
}

.project__expand:hover,
.project__expand:focus-visible {
  background: var(--accent);
  color: var(--bg);
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .project__media:hover .project__shot :deep(img) {
    transform: scale(1.018);
  }
}

/* Body */
.project__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--space-3);
  padding: clamp(1.125rem, 2vw, 1.65rem);
  padding-bottom: var(--space-4);
}

.project__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) var(--space-3);
  margin: 0;
  font-size: var(--step--1);
}

.project__year {
  color: var(--subtle);
  font-variant-numeric: tabular-nums;
}

.project__title {
  font-size: clamp(1.35rem, 2vw, 1.75rem);
  letter-spacing: -0.028em;
}

.project__kind {
  flex: 1 1 6rem;
  color: var(--muted);
  line-height: 1.4;
}

.project__summary {
  margin: 0;
  color: var(--muted);
  line-height: 1.55;
  font-size: 1rem;
}

.project--large .project__summary,
.project--feature .project__summary {
  font-size: var(--step-0);
  color: var(--text);
}

.project__highlights {
  display: grid;
  gap: var(--space-2);
  color: var(--muted);
  font-size: var(--step--1);
  line-height: 1.6;
}

/* Features toggle (smaller cards) */
details.project__features summary {
  display: inline-flex;
  align-items: center;
  min-height: 2.5rem;
  gap: var(--space-2);
  color: var(--text);
  font-size: var(--step--1);
  font-weight: 600;
  list-style: none;
  cursor: pointer;
}

details.project__features summary::-webkit-details-marker {
  display: none;
}

/* Chevron: points down when closed, up when open. */
details.project__features summary::after {
  content: '';
  width: 0.45rem;
  height: 0.45rem;
  margin-top: -0.2rem;
  border-right: 2px solid var(--accent);
  border-bottom: 2px solid var(--accent);
  transform: rotate(45deg);
  transition: transform 0.2s var(--ease-out);
}

details.project__features[open] summary::after {
  margin-top: 0.2rem;
  transform: rotate(-135deg);
}

details.project__features summary:hover {
  color: var(--accent);
}

details.project__features .project__highlights {
  margin-top: var(--space-3);
}

.project__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  flex-wrap: wrap;
  margin-top: auto;
  padding-top: var(--space-2);
  border-top: 1px solid var(--border);
}

.project__note {
  margin: 0;
  color: var(--subtle);
  font-size: var(--step--1);
}

.project__actions {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  flex-wrap: wrap;
}

.project__actions a {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  min-height: 2.75rem;
  font-size: var(--step--1);
  font-weight: 600;
  text-decoration: none;
}

.project__actions a:hover {
  text-decoration: underline;
}

.project__primary {
  color: var(--accent);
}

.project__primary svg {
  width: 1.05em;
  height: 1.05em;
}

.project__secondary {
  color: var(--muted);
}

.project--compact {
  box-shadow: none;
  background: transparent;
  border-radius: 0;
  border-width: 1px 0 0;
}

.project--compact .project__media {
  display: none;
}

.project--compact .project__body {
  padding-inline: 0;
  gap: var(--space-2);
}

.project--compact .project__footer {
  border: none;
  padding: 0;
}

@media (min-width: 44rem) {
  .project--compact {
    flex-direction: row;
    align-items: center;
    gap: var(--space-5);
  }

  .project--compact .project__media {
    display: block;
    width: 16%;
    border-radius: var(--radius-sm);
  }

  .project--compact .project__body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(11rem, 24%);
    column-gap: var(--space-5);
  }

  .project--compact .project__footer {
    grid-column: 2;
    grid-row: 1 / 5;
    align-content: center;
    margin: 0;
  }
}

@container (min-width: 38rem) {
  .project--small {
    flex-direction: row;
    align-items: center;
  }

  .project--small .project__media {
    width: 50%;
  }
}

@media (min-width: 60rem) {
  .project--feature {
    flex-direction: row;
    align-items: center;
  }

  .project--feature .project__media {
    width: 55%;
  }

  .project--feature .project__body {
    padding: clamp(1.5rem, 3vw, 2.75rem);
  }

  .project--feature .project__title {
    font-size: var(--step-3);
  }
}
</style>
