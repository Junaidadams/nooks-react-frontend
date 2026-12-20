import clsx from 'clsx'
import { closesNextDay, formatTime, periodsForDay, todayInCapeTown, weekDays } from './hours'
import type { OpeningPeriod } from './types'

export function OpeningHours({ periods }: { periods: OpeningPeriod[] }) {
  if (periods.length === 0) {
    return <p className="text-muted">Opening hours have not been added yet.</p>
  }

  const today = todayInCapeTown()

  return (
    <dl className="divide-y divide-line border-y border-line">
      {weekDays.map((day) => {
        const dayPeriods = periodsForDay(periods, day)
        return (
          <div key={day} className={clsx('flex justify-between gap-4 py-2', day === today && 'font-semibold')}>
            <dt>{day}</dt>
            <dd className="text-right">
              {dayPeriods.length === 0 && <span className="text-muted">Closed</span>}
              {dayPeriods.map((period) => (
                <div key={period.opensAt}>
                  {formatTime(period.opensAt)} – {formatTime(period.closesAt)}
                  {closesNextDay(period) && <span className="text-muted"> (next day)</span>}
                </div>
              ))}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
