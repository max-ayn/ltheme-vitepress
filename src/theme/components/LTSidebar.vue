<script setup lang="ts">
import { useData } from 'vitepress'
import { useSidebar } from '../composables/sidebar'
import LTIcon from './LTIcon.vue'

const {
  sidebarConfig,
  avatarSrc,
  socialLinks,
  isActive,
  isExternal,
  resolveHref,
} = useSidebar()

const { site } = useData()
</script>

<template>
  <aside class="sidebar">
    <div class="logo">
      <a v-if="avatarSrc" class="brand" :href="resolveHref('/')" aria-label="Go to home page">
        <img class="profile-avatar" :src="avatarSrc" :alt="site.title" width="140" height="140">
      </a>
      <slot name="sidebar-badge" />
    </div>

    <nav class="main-menu" aria-label="Primary navigation">
      <ul>
        <li v-for="item in sidebarConfig" :key="item.text">
          <a v-if="item.link" :href="resolveHref(item.link)" :aria-current="isActive(item.link) ? 'page' : undefined"
            :class="{ active: isActive(item.link) }">
            {{ item.text }}
          </a>
          <ul v-if="item.items">
            <li v-for="child in item.items" :key="child.link">
              <a :href="resolveHref(child.link || '')"
                :aria-current="child.link && isActive(child.link) ? 'page' : undefined"
                :class="{ active: child.link && isActive(child.link) }">
                {{ child.text }}
              </a>
            </li>
          </ul>
        </li>
      </ul>
    </nav>

    <div class="sidebar-tools">
      <ul class="social" v-if="socialLinks.length > 0" aria-label="Social links">
        <li v-for="item in socialLinks" :key="item.link">
          <a :href="resolveHref(item.link)" :aria-label="item.ariaLabel ?? item.icon"
            :target="isExternal(item.link) ? '_blank' : undefined" :download="item.download">
            <LTIcon :name="item.icon" />
          </a>
        </li>
      </ul>
    </div>
  </aside>
</template>
