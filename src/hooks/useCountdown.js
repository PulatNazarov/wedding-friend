import { useEffect, useState } from 'react'

function compute(targetMs) {
  const diff = targetMs - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
    isPast: false,
  }
}

export function useCountdown(targetMs) {
  const [remaining, setRemaining] = useState(() => compute(targetMs))

  useEffect(() => {
    setRemaining(compute(targetMs))

    const interval = setInterval(() => {
      const next = compute(targetMs)
      setRemaining(next)
      if (next.isPast) clearInterval(interval)
    }, 1000)

    return () => clearInterval(interval)
  }, [targetMs])

  return remaining
}
