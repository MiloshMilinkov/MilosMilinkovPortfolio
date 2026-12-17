<script setup lang="ts">
import Monogram from './components/ui/Monogram.vue'
import { site } from './data/site.ts'
import { useI18n } from './i18n/index.ts'

const { t } = useI18n()
</script>

<template>
  <div class="container error-page">
    <header>
      <a href="/"><Monogram :size="32" />{{ site.name }}</a>
    </header>
    <main>
      <p class="error-page__code">{{ t.error.code }}</p>
      <h1>{{ t.error.title }}</h1>
      <p>{{ t.error.message }}</p>
      <a class="btn btn--primary" href="/">{{ t.error.back }}</a>
    </main>
  </div>
</template>
