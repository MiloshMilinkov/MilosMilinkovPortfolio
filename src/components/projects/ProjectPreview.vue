<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Project } from '../../data/types.ts'
import { useI18n } from '../../i18n/index.ts'
import Icon from '../ui/Icon.vue'

defineProps<{ project: Project }>()
defineEmits<{ close: [] }>()

const { t } = useI18n()
const dialog = ref<HTMLDialogElement>()
const actualSize = ref(false)

onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog ref="dialog" aria-labelledby="preview-title" @click.self="dialog?.close()" @close="$emit('close')">
    <div class="preview__bar">
      <strong id="preview-title">{{ project.title }}</strong>
      <button
        type="button"
        :aria-label="t.projects.actualSize"
        :title="t.projects.actualSize"
        :aria-pressed="actualSize"
        @click="actualSize = !actualSize"
      >
        <Icon :name="actualSize ? 'fit' : 'zoom'" />
      </button>
      <button type="button" :aria-label="t.projects.close" autofocus @click="dialog?.close()">
        <Icon name="close" />
      </button>
    </div>
    <div class="preview__canvas" :class="{ 'is-zoomed': actualSize }" :tabindex="actualSize ? 0 : undefined">
      <img
        :src="`/images/projects/${project.image}-1280.webp`"
        :alt="(project.desktop || project.ownApp ? t.projects.appScreenshotAlt : t.projects.screenshotAlt)(project.title)"
        width="1280"
        height="800"
      />
    </div>
  </dialog>
</template>

<style scoped>
dialog {
  padding: 0;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  width: min(1282px, 96vw);
  max-width: none;
  max-height: 96dvh;
}

dialog[open] {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
}

dialog::backdrop {
  background: rgb(var(--bg-rgb) / 0.9);
}

.preview__bar {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
}

strong {
  margin-right: auto;
  font-size: 1rem;
  line-height: 1.25;
}

button {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  flex: none;
  border: none;
  border-radius: 50%;
  background: var(--surface-3);
  cursor: pointer;
}

button:hover,
button[aria-pressed='true'] {
  color: var(--accent);
}

svg {
  width: 1.3rem;
}

.preview__canvas {
  overflow: auto;
  overscroll-behavior: contain;
  outline-offset: -3px;
}

img {
  width: 100%;
  max-height: calc(96dvh - 5rem);
  object-fit: contain;
}

.is-zoomed img {
  max-height: none;
  max-width: none;
  width: 1280px;
}

@media (min-width: 1340px) and (min-height: 920px) {
  button[aria-pressed] {
    display: none;
  }
}
</style>
