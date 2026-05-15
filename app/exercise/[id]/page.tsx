import { notFound } from 'next/navigation'
import { EXERCISES } from '@/lib/exercises'
import { ExerciseDetail } from '@/components/exercise/ExerciseDetail'

export function generateStaticParams() {
  return EXERCISES.map(e => ({ id: e.id }))
}

export default function ExercisePage({ params }: { params: { id: string } }) {
  const exercise = EXERCISES.find(e => e.id === params.id)
  if (!exercise) notFound()
  return <ExerciseDetail exercise={exercise} />
}
