'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, TrendingUp, TrendingDown, X } from 'lucide-react'
import { useTrackerStore } from '@/lib/store/trackerStore'
import { formatWeight, formatDate } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'
import type { Exercise } from '@/lib/exercises'

const STEP = 2.5

interface Props {
  exercise: Exercise
}

export function ExerciseDetail({ exercise }: Props) {
  const logs        = useTrackerStore(s => s.logs)
  const hydrated    = useTrackerStore(s => s._hydrated)
  const logWeight   = useTrackerStore(s => s.logWeight)
  const removeEntry = useTrackerStore(s => s.removeEntry)
  const updateNote  = useTrackerStore(s => s.updatePersonalNote)

  const exerciseLog = logs[exercise.id]
  const entries     = exerciseLog?.entries ?? []

  const [inputWeight, setInputWeight]   = useState(30)
  const [entryNote, setEntryNote]       = useState('')
  const [personalNote, setPersonalNote] = useState('')
  const [flash, setFlash]               = useState(false)
  const initialized = useRef(false)
  const noteTimer   = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    if (hydrated && !initialized.current) {
      initialized.current = true
      const last = logs[exercise.id]?.entries[0]
      if (last) setInputWeight(last.weight)
      setPersonalNote(logs[exercise.id]?.personalNote ?? '')
    }
  }, [hydrated]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleSave() {
    if (inputWeight <= 0) return
    logWeight(exercise.id, inputWeight, entryNote.trim() || undefined)
    setEntryNote('')
    setFlash(true)
    setTimeout(() => setFlash(false), 1400)
  }

  function handlePersonalNote(value: string) {
    setPersonalNote(value)
    clearTimeout(noteTimer.current)
    noteTimer.current = setTimeout(() => updateNote(exercise.id, value), 600)
  }

  function adjust(delta: number) {
    setInputWeight(w => Math.max(0, Math.round((w + delta) * 10) / 10))
  }

  const current  = entries[0]?.weight ?? null
  const previous = entries[1]?.weight ?? null
  const delta    = current !== null && previous !== null
    ? Math.round((current - previous) * 10) / 10
    : null

  return (
    <div className="min-h-screen bg-bg">

      {/* Sticky header */}
      <div className="safe-top sticky top-0 z-10 bg-bg/90 backdrop-blur-sm border-b border-border/50">
        <div className="flex items-center gap-3 px-4 py-3 max-w-md mx-auto">
          <Link
            href="/"
            className="p-2 -ml-2 rounded-xl tap-highlight-none active:bg-elevated transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-fg" />
          </Link>
          <div>
            <p className="text-[11px] font-semibold tracking-widest uppercase text-muted leading-none mb-0.5">
              {exercise.muscle}
            </p>
            <h1 className="text-[15px] font-bold text-fg leading-tight">{exercise.name}</h1>
          </div>
        </div>
      </div>

      <div className="px-4 py-5 space-y-4 pb-16 max-w-md mx-auto">

        {/* Nuværende vs Forrige */}
        {hydrated && current !== null && (
          <div className="bg-surface rounded-2xl px-5 py-5 shadow-sm border border-border/60 animate-fade-up">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-widest uppercase text-muted mb-1">
                  Nuværende
                </p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-5xl font-bold text-fg leading-none">
                    {formatWeight(current)}
                  </span>
                  <span className="text-lg text-muted">kg</span>
                </div>
              </div>

              {previous !== null && (
                <div className="text-right">
                  <p className="text-[11px] font-semibold tracking-widest uppercase text-muted mb-1">
                    Forrige
                  </p>
                  <p className="text-xl font-semibold text-muted">
                    {formatWeight(previous)} kg
                  </p>
                  {delta !== null && delta !== 0 && (
                    <div className={cn(
                      'flex items-center justify-end gap-1 mt-1 text-sm font-semibold',
                      delta > 0 ? 'text-success' : 'text-muted'
                    )}>
                      {delta > 0
                        ? <TrendingUp className="w-3.5 h-3.5" />
                        : <TrendingDown className="w-3.5 h-3.5" />
                      }
                      {delta > 0 ? '+' : ''}{formatWeight(delta)} kg
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Log vægt */}
        <div className="bg-surface rounded-2xl px-5 py-5 shadow-sm border border-border/60 animate-fade-up" style={{ animationDelay: '40ms' }}>
          <h2 className="text-[13px] font-bold text-fg mb-4">Log vægt</h2>

          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={() => adjust(-STEP)}
              className="w-12 h-12 rounded-xl bg-elevated text-fg text-xl font-light flex items-center justify-center active:bg-border transition-colors tap-highlight-none select-none"
            >
              −
            </button>
            <div className="flex-1 relative">
              <input
                type="number"
                value={inputWeight}
                onChange={e => setInputWeight(Number(e.target.value))}
                className="w-full text-center text-2xl font-bold text-fg bg-elevated rounded-xl py-3 focus:outline-none focus:ring-2 focus:ring-accent/40 transition-shadow"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-muted pointer-events-none">
                kg
              </span>
            </div>
            <button
              onClick={() => adjust(STEP)}
              className="w-12 h-12 rounded-xl bg-elevated text-fg text-xl font-light flex items-center justify-center active:bg-border transition-colors tap-highlight-none select-none"
            >
              +
            </button>
          </div>

          <input
            type="text"
            value={entryNote}
            onChange={e => setEntryNote(e.target.value)}
            placeholder="Valgfri note til denne session…"
            className="w-full text-sm text-fg bg-elevated rounded-xl px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-accent/40 placeholder:text-dimmed transition-shadow"
          />

          <button
            onClick={handleSave}
            className={cn(
              'w-full py-3.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 tap-highlight-none',
              flash
                ? 'bg-success text-white scale-[0.98]'
                : 'bg-accent text-white active:scale-[0.98] active:opacity-90'
            )}
          >
            {flash ? '✓ Gemt' : 'Gem vægt'}
          </button>
        </div>

        {/* Historik */}
        {hydrated && entries.length > 0 && (
          <div className="bg-surface rounded-2xl shadow-sm border border-border/60 overflow-hidden animate-fade-up" style={{ animationDelay: '80ms' }}>
            <div className="px-5 py-4 border-b border-border/50">
              <h2 className="text-[13px] font-bold text-fg">
                Historik
                <span className="ml-2 text-[11px] font-semibold text-muted">
                  {entries.length} {entries.length === 1 ? 'session' : 'sessioner'}
                </span>
              </h2>
            </div>

            <div className="divide-y divide-border/50">
              {entries.map((entry, i) => {
                const prev = entries[i + 1]
                const d    = prev ? Math.round((entry.weight - prev.weight) * 10) / 10 : null
                return (
                  <div key={entry.id} className="flex items-center justify-between px-5 py-3.5">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-fg">{formatDate(entry.date)}</p>
                      {entry.note && (
                        <p className="text-xs text-muted mt-0.5 truncate">{entry.note}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-3 ml-3 shrink-0">
                      <div className="text-right">
                        <p className="text-sm font-bold text-fg">{formatWeight(entry.weight)} kg</p>
                        {d !== null && (
                          <p className={cn(
                            'text-[11px] font-semibold',
                            d > 0 ? 'text-success' : d < 0 ? 'text-muted' : 'text-dimmed'
                          )}>
                            {d > 0 ? '+' : ''}{formatWeight(d)}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => removeEntry(exercise.id, entry.id)}
                        className="p-1.5 rounded-lg text-dimmed active:text-muted tap-highlight-none"
                        aria-label="Slet"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Personlig note */}
        <div className="bg-surface rounded-2xl px-5 py-5 shadow-sm border border-border/60 animate-fade-up" style={{ animationDelay: '120ms' }}>
          <h2 className="text-[13px] font-bold text-fg mb-3">Personlig note</h2>
          <textarea
            value={personalNote}
            onChange={e => handlePersonalNote(e.target.value)}
            placeholder="Tips, noter eller påmindelser til denne maskine…"
            rows={3}
            className="w-full text-sm text-fg bg-elevated rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/40 placeholder:text-dimmed resize-none transition-shadow"
          />
        </div>

      </div>
    </div>
  )
}
