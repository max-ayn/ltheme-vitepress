import { defineConfigWithTheme } from "vitepress";
import type { DefaultTheme } from "vitepress";
import type { ThemeConfig as CustomThemeConfig } from "ltheme/theme/types";
import { tufteSidenotePlugin, writingContainerPlugin } from "ltheme/theme/support/markdown-plugins";

export type ThemeConfig = Omit<DefaultTheme.Config, "footer"> & CustomThemeConfig;

const base = process.env.GITHUB_ACTIONS ? "/ltheme-vitepress/" : "/";

// https://vitepress.dev/reference/site-config
export default defineConfigWithTheme<ThemeConfig>({
  title: "LTheme",
  description: "One development philosophy.",
  cleanUrls: true,
  srcDir: ".",
  base,
  rewrites: (id) => id.replace(/^pages\//, ""),
  head: [
    ["link", { rel: "icon", type: "image/x-icon", href: `${base}favicon.ico` }],
  ],
  themeConfig: {
    avatar: "/images/avatar.jpg",
    nav: [
      { text: "Home", link: "/" },
      { text: "Posts", link: "/posts" },
      { text: "Use me", link: "/use-me" },
      { text: "Contribute", link: "/contribute" },
      { text: "Changelog", link: "/changelog" },
      { text: "About", link: "/about" },
    ],
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/max-ayn/ltheme-vitepress",
        ariaLabel: "GitHub",
      },
      {
        icon: "linkedin",
        link: "https://www.linkedin.com/feed",
        ariaLabel: "LinkedIn",
      },
      {
        icon: "download",
        link: "/resume.pdf",
        ariaLabel: "Download CV",
        download: "resume.pdf",
      },
    ],
    footer: {
      since: 2025,
      imprint: {
        text: "Imprint",
        link: "/imprint",
        show: true,
      },
    },
  },
  markdown: {
    theme: {
      light: "one-dark-pro",
      dark: "one-dark-pro",
    },
    anchor: {
      permalink: () => undefined,
    },
    config(md) {
      md.use(tufteSidenotePlugin);
      md.use(writingContainerPlugin);
    },
  },
});
