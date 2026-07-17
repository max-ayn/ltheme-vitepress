import { computed } from 'vue'
import { useData } from 'vitepress'
import { formatLongDate, parseIsoDate } from '../support/date'
import { parseCategories, parseTags, withCategorySeparators } from './writing'

type WritingFrontmatter = {
  author?: string
  date?: string
  title?: string
  categories?: string[] | string
  tags?: string[] | string
}

export function useArticle(frontmatterOverride?: () => Record<string, unknown> | undefined) {
  const { frontmatter: pageFrontmatter } = useData()

  const writingFrontmatter = computed(() =>
    (frontmatterOverride?.() ?? pageFrontmatter.value) as WritingFrontmatter
  )

  const title = computed(() => writingFrontmatter.value.title)
  const author = computed(() => writingFrontmatter.value.author)
  const date = computed(() => parseTextDate(writingFrontmatter.value.date))

  const categories = computed(() =>
    withCategorySeparators(parseCategories(writingFrontmatter.value.categories))
  )
  const tags = computed(() =>
    withCategorySeparators(parseTags(writingFrontmatter.value.tags))
  )

  const hasMeta = computed(() => Boolean(author.value || date.value || categories.value.length > 0))
  const hasTags = computed(() => tags.value.length > 0)

  return {
    title,
    hasMeta,
    hasTags,
    meta: {
      author,
      date,
      categories,
      tags,
    },
  }
}

function parseTextDate(value: string | undefined): string | undefined {
  const parsed = parseIsoDate(value)
  return parsed ? formatLongDate(parsed) : undefined
}
