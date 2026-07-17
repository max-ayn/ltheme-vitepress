<!--
  "Open to work" badge — optional, and NOT wired into the theme by default.

  How to invoke it: the theme's Layout exposes a `sidebar-badge` slot. Fill that
  slot from your site's `docs/.vitepress/theme/index.ts` by wrapping the Layout:

    import { h } from 'vue'
    import Theme, { OpenToWorkBadge } from 'ltheme/theme'

    export default {
      ...Theme,
      Layout: () =>
        h(Theme.Layout, null, {
          'sidebar-badge': () => h(OpenToWorkBadge)
        })
    }

  To hide it again, revert that file to `export default Theme`. Customize the
  label/link by editing the `openToWork` object below.
-->

<script setup lang="ts">
import { withBase } from 'vitepress';

const openToWork = {
  text: 'Open to work',
  link: '/contact'
}
</script>

<template>
  <div v-if="openToWork?.text" class="open-to-work">
    <a v-if="openToWork.link" class="status-badge" :href="withBase(openToWork.link)">
      {{ openToWork.text }}
    </a>
    <span v-else class="status-badge">
      {{ openToWork.text }}
    </span>
  </div>
</template>
