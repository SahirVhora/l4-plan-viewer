import { addDays, startOfDay } from 'date-fns'
import { useEffect, useState } from 'react'
import type { ProgrammePlan } from '../model/types'

export function usePlanClock(plan: ProgrammePlan | null): Date {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    if (!plan) return

    const currentTime = now.getTime()
    let refreshAt = addDays(startOfDay(now), 1).getTime()
    for (const milestone of plan.milestoneSummary) {
      const target = milestone.planningTarget?.getTime()
      if (target !== undefined && target >= currentTime) {
        // Payment value is released once the current time passes the target.
        refreshAt = Math.min(refreshAt, target + 1)
      }
    }

    const timer = window.setTimeout(() => setNow(new Date()), Math.max(refreshAt - Date.now(), 0))
    return () => window.clearTimeout(timer)
  }, [now, plan])

  return now
}
