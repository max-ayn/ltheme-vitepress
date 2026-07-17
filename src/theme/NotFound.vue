<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <div class="not-found">
    <p class="not-found__code">404</p>
    <h1 class="not-found__title">Page Not Found</h1>
    <hr class="not-found__divider">
    <blockquote class="not-found__quote">
      But if you don't change your direction, and if you keep looking, you may end up where you are heading.
    </blockquote>
    <p class="not-found__action">
      <a :href="withBase('/')">Take me home</a>
    </p>
  </div>
</template>
