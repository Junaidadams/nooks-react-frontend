import type { DayName, OpeningPeriod } from './types'

export const weekDays: DayName[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

export function formatTime(time: string) {
  return time.slice(0, 5)
}

export function closesNextDay(period: OpeningPeriod) {
  return period.closesAt <= period.opensAt
}

export function periodsForDay(periods: OpeningPeriod[], day: DayName) {
  return periods
    .filter((period) => period.day === day)
    .sort((a, b) => a.opensAt.localeCompare(b.opensAt))
}

export function todayInCapeTown(): DayName {
  const name = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Africa/Johannesburg',
  }).format(new Date())
  return name as DayName
}
