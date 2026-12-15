# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Changelog page on the demo site (`/changelog`), linked from the nav, sourced from this file.
- Color and spacing tokens.
- Styles for VitePress containers (`::: tip`, `::: warning`, ...).
- WOFF2 fonts.

### Changed

- Export `tufteSidenotePlugin` and `writingContainerPlugin` from the package root (`ltheme/theme`) instead of `ltheme/theme/support/markdown-plugins`.
- Sidebar: sticky on desktop; on phones, avatar and icons share one row and social links stay visible.
- Base font size follows the browser setting.

### Fixed

- Markdown tables are styled (`table.css`).
- `LTPage.vue` no longer renders an empty `<h1>` or `<p>` on pages without `title`/`subtitle`.
- Sidenotes work with the keyboard on small screens, and ids are unique on the home page.
- Icons no longer disappear after navigating between pages.

## [0.1.0] - 2025-07-15

- Initial release.
