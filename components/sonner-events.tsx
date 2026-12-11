'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { toast } from 'sonner'

export function SonnerEvents() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname !== '/') {
      return
    }

    const handleOnline = () =>
      toast.success('Back online', {
        description: 'Your connection is restored.',
      })
    const handleOffline = () =>
      toast.error('You are offline', {
        description: 'Some content may be unavailable.',
      })

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    if (!navigator.onLine) {
      handleOffline()
    }

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [pathname])

  return null
}
