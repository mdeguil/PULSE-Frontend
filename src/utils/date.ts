const dayFormatter = new Intl.DateTimeFormat('fr-FR', { day: 'numeric' })
const longFormatter = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const shortFormatter = new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: '2-digit' })
const fullFormatter = new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })

function parseDate(isoDate: string): Date {
  const [year, month, day] = isoDate.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, day)
}

function parseUtcDateTime(isoDateTime: string): Date {
  const hasTimeZone = /(Z|[+-]\d{2}:?\d{2})$/.test(isoDateTime)
  return new Date(hasTimeZone ? isoDateTime : `${isoDateTime}Z`)
}

export function formatPeriod(startDate: string, endDate: string): { start: string; end: string } {
  const start = parseDate(startDate)
  const end = parseDate(endDate)
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()

  return {
    start: sameMonth ? dayFormatter.format(start) : longFormatter.format(start),
    end: longFormatter.format(end),
  }
}

export function formatShortDate(isoDate: string): string {
  return shortFormatter.format(parseDate(isoDate))
}

export function formatFullDate(isoDateTime: string): string {
  return fullFormatter.format(parseUtcDateTime(isoDateTime))
}
