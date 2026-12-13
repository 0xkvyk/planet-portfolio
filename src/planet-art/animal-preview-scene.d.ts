import type {
  AnimalPreviewSprite
} from './wildlife.js'

export const PREVIEW_WIDTH: number
export const PREVIEW_HEIGHT: number

export function renderAnimalPreview(
  name: string,
  seconds?: number,
  reduced?: boolean,
  forceAction?: boolean
): AnimalPreviewSprite | null

export function previewBehaviour(
  name: string,
  time: number,
  reduced?: boolean,
  forceAction?: boolean
): {
  active: boolean
  action: string
  progress: number
  strength: number
}
