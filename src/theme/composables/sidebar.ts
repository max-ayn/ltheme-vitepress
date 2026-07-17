import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import type { SidebarItem, SocialLink } from '../types'

export function useSidebar() {
  const { page, frontmatter, theme } = useData()

  const sidebarConfig = computed<SidebarItem[]>(() => {
    if (Array.isArray(frontmatter.value.sidebar)) {
      return frontmatter.value.sidebar as SidebarItem[]
    }
    return theme.value?.nav
  })

  const avatarSrc = computed<string | undefined>(() => {
    const avatar = theme.value.avatar
    return avatar ? withBase(avatar) : undefined
  })

  const socialLinks = computed<SocialLink[]>(() => {
    return theme.value.socialLinks ?? []
  }
  )

  function isActive(link: string): boolean {
    if (link === '/') return page.value.relativePath === 'index.md'
    const normalized = link.replace(/^\/+|\/+$/g, '')
    return (
      page.value.relativePath.startsWith(`${normalized}.`) ||
      page.value.relativePath.startsWith(`${normalized}/`)
    )
  }

  function isExternal(link: string): boolean {
    return /^https?:\/\//.test(link)
  }

  function resolveHref(link: string): string {
    return link.startsWith('/') ? withBase(link) : link
  }

  return {
    sidebarConfig,
    avatarSrc,
    socialLinks,
    isActive,
    isExternal,
    resolveHref,
  }
}
