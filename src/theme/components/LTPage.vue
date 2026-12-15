<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { frontmatter } = useData()

// `description` is only used for the meta tag; `subtitle` is the visible line under the title.
const title = computed<string>(() => frontmatter.value['title'] ?? '')
const subtitle = computed<string>(() => frontmatter.value['subtitle'] ?? '')
</script>

<template>
  <h1 v-if="title">{{ title }}</h1>
  <p v-if="subtitle" v-html="subtitle" />

  <article>
    <slot />
  </article>
</template>
