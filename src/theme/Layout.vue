<script setup lang="ts">
import { onMounted } from 'vue'
import { useData } from 'vitepress'
import feather from 'feather-icons'
import LTArticle from './components/LTArticle.vue'
import LTPage from './components/LTPage.vue'
import LTSidebar from './components/LTSidebar.vue'
import LTFooter from './components/LTFooter.vue'

// https://vitepress.dev/reference/runtime-api#usedata
const { frontmatter, page } = useData()

onMounted(() => {
  feather.replace()
})
</script>

<template>
  <div class="main-layout">
    <LTSidebar>
      <template #sidebar-badge>
        <slot name="sidebar-badge" />
      </template>
    </LTSidebar>

    <main id="content" :class="{ home: frontmatter.layout === 'home' }">
      <Content v-if="frontmatter.layout === 'home'" />

      <LTArticle v-else-if="frontmatter.layout === 'article'">
        <Content />
      </LTArticle>

      <Content v-else-if="page.isNotFound" />

      <template v-else>
        <LTPage>
          <Content />
        </LTPage>
      </template>

      <LTFooter />
    </main>
  </div>
</template>
