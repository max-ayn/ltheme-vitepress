<script setup lang="ts">
import { onContentUpdated, useData } from 'vitepress'
import feather from 'feather-icons'
import LTArticle from './components/LTArticle.vue'
import LTPage from './components/LTPage.vue'
import LTSidebar from './components/LTSidebar.vue'
import LTFooter from './components/LTFooter.vue'

// https://vitepress.dev/reference/runtime-api#usedata
const { frontmatter, page } = useData()

// Runs on first load and after every client-side navigation.
onContentUpdated(() => {
  feather.replace()
})

// VitePress' router intercepts hash links, so focus has to be moved by hand.
function focusContent(): void {
  document.getElementById('content')?.focus({ preventScroll: true })
}
</script>

<template>
  <a class="skip-link" href="#content" @click="focusContent">Skip to content</a>

  <div class="main-layout">
    <LTSidebar>
      <template #sidebar-badge>
        <slot name="sidebar-badge" />
      </template>
    </LTSidebar>

    <main id="content" tabindex="-1" :class="{ home: frontmatter.layout === 'home' }">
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
