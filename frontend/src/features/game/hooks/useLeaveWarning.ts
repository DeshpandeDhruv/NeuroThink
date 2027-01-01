import { useEffect } from 'react'

export function useLeaveWarning(isGameInProgress: boolean) {
  useEffect(() => {
    if (!isGameInProgress) return
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warnBeforeLeaving)
    return () => window.removeEventListener('beforeunload', warnBeforeLeaving)
  }, [isGameInProgress])
}
