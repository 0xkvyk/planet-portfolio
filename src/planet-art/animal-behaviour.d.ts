export interface AnimalBehaviourConfig {
  action: string
  interval: number
  duration: number
}

export const animalBehaviours:
  Readonly<Record<string, AnimalBehaviourConfig>>

export function getAnimalBehaviour(
  name: string,
  id: number,
  age: number,
  wet: boolean,
  reduced?: boolean
): {
  active: boolean
  action: string
  progress: number
  strength: number
}
