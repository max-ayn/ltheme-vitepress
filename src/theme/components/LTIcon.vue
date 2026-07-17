<script setup lang="ts">
defineProps<{
  name: string
}>()
</script>

<template>
  <i class="feather" :data-feather="name" aria-hidden="true" />
</template>
