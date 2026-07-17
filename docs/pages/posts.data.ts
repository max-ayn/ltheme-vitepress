import { createContentLoader } from 'vitepress'
import { parseCategories, parseTags, type PostData } from '../../src/theme/composables/writing'
import { parseIsoDate } from '../../src/theme/support/date'

// VitePress runs this loader only at build time (Node), and serializes the
// result as JSON into the client bundle. It replaces the per-page
// `import.meta.glob('./posts/*.md')` calls the index/archive pages used to
// duplicate. Pages import `{ data as posts }` from here instead.
//
// The typed `data` export below is what pages consume; VitePress fills it in
// by calling the loader's `load()` behind the scenes.
declare const data: PostData[]
export { data }

// Glob is relative to VitePress `srcDir` (`docs`). Posts live in `pages/posts`.
export default createContentLoader('pages/posts/*.md', {
  render: true, // include each post's rendered HTML so the home feed can show bodies inline
  transform(raw): PostData[] {
    return raw
      .map((page): PostData => {
        const frontmatter = page.frontmatter ?? {}
        const parsedDate = parseIsoDate(frontmatter.date)

        return {
          title: typeof frontmatter.title === 'string' ? frontmatter.title : page.url,
          // Normalize to the site's clean URLs: drop `.html`, and drop the
          // `pages/` prefix in case the config `rewrites` isn't reflected here.
          url: page.url.replace(/\.html$/, '').replace(/^\/pages\//, '/'),
          date: parsedDate ? parsedDate.toISOString().slice(0, 10) : null,
          categories: parseCategories(frontmatter.categories),
          tags: parseTags(frontmatter.tags),
          frontmatter,
          html: page.html ?? ''
        }
      })
      .sort((left, right) => {
        const leftTime = left.date ? Date.parse(left.date) : -Infinity
        const rightTime = right.date ? Date.parse(right.date) : -Infinity

        if (leftTime !== rightTime) return rightTime - leftTime
        return left.title.localeCompare(right.title)
      })
  }
})
