<script setup lang="ts">
import { withBase } from 'vitepress'
import { useArticle } from '../composables/article'

const props = defineProps<{
  frontmatter?: Record<string, unknown>
  url?: string
  /** Heading tag for the title: `h1` on an article page, `h2` in lists such as the home page. */
  headingTag?: 'h1' | 'h2'
}>()

const { hasMeta, hasTags, meta, title } = useArticle(() => props.frontmatter)
</script>

<template>
  <component :is="headingTag ?? 'h1'" v-if="title" class="article-title">
    <a v-if="url" :href="withBase(url)">{{ title }}</a>
    <template v-else>{{ title }}</template>
  </component>

  <div v-if="hasMeta" class="writing-meta" aria-label="Post metadata">
    <p v-if="meta.author.value" class="writing-meta__line writing-meta__author">{{ meta.author.value }}</p>
    <p v-if="meta.date.value" class="writing-meta__line writing-meta__date">{{ meta.date.value }}</p>
    <p v-if="meta.categories.value.length > 0" class="writing-meta__line writing-meta__categories">
      Categorized as
      <template v-for="item in meta.categories.value" :key="item.label">
        <a class="writing-meta__category" :href="withBase(item.path)">{{ item.label }}</a>{{ item.separator }}
      </template>
    </p>
  </div>

  <article>
    <slot />
  </article>

  <footer v-if="hasTags" class="writing-tags de-emphasize">
    Tagged with
    <template v-for="item in meta.tags.value" :key="item.label">
      <a class="writing-tags__tag" :href="withBase(item.path)">{{ item.label }}</a>{{ item.separator }}
    </template>
  </footer>
</template>
