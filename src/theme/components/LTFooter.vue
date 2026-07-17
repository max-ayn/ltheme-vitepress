<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { currentYear } from '../support/date'
import type { ThemeConfig } from '../types'

const { site, theme } = useData<ThemeConfig>()

const footer = theme.value.footer
const imprint = footer?.imprint
const copyright = footer?.text
const since = footer?.since ?? currentYear
</script>

<template>
  <footer class="copyright de-emphasize">
    <p>
      <!-- custom text OR default -->
      <span v-if="copyright">{{ copyright }}</span>
      <span v-else>
        Copyright © {{ site.title }},
        {{ since }} - {{ currentYear }}.
      </span>

      <!-- imprint link, shown by default -->
      <a v-if="imprint?.show === true" :href="withBase(imprint?.link ?? '/imprint')">
        {{ imprint?.text ?? 'Imprint' }}
      </a>
    </p>
  </footer>
</template>
