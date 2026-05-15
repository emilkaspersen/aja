export interface Exercise {
  id: string
  name: string
  muscle: string
}

export const EXERCISES: Exercise[] = [
  { id: 'chest-press',      name: 'Chest Press',      muscle: 'Bryst'       },
  { id: 'leg-press',        name: 'Leg Press',        muscle: 'Lår'         },
  { id: 'leg-extension',    name: 'Leg Extension',    muscle: 'Lår'         },
  { id: 'leg-curl',         name: 'Leg Curl',         muscle: 'Baglår'      },
  { id: 'lat-pulldown',     name: 'Lat Pulldown',     muscle: 'Ryg'         },
  { id: 'shoulder-press',   name: 'Shoulder Press',   muscle: 'Skuldre'     },
  { id: 'biceps-curl',      name: 'Biceps Curl',      muscle: 'Biceps'      },
  { id: 'mid-row',          name: 'Mid Row',          muscle: 'Ryg'         },
  { id: 'tricep-pushdown',  name: 'Tricep Pushdown',  muscle: 'Triceps'     },
]

export function getExercise(id: string): Exercise | undefined {
  return EXERCISES.find(e => e.id === id)
}
