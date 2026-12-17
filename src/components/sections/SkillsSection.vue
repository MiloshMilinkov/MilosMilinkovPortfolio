<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '../../i18n/index.ts'
import { projects } from '../../data/projects.ts'
import { site } from '../../data/site.ts'
import { skillGroups, skills } from '../../data/skills.ts'
import type { Skill, SkillGroup } from '../../data/types.ts'
import { projectsUsing } from '../../lib/skillUsage.ts'
import ExternalLink from '../ui/ExternalLink.vue'
import SectionHeading from '../ui/SectionHeading.vue'

const { t } = useI18n()
const activeGroup = ref<SkillGroup>(skillGroups[0])
const selected = ref<Skill | null>(null)
const tabRefs = ref<HTMLButtonElement[]>([])

const groups = skillGroups.map((group) => ({
  group,
  entries: skills.filter((skill) => skill.group === group).map((skill) => ({
    skill,
    examples: projectsUsing(projects, skill.id),
  })),
}))

function selectTab(index: number, focus = false) {
  const count = skillGroups.length
  const i = (index + count) % count
  const group = skillGroups[i]
  if (!group) return
  if (activeGroup.value !== group) selected.value = null
  activeGroup.value = group
  if (focus) tabRefs.value[i]?.focus()
}

/** ARIA tabs pattern: arrows wrap, Home/End jump; selection follows focus. */
function onTabKeydown(event: KeyboardEvent, index: number) {
  const keys: Record<string, number> = {
    ArrowRight: index + 1,
    ArrowDown: index + 1,
    ArrowLeft: index - 1,
    ArrowUp: index - 1,
    Home: 0,
    End: skillGroups.length - 1,
  }
  const next = keys[event.key]
  if (next === undefined) return
  event.preventDefault()
  selectTab(next, true)
}

function toggleSkill(skill: Skill) {
  selected.value = selected.value?.id === skill.id ? null : skill
}
</script>

<template>
  <section id="skills" class="section section--band skills" aria-labelledby="skills-title">
    <div class="container">
      <SectionHeading id="skills-title" :title="t.skills.title" :lede="t.skills.lede" />

      <div class="skills__console card">
        <div class="skills__tabs" role="tablist" :aria-label="t.skills.tablistLabel" aria-orientation="horizontal">
          <button
            v-for="(group, i) in skillGroups"
            :id="`tab-${group}`"
            :key="group"
            ref="tabRefs"
            class="skills__tab"
            type="button"
            role="tab"
            :aria-selected="activeGroup === group ? 'true' : 'false'"
            :aria-controls="`panel-${group}`"
            :tabindex="activeGroup === group ? 0 : -1"
            @click="selectTab(i)"
            @keydown="onTabKeydown($event, i)"
          >
            {{ t.skills.groups[group].label }}
          </button>
        </div>

        <div class="skills__panels">
          <div
            v-for="{ group, entries } in groups"
            :id="`panel-${group}`"
            :key="group"
            class="skills__panel"
            role="tabpanel"
            :aria-labelledby="`tab-${group}`"
            tabindex="0"
            :hidden="activeGroup !== group"
          >
            <p class="skills__blurb">{{ t.skills.groups[group].blurb }}</p>
            <ul class="skills__grid">
              <li v-for="{ skill, examples } in entries" :key="skill.id">
                <component
                  :is="examples.length ? 'button' : 'div'"
                  class="skill"
                  :type="examples.length ? 'button' : undefined"
                  :aria-pressed="examples.length ? selected?.id === skill.id : undefined"
                  @click="examples.length && toggleSkill(skill)"
                >
                  <span class="skill__label">{{ skill.label }}</span>
                  <span class="skill__meta">
                    <span>{{ t.skills.tiers[skill.tier] }}</span>
                    <span v-if="examples.length">{{ t.skills.usedIn(examples.length) }}</span>
                  </span>
                </component>
                <div v-if="selected?.id === skill.id" class="readout" aria-live="polite">
                  <ul :aria-label="t.skills.readoutIn">
                    <li v-for="project in examples" :key="project.id">
                      <a :href="`#project-${project.id}`">{{ project.title }}</a>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p class="skills__workflow">
        {{ t.skills.workflowText }}
        <ExternalLink :href="site.workflow">{{ t.skills.workflowLink }}</ExternalLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.skills__workflow {
  margin: var(--space-5) 0 0;
  color: var(--muted);
  max-width: 80ch;
  font-size: 1rem;
}

.skills__console {
  padding: clamp(1rem, 0.75rem + 1.2vw, 2rem);
}

/* Segmented control */
.skills__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--border-strong);
}

.skills__tab {
  padding: 0.5em 0.85em;
  min-height: 2.75rem;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--muted);
  font-size: var(--step--1);
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 32rem) {
  .skills__tab {
    padding-inline: 0.5em;
    flex-grow: 1;
  }
}

.skills__tab:hover {
  color: var(--text);
}

.skills__tab[aria-selected='true'] {
  background: var(--accent-soft);
  color: var(--accent);
}

.skills__panels {
  margin-top: var(--space-5);
  min-width: 0;
}

.skills__panel:focus-visible {
  outline-offset: 6px;
}

.skills__blurb {
  color: var(--muted);
  margin-bottom: var(--space-5);
}

.skills__grid {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: var(--space-3);
}

.skill {
  display: grid;
  gap: var(--space-2);
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: rgb(255 255 255 / 0.03);
  text-align: left;
  transition:
    border-color 0.15s,
    background-color 0.15s;
}

button.skill {
  cursor: pointer;
}

button.skill:hover {
  border-color: var(--border-strong);
  background: rgb(255 255 255 / 0.05);
}

.skill[aria-pressed='true'] {
  border-color: rgb(var(--accent-rgb) / 0.55);
  background: var(--accent-soft);
}

.skill__label {
  font-weight: 600;
  color: var(--text);
}

.skill__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1) var(--space-3);
  justify-content: space-between;
  font-size: var(--step--1);
  color: var(--muted);
}

.readout {
  font-size: var(--step--1);
  padding: var(--space-3) var(--space-4);
  color: var(--muted);
}

.readout ul {
  list-style: none;
}

.readout a {
  display: inline-block;
  padding-block: var(--space-1);
}
</style>
