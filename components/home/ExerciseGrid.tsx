'use client'

import { useTrackerStore } from '@/lib/store/trackerStore'
import { EXERCISES } from '@/lib/exercises'
import { ExerciseCard } from './ExerciseCard'

export function ExerciseGrid() {
  const logs     = useTrackerStore(s => s.logs)
  const hydrated = useTrackerStore(s => s._hydrated)

  return (
    <div className="safe-top max-w-md mx-auto">

      {/* Header */}
      <div className="px-5 pt-10 pb-4">
        <p className="text-xs font-semibold tracking-widest uppercase text-muted mb-1.5">
          LOOP Fitness
        </p>
        <h1 className="text-2xl font-bold text-fg">Min fremgang</h1>
      </div>

      {/* Emil's motivating message */}
      <div
        className="mx-4 mb-5 bg-accent-light rounded-2xl px-5 py-4 border border-accent/20 animate-fade-up"
        style={{ animationDelay: '0ms' }}
      >
        <p className="text-[13px] text-fg/80 leading-relaxed italic">
          &ldquo;Du er stærkere end du tror, og jeg er så utrolig stolt af dig!&rdquo;
        </p>
        <p className="text-[12px] font-semibold text-accent mt-2">— Emil 🤍</p>
      </div>

      {/* Exercise list */}
      <div className="px-4 pb-10 space-y-3">
        {EXERCISES.map((exercise, index) => {
          const entries = logs[exercise.id]?.entries ?? []
          return (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              currentWeight={entries[0]?.weight ?? null}
              previousWeight={entries[1]?.weight ?? null}
              entryCount={entries.length}
              hydrated={hydrated}
              index={index}
            />
          )
        })}
      </div>
    </div>
  )
}
