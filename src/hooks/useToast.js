import { useEffect, useState } from 'react'

/** Transient toast message that clears itself. */
export function useToast(duration = 2600) {
  const [toast, setToast] = useState('')
  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(''), duration)
    return () => clearTimeout(t)
  }, [toast, duration])
  return [toast, setToast]
}
