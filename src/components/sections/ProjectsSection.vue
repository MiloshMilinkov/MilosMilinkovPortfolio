<script setup lang="ts">
import { ref } from 'vue'
import type { Project } from '../../data/types.ts'
import { projects } from '../../data/projects.ts'
import { cardSize, projectGroup } from '../../lib/projectLinks.ts'
import ProjectCard from '../projects/ProjectCard.vue'
import ProjectPreview from '../projects/ProjectPreview.vue'
import ProjectRow from '../projects/ProjectRow.vue'
import SectionHeading from '../ui/SectionHeading.vue'
import { useI18n } from '../../i18n/index.ts'

const { t } = useI18n()

const featured = projects.filter((p) => p.featured)
const groups = (['client', 'apps', 'concept'] as const)
  .map((id) => ({ id, items: featured.filter((p) => projectGroup(p) === id).map((p) => ({ p, size: cardSize(p) })) }))
  .filter((g) => g.items.length > 0)
const archive = projects.filter((p) => !p.featured)
const preview = ref<Project>()
</script>

<template>
  <section id="projects" class="section section--band projects" aria-labelledby="projects-title">
    <div class="container">
      <div class="projects__head">
        <SectionHeading id="projects-title" :title="t.projects.title" />
        <nav :aria-label="t.projects.navigation" class="projects__index">
          <a v-for="group in groups" :key="group.id" :href="`#work-${group.id}`">
            {{ t.projects.groups[group.id].label }}<span>{{ group.items.length }}</span>
          </a>
        </nav>
      </div>

      <div v-for="group in groups" :key="group.id" class="group" :class="`group--${group.id}`">
        <h3 :id="`work-${group.id}`" tabindex="-1" class="group__title">{{ t.projects.groups[group.id].title }}</h3>
        <ul class="group__grid" :aria-labelledby="`work-${group.id}`">
          <li
            v-for="{ p, size } in group.items"
            :id="`project-${p.id}`"
            :key="p.id"
            :class="{ 'group__feature': p.ownApp }"
            :data-project="p.id"
            :data-size="size"
            tabindex="-1"
          >
            <ProjectCard :project="p" :size="size" @preview="preview = $event" />
          </li>
        </ul>
      </div>

      <div v-if="archive.length" class="archive">
        <h3 class="archive__title">{{ t.projects.archiveTitle }}</h3>
        <ul class="archive__list">
          <ProjectRow v-for="p in archive" :key="p.id" :project="p" />
        </ul>
      </div>
    </div>
    <ProjectPreview v-if="preview" :project="preview" @close="preview = undefined" />
  </section>
</template>

<style scoped>
.projects {
  padding-top: clamp(2.5rem, 4.5vw, 4rem);
}

.projects__head,
.projects__index {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-3) var(--space-5);
}

.projects__head {
  margin-bottom: var(--space-4);
}

.projects__head :deep(.section-heading) {
  margin: 0;
}

.projects__index a {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  min-height: 2.75rem;
  font-size: var(--step--1);
  font-weight: 500;
  text-decoration: none;
}

.projects__index span {
  color: var(--accent);
  font-size: 0.85em;
  font-variant-numeric: tabular-nums;
}

.group + .group {
  margin-top: clamp(2.75rem, 5vw, 4rem);
}

.group__title {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
  color: var(--muted);
  font-size: var(--step-0);
  font-weight: 500;
}

.group__title::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border-strong);
}

.group__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 2vw, 1.5rem);
  list-style: none;
}

.group__grid li:target {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
  border-radius: var(--radius);
}

@media (min-width: 44rem) {
  .group__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .group--apps [data-size='small'] {
    grid-column: 1 / -1;
  }
}

/* In a two-column layout, give an unpaired demo the entire last row. */
@media (44rem <= width < 60rem) {
  .group--concept .group__grid > li:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    container-type: inline-size;
  }
}

@media (min-width: 60rem) {
  .group--apps .group__grid,
  .group--concept .group__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .group__feature {
    grid-column: 1 / -1;
  }
}

.archive {
  margin-top: var(--space-8);
}

.archive__title {
  margin-bottom: var(--space-4);
}

.archive__list {
  list-style: none;
  padding: 0;
}
</style>
