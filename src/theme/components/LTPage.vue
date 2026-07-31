<script setup lang="ts">
import { useData } from 'vitepress';

const { frontmatter } = useData()
</script>

<template>
  <h1 v-if="frontmatter.title">{{ frontmatter.title }}</h1>
  <p v-if="frontmatter.description" v-html="frontmatter.description" />

  <article>
    <slot />
  </article>
</template>
