import { useEffect, useState } from 'react'

const refreshIntervalMilliseconds = 100

export function useCurrentTime(isRunning: boolean): number {
  const [currentTime, setCurrentTime] = useState(() => Date.now())

  useEffect(() => {
    if (!isRunning) return
    const refreshTimer = setInterval(() => setCurrentTime(Date.now()), refreshIntervalMilliseconds)
    return () => clearInterval(refreshTimer)
  }, [isRunning])

  return currentTime
}
