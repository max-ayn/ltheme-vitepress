---
layout: article

title: Try LTheme
author: L. Ipsum
date: 2026-07-16
categories:
  - VitePress
  - Static Sites
tags:
  - ltheme
  - demo
---

This whole site is the demo. Every page you're looking at — the sidenotes, the post archive, the tag pages, this very paragraph — is LTheme running on real (if placeholder) content, not a screenshot or a design mockup.

If you want to see it for yourself instead of taking my word for it: click around. Try a [post with sidenotes](/posts/importable-components), resize the window to see the [mobile layout](/posts/importable-components) collapse, or check [how it's put together](/use-me) and run it locally in five minutes.

```sh
git clone https://github.com/max-ayn/ltheme-vitepress
cd ltheme-vitepress
pnpm install
pnpm docs:dev
```

That's it — no build step to inspect, no compiled output to reverse-engineer. What you see in the browser is what's in `src/theme`.
