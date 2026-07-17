export interface SocialLink {
  icon: string
  link: string
  ariaLabel?: string
  download?: string | boolean
}

export interface SidebarItem {
  text: string
  link?: string
  items?: SidebarItem[]
}

export interface ThemeConfig {
  avatar?: string
  avatarAlt?: string
  nav?: SidebarItem[]
  socialLinks?: SocialLink[]
  footer?: {
    text?: string
    since?: number
    imprint?: {
      text?: string
      link?: string
      show?: boolean
    }
  }
}
