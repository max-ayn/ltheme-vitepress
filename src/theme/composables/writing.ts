import { formatLongDate, parseIsoDate } from '../support/date'

export type WritingCategory = {
  label: string
  slug: string
  path: string
}

export type WritingPost = {
  title: string
  url: string
  // ISO `yyyy-mm-dd` string (data loaders serialize to JSON, so no Date objects).
  date: string | null
  categories: WritingCategory[]
  tags: WritingCategory[]
}

// The full record produced by the `posts.data.ts` content loader. Extends the
// metadata shape with the rendered body, so the home feed can display posts
// inline without importing every post module eagerly.
export type PostData = WritingPost & {
  frontmatter: Record<string, unknown>
  html: string
}

export type WritingGroup = {
  key: string
  label: string
  posts: WritingPost[]
}

export const POSTS_PER_PAGE = 2

export function slugifyCategory(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, '-')
}

export function categoryPath(slug: string): string {
  return `/categories/#${slug}`
}

export function tagPath(slug: string): string {
  return `/tags/#${slug}`
}

export function normalizeList(value: unknown): string[] {
  if (!value) return []
  if (Array.isArray(value)) return value.map(String).map((item) => item.trim()).filter(Boolean)
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  }

  return []
}

export function parseCategories(value: unknown): WritingCategory[] {
  return normalizeList(value).map((label) => {
    const slug = slugifyCategory(label)

    return {
      label,
      slug,
      path: categoryPath(slug)
    }
  })
}

export function parseTags(value: unknown): WritingCategory[] {
  return normalizeList(value).map((label) => {
    const slug = slugifyCategory(label)

    return {
      label,
      slug,
      path: tagPath(slug)
    }
  })
}

export function withCategorySeparators<T>(items: T[]): Array<T & { separator: string }> {
  return items.map((item, index) => {
    const isLast = index === items.length - 1
    const isBeforeLast = index === items.length - 2
    const separator = isLast ? '' : isBeforeLast ? ' and ' : ', '
    return { ...item, separator }
  })
}

function filterPostsByTerm(
  posts: WritingPost[],
  slug: string,
  selector: (post: WritingPost) => WritingCategory[]
): WritingPost[] {
  return posts.filter((post) => selector(post).some((term) => term.slug === slug))
}

export function filterWritingPostsByCategory(posts: WritingPost[], categorySlug: string): WritingPost[] {
  return filterPostsByTerm(posts, categorySlug, (post) => post.categories)
}

export function filterWritingPostsByTag(posts: WritingPost[], tagSlug: string): WritingPost[] {
  return filterPostsByTerm(posts, tagSlug, (post) => post.tags)
}

export function formatWritingDate(date: string | null): string {
  const parsed = parseIsoDate(date)
  return parsed ? formatLongDate(parsed) : 'Undated'
}

function collectTerms(
  posts: WritingPost[],
  selector: (post: WritingPost) => WritingCategory[]
): Array<WritingCategory & { count: number }> {
  const terms = new Map<string, WritingCategory & { count: number }>()

  for (const post of posts) {
    for (const term of selector(post)) {
      const existing = terms.get(term.slug)

      if (existing) {
        existing.count += 1
        continue
      }

      terms.set(term.slug, { ...term, count: 1 })
    }
  }

  return Array.from(terms.values()).sort((left, right) => left.label.localeCompare(right.label))
}

export function collectWritingCategories(posts: WritingPost[]): Array<WritingCategory & { count: number }> {
  return collectTerms(posts, (post) => post.categories)
}

export function collectWritingTags(posts: WritingPost[]): Array<WritingCategory & { count: number }> {
  return collectTerms(posts, (post) => post.tags)
}

export function groupWritingPostsByMonth(posts: WritingPost[]): WritingGroup[] {
  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  })

  const groups = new Map<string, WritingGroup>()
  const undatedKey = 'undated'

  for (const post of posts) {
    const parsed = parseIsoDate(post.date)

    if (!parsed) {
      const group = groups.get(undatedKey) ?? { key: undatedKey, label: 'Undated', posts: [] }
      group.posts.push(post)
      groups.set(undatedKey, group)
      continue
    }

    const year = parsed.getUTCFullYear()
    const month = parsed.getUTCMonth() + 1
    const key = `${year}-${String(month).padStart(2, '0')}`
    const label = formatter.format(parsed)
    const group = groups.get(key) ?? { key, label, posts: [] }

    group.posts.push(post)
    groups.set(key, group)
  }

  const datedGroups = Array.from(groups.values())
    .filter((group) => group.key !== undatedKey)
    .sort((left, right) => right.key.localeCompare(left.key))

  const undatedGroup = groups.get(undatedKey)
  return undatedGroup ? [...datedGroups, undatedGroup] : datedGroups
}
