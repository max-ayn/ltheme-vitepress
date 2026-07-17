export const currentYear = new Date().getFullYear()

export function parseIsoDate(value: unknown): Date | null {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }

  if (typeof value === 'number') {
    const parsed = new Date(value)
    return Number.isNaN(parsed.getTime()) ? null : parsed
  }

  if (typeof value !== 'string' || !value.trim()) return null

  const isoDateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (!isoDateOnly) {
    const parsed = new Date(value)
    return Number.isNaN(parsed.getTime()) ? null : parsed
  }

  const year = Number(isoDateOnly[1])
  const month = Number(isoDateOnly[2]) - 1
  const day = Number(isoDateOnly[3])

  if (month < 0 || month > 11 || day < 1 || day > 31) return null

  const parsed = new Date(Date.UTC(year, month, day))
  if (Number.isNaN(parsed.getTime())) return null

  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month || parsed.getUTCDate() !== day) {
    return null
  }

  return parsed
}

export function formatLongDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  }).format(date)
}
