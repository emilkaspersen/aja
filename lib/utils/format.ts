export function formatWeight(kg: number): string {
  return kg % 1 === 0 ? `${kg}` : kg.toFixed(1)
}

export function formatDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00')
  const now = new Date()
  const diffDays = Math.floor(
    (now.setHours(0, 0, 0, 0) - d.setHours(0, 0, 0, 0)) / 86_400_000
  )
  if (diffDays === 0) return 'I dag'
  if (diffDays === 1) return 'I går'
  if (diffDays < 7) return `${diffDays} dage siden`
  const dateObj = new Date(iso + 'T00:00:00')
  const sameYear = dateObj.getFullYear() === new Date().getFullYear()
  return dateObj.toLocaleDateString('da-DK', {
    day: 'numeric',
    month: 'short',
    ...(sameYear ? {} : { year: 'numeric' }),
  })
}
