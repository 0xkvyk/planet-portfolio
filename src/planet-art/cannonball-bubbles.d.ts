export interface DiveBubble {
  id: number
  angle: number
  depth: number
  age: number
  speed: number
  lifetime: number
  size: number
}

export function createBubbleTrail(): {
  update(
    seconds: number,
    angle: number,
    depth: number,
    active: boolean
  ): void

  snapshot(): DiveBubble[]
  clear(): void
}
