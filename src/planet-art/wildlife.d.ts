export type Animal = readonly [string, string]
export type Resident = { name: string; id: number; angle: number; born: number }
export const catalogue: readonly Animal[]
export function resolveAnimal(text: string): Animal | undefined
export function arrivalAngle(row: Animal, current: number): number

export interface AnimalPreviewSprite {
  w: number
  h: number
  d: Uint8Array
}

export function animalPreviewSprite(
  name: string,
  seconds?: number,
  reduced?: boolean,
  swimming?: boolean
): AnimalPreviewSprite | null
