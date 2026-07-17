<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { groupWritingPostsByMonth, type WritingPost } from '../composables/writing'

const props = defineProps<{
  posts: WritingPost[]
}>()

const { site } = useData()
const groups = computed(() => groupWritingPostsByMonth(props.posts))

const archiveTitle = computed(() => `Posts by date — ${site.value.title}`)
</script>

<template>
  <div class="writing-archive" :aria-label="archiveTitle">
    <section v-for="group in groups" :key="group.key" class="writing-archive__group">
      <h2 class="writing-archive__month">{{ group.label }}</h2>
      <ul class="writing-archive__list">
        <li v-for="post in group.posts" :key="post.url" class="writing-archive__item">
          <a :href="withBase(post.url)">{{ post.title }}</a>
        </li>
      </ul>
    </section>
  </div>
</template>
