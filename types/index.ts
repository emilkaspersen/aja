export interface WeightEntry {
  id: string
  weight: number
  date: string      // ISO date: YYYY-MM-DD
  note?: string
}

export interface ExerciseLog {
  exerciseId: string
  entries: WeightEntry[]
  personalNote: string
}
