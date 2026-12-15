<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import LTArticle from './LTArticle.vue'
import { POSTS_PER_PAGE, type PostData } from '../composables/writing'

const props = defineProps<{
  posts: PostData[]
}>()

const { frontmatter, site } = useData()

// Pagination is handled entirely on the client via a `?page=N` query, so no
// per-page routes (and no `[page].paths.js`) need to be generated at build
// time. Page 1 is the bare home URL.
const currentPage = ref(1)

function readPageFromUrl(): void {
  if (typeof window === 'undefined') return
  const raw = Number(new URLSearchParams(window.location.search).get('page'))
  currentPage.value = Number.isInteger(raw) && raw > 1 ? raw : 1
}

onMounted(() => {
  readPageFromUrl()
  window.addEventListener('popstate', readPageFromUrl)
})

onBeforeUnmount(() => {
  window.removeEventListener('popstate', readPageFromUrl)
})

const totalPages = computed(() => Math.max(1, Math.ceil(props.posts.length / POSTS_PER_PAGE)))

const pagePosts = computed(() => {
  const start = (currentPage.value - 1) * POSTS_PER_PAGE
  return props.posts.slice(start, start + POSTS_PER_PAGE)
})

function pageHref(page: number): string {
  return page > 1 ? `${withBase('/')}?page=${page}` : withBase('/')
}

// VitePress' router already handles the URL, the history entry and the scroll
// position; only the visible page has to follow. Modified clicks (new tab or
// window) are left to the browser.
function goTo(event: MouseEvent, page: number): void {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  currentPage.value = page
}
</script>

<template>
  <div class="home">
    <h1 class="visually-hidden">{{ frontmatter.title || site.title }}</h1>
    <template v-for="(post, index) in pagePosts" :key="post.url">
      <LTArticle :frontmatter="post.frontmatter" :url="post.url" heading-tag="h2">
        <div v-html="post.html" />
      </LTArticle>
      <hr v-if="index < pagePosts.length - 1" class="separator">
    </template>

    <footer v-if="totalPages > 1" class="paginator">
      <a v-if="currentPage > 1" :href="pageHref(currentPage - 1)" @click="goTo($event, currentPage - 1)">&larr; Press into the future</a>
      <span v-else class="hide">&larr; Press into the future</span>

      <span>Page {{ currentPage }} of {{ totalPages }}</span>

      <a v-if="currentPage < totalPages" :href="pageHref(currentPage + 1)" @click="goTo($event, currentPage + 1)">Retreat into the past &rarr;</a>
      <span v-else class="hide">Retreat into the past &rarr;</span>
    </footer>
  </div>
</template>
