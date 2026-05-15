'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { WeightEntry, ExerciseLog } from '@/types'

interface TrackerState {
  logs: Record<string, ExerciseLog>
  _hydrated: boolean
}

interface TrackerActions {
  logWeight: (exerciseId: string, weight: number, note?: string) => void
  removeEntry: (exerciseId: string, entryId: string) => void
  updatePersonalNote: (exerciseId: string, note: string) => void
  _setHydrated: (v: boolean) => void
}

export type TrackerStore = TrackerState & TrackerActions

export const useTrackerStore = create<TrackerStore>()(
  persist(
    (set) => ({
      logs: {},
      _hydrated: false,

      _setHydrated: (v) => set({ _hydrated: v }),

      logWeight: (exerciseId, weight, note) => {
        const entry: WeightEntry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          weight,
          date: new Date().toISOString().split('T')[0],
          note: note?.trim() || undefined,
        }
        set(state => {
          const existing = state.logs[exerciseId] ?? {
            exerciseId,
            entries: [],
            personalNote: '',
          }
          return {
            logs: {
              ...state.logs,
              [exerciseId]: {
                ...existing,
                entries: [entry, ...existing.entries],
              },
            },
          }
        })
      },

      removeEntry: (exerciseId, entryId) => {
        set(state => {
          const existing = state.logs[exerciseId]
          if (!existing) return state
          return {
            logs: {
              ...state.logs,
              [exerciseId]: {
                ...existing,
                entries: existing.entries.filter(e => e.id !== entryId),
              },
            },
          }
        })
      },

      updatePersonalNote: (exerciseId, note) => {
        set(state => {
          const existing = state.logs[exerciseId] ?? {
            exerciseId,
            entries: [],
            personalNote: '',
          }
          return {
            logs: {
              ...state.logs,
              [exerciseId]: { ...existing, personalNote: note },
            },
          }
        })
      },
    }),
    {
      name: 'loop-tracker',
      skipHydration: true,
      storage: createJSONStorage(() => {
        if (typeof window === 'undefined') {
          return {
            getItem: () => null,
            setItem: () => undefined,
            removeItem: () => undefined,
          }
        }
        return localStorage
      }),
      onRehydrateStorage: () => state => {
        state?._setHydrated(true)
      },
    }
  )
)
