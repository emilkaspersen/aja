import Link from 'next/link'
import { ChevronRight, TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { formatWeight } from '@/lib/utils/format'
import type { Exercise } from '@/lib/exercises'

interface Props {
  exercise: Exercise
  currentWeight: number | null
  previousWeight: number | null
  entryCount: number
  hydrated: boolean
  index: number
}

function Delta({ current, previous }: { current: number; previous: number | null }) {
  if (previous === null) return null
  const d = Math.round((current - previous) * 10) / 10
  if (d === 0) return null
  const up = d > 0
  return (
    <span className={cn('flex items-center gap-0.5 text-xs font-medium', up ? 'text-success' : 'text-muted')}>
      {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      {up ? '+' : ''}{formatWeight(d)} kg
    </span>
  )
}

export function ExerciseCard({ exercise, currentWeight, previousWeight, hydrated, index }: Props) {
  return (
    <Link
      href={`/exercise/${exercise.id}`}
      className={cn(
        'flex items-center justify-between px-4 py-3.5 bg-surface rounded-2xl',
        'shadow-sm border border-border/70',
        'active:scale-[0.98] transition-transform duration-100 tap-highlight-none',
        'animate-fade-up'
      )}
      style={{ animationDelay: `${index * 35}ms`, animationFillMode: 'both' }}
    >
      {/* Left: name + muscle + delta */}
      <div className="flex-1 min-w-0">
        <p className="text-[11px] font-semibold tracking-wider uppercase text-muted mb-0.5">
          {exercise.muscle}
        </p>
        <p className="text-[15px] font-semibold text-fg leading-snug">{exercise.name}</p>
        {hydrated && currentWeight !== null && (
          <div className="mt-1">
            <Delta current={currentWeight} previous={previousWeight} />
          </div>
        )}
      </div>

      {/* Right: weight + chevron */}
      <div className="flex items-center gap-2 ml-4 shrink-0">
        {hydrated ? (
          <div className="text-right min-w-[3rem]">
            {currentWeight !== null ? (
              <>
                <span className="text-[22px] font-bold text-fg leading-none">
                  {formatWeight(currentWeight)}
                </span>
                <span className="text-xs text-muted ml-1">kg</span>
              </>
            ) : (
              <span className="text-sm text-dimmed">—</span>
            )}
          </div>
        ) : (
          <div className="w-14 h-6 rounded-lg bg-elevated animate-pulse" />
        )}
        <ChevronRight className="w-4 h-4 text-dimmed" />
      </div>
    </Link>
  )
}
