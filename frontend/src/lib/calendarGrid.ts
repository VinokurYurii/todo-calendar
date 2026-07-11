export interface CalendarDay {
  /** YYYY-MM-DD, in local time (never UTC-shifted). */
  date: string
  isCurrentMonth: boolean
}

export function formatDate(d: Date): string {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function addDays(d: Date, amount: number): Date {
  const result = new Date(d)
  result.setDate(result.getDate() + amount)
  return result
}

/** 0 = Monday, ..., 6 = Sunday (the week starts on Monday, per spec.md Assumptions). */
function mondayIndex(d: Date): number {
  return (d.getDay() + 6) % 7
}

/**
 * Builds the calendar grid for a given month: an array of week rows, each a
 * fixed 7-day row (Monday-Sunday), including the adjacent-month days needed
 * to fill the first/last week.
 *
 * @param year e.g. 2026
 * @param month 1-12 (1 = January)
 */
export function getMonthGrid(year: number, month: number): CalendarDay[][] {
  const firstOfMonth = new Date(year, month - 1, 1)
  const lastOfMonth = new Date(year, month, 0)

  const gridStart = addDays(firstOfMonth, -mondayIndex(firstOfMonth))
  const gridEnd = addDays(lastOfMonth, 6 - mondayIndex(lastOfMonth))

  const days: CalendarDay[] = []
  for (let d = gridStart; d <= gridEnd; d = addDays(d, 1)) {
    days.push({ date: formatDate(d), isCurrentMonth: d.getMonth() === month - 1 })
  }

  const weeks: CalendarDay[][] = []
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7))
  }
  return weeks
}

export function formatMonthLabel(year: number, month: number): string {
  const date = new Date(year, month - 1, 1)
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(date)
}

export function isToday(date: string): boolean {
  return date === formatDate(new Date())
}
