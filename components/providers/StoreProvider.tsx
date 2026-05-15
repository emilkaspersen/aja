'use client'

import { useEffect } from 'react'
import { useTrackerStore } from '@/lib/store/trackerStore'

export function StoreProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    useTrackerStore.persist.rehydrate()
  }, [])

  return <>{children}</>
}
