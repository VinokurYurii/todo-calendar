import { describe, expect, it } from 'vitest'
import { formatDate, getMonthGrid } from '../../src/lib/calendarGrid'

describe('getMonthGrid', () => {
  it('returns full weeks (7 days each) covering the whole month', () => {
    // July 2026: 1st is a Wednesday, 31st is a Friday
    const weeks = getMonthGrid(2026, 7)

    for (const week of weeks) {
      expect(week).toHaveLength(7)
    }
    expect(weeks.length).toBeGreaterThanOrEqual(4)
    expect(weeks.length).toBeLessThanOrEqual(6)
  })

  it('starts each week on Monday', () => {
    const weeks = getMonthGrid(2026, 7)
    for (const week of weeks) {
      const firstDay = new Date(week[0].date + 'T00:00:00')
      expect(firstDay.getDay()).toBe(1) // Monday
    }
  })

  it('includes every day of the month, each marked isCurrentMonth', () => {
    const weeks = getMonthGrid(2026, 7)
    const daysInMonth = weeks.flat().filter((d) => d.isCurrentMonth)

    expect(daysInMonth).toHaveLength(31)
    expect(daysInMonth[0].date).toBe('2026-07-01')
    expect(daysInMonth[daysInMonth.length - 1].date).toBe('2026-07-31')
  })

  it('fills the first/last week with adjacent-month spillover days', () => {
    const weeks = getMonthGrid(2026, 7)
    const firstWeek = weeks[0]
    const lastWeek = weeks[weeks.length - 1]

    const spillover = [...firstWeek, ...lastWeek].filter((d) => !d.isCurrentMonth)
    expect(spillover.length).toBeGreaterThan(0)
    for (const day of spillover) {
      const month = Number(day.date.split('-')[1])
      expect(month === 6 || month === 8).toBe(true)
    }
  })
})

describe('formatDate', () => {
  it('formats a local date as YYYY-MM-DD without UTC shifting', () => {
    const d = new Date(2026, 0, 5) // Jan 5, 2026, local time
    expect(formatDate(d)).toBe('2026-01-05')
  })
})
