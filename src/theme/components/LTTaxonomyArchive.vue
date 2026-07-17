<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import {
  collectWritingCategories,
  collectWritingTags,
  filterWritingPostsByCategory,
  filterWritingPostsByTag,
  formatWritingDate,
  type WritingPost,
  slugifyCategory
} from '../composables/writing'

const props = defineProps<{
  posts: WritingPost[]
  kind: 'categories' | 'tags'
  term?: string
}>()

const posts = computed(() => props.posts)
const termFromHash = ref('')

function readHash(): void {
  if (typeof window === 'undefined') return
  termFromHash.value = slugifyCategory(window.location.hash.replace(/^#/, ''))
}

onMounted(() => {
  readHash()
  window.addEventListener('hashchange', readHash)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', readHash)
})

const noun = computed(() => (props.kind === 'tags' ? 'tag' : 'category'))

const terms = computed(() =>
  props.kind === 'tags' ? collectWritingTags(posts.value) : collectWritingCategories(posts.value)
)

const activeTermSlug = computed(() => (props.term ? slugifyCategory(props.term) : termFromHash.value))

const activeTerm = computed(() => terms.value.find((term) => term.slug === activeTermSlug.value))

const filteredPosts = computed(() => {
  if (!activeTermSlug.value) return []
  return props.kind === 'tags'
    ? filterWritingPostsByTag(posts.value, activeTermSlug.value)
    : filterWritingPostsByCategory(posts.value, activeTermSlug.value)
})
</script>

<template>
  <div class="writing-archive" :aria-label="activeTerm ? `Posts in ${activeTerm.label}` : `Writing ${kind}`">
    <template v-if="activeTerm">
      <h2 class="writing-archive__month">{{ activeTerm.label }}</h2>

      <ul v-if="filteredPosts.length > 0" class="writing-archive__list">
        <li v-for="post in filteredPosts" :key="post.url" class="writing-archive__item">
          <strong><a :href="withBase(post.url)">{{ post.title }}</a></strong>
          <span class="writing-archive__date"> — {{ formatWritingDate(post.date) }}</span>
        </li>
      </ul>

      <p v-else>No articles found for this {{ noun }}.</p>
    </template>

    <template v-else>
      <p>Select a {{ noun }} to browse related articles.</p>

      <ul v-if="terms.length > 0" class="vault">
        <li v-for="term in terms" :key="term.slug">
          <a :href="withBase(term.path)">{{ term.label }}</a> ({{ term.count }})
        </li>
      </ul>
    </template>
  </div>
</template>
