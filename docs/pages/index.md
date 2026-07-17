---
layout: home

title: LTheme
---

<script setup lang="ts">
import { data as posts } from './posts.data'
import LTHome from '../../src/theme/components/LTHome.vue'
</script>

<LTHome :posts="posts" />
