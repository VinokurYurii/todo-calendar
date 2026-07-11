import { useMemo, useState } from 'react'

export interface CalendarState {
  year: number
  month: number // 1-12
  goToPreviousMonth: () => void
  goToNextMonth: () => void
}

export function useCalendarState(initialDate: Date = new Date()): CalendarState {
  const [year, setYear] = useState(initialDate.getFullYear())
  const [month, setMonth] = useState(initialDate.getMonth() + 1) // 1-12

  return useMemo(
    () => ({
      year,
      month,
      goToPreviousMonth: () => {
        if (month === 1) {
          setYear((y) => y - 1)
          setMonth(12)
        } else {
          setMonth((m) => m - 1)
        }
      },
      goToNextMonth: () => {
        if (month === 12) {
          setYear((y) => y + 1)
          setMonth(1)
        } else {
          setMonth((m) => m + 1)
        }
      },
    }),
    [year, month],
  )
}
