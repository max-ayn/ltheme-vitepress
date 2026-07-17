<script setup lang="ts">
import { useData } from 'vitepress';

const { frontmatter } = useData()
</script>

<template>
  <h1>{{ frontmatter.title }}</h1>
  <p v-html="frontmatter.description" />

  <article>
    <slot />
  </article>
</template>
