import {
  renderAnimalPreview,
  PREVIEW_WIDTH,
  PREVIEW_HEIGHT
} from './planet-art/animal-preview-scene.js'

import {
  PAL
} from './planet-art/engine.js'

const motionPreference = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
)

const scratch = document.createElement('canvas')
const scratchContext = scratch.getContext('2d')!

let animationTimer: number | null = null
let startedAt = 0

function paintPreview(
  canvas: HTMLCanvasElement,
  seconds: number
) {
  const name = canvas.dataset.animal

  if (!name) return

  const actionStarted = Number(
    canvas.dataset.actionStarted ?? -1
  )

  const forced = actionStarted >= 0

  const time = forced
    ? (performance.now() - actionStarted) / 1000
    : seconds

  const sprite = renderAnimalPreview(
    name,
    time,
    motionPreference.matches,
    forced
  )

  if (!sprite) return

  const context = canvas.getContext('2d')

  if (!context) return

  const width = PREVIEW_WIDTH
  const height = PREVIEW_HEIGHT

  context.clearRect(0, 0, width, height)

  scratch.width = sprite.w
  scratch.height = sprite.h

  const image = scratchContext.createImageData(
    sprite.w,
    sprite.h
  )

  for (let i = 0; i < sprite.d.length; i++) {
    const colour = PAL[sprite.d[i]!]

    if (!colour) continue

    const target = i * 4

    image.data[target] = colour[0] ?? 0
    image.data[target + 1] = colour[1] ?? 0
    image.data[target + 2] = colour[2] ?? 0
    image.data[target + 3] = 255
  }

  scratchContext.putImageData(image, 0, 0)

  // Crop the empty margins around the working scene
  // while retaining the same framing between frames.
  const cropWidth = Math.min(sprite.w, 160)
  const cropHeight = Math.min(sprite.h, 104)

  const cropX = Math.floor(
    (sprite.w - cropWidth) / 2
  )

  const cropY = Math.floor(
    (sprite.h - cropHeight) / 2
  )

  context.imageSmoothingEnabled = false

  context.drawImage(
    scratch,
    cropX,
    cropY,
    cropWidth,
    cropHeight,
    0,
    0,
    width,
    height
  )

  if (forced && time > 6) {
    delete canvas.dataset.actionStarted
  }
}

export function createAnimalPreview(
  name: string,
  swimming = false
): HTMLCanvasElement {
  const canvas = document.createElement('canvas')

  canvas.width = PREVIEW_WIDTH
  canvas.height = PREVIEW_HEIGHT

  canvas.className = 'wildlife-preview'
  canvas.dataset.animal = name
  canvas.dataset.swimming = String(swimming)

  canvas.setAttribute('role', 'img')

  canvas.setAttribute(
    'aria-label',
    name + ' animated pixel art preview'
  )

  paintPreview(canvas, 0)

  return canvas
}

export function previewSignatureAction(
  canvas: HTMLCanvasElement
) {
  canvas.dataset.actionStarted =
    String(performance.now())

  paintPreview(canvas, 0)
}

function renderPreviews() {
  if (document.hidden) return

  const dialog =
    document.querySelector<HTMLDialogElement>(
      '#wildlife-dialog'
    )

  if (!dialog?.open) {
    stopWildlifePreviews()
    return
  }

  const discover =
    dialog.querySelector<HTMLElement>(
      '#wildlife-discover'
    )

  if (!discover || discover.hidden) return

  const seconds =
    (performance.now() - startedAt) / 1000

  const viewport = dialog.getBoundingClientRect()

  discover.querySelectorAll<HTMLCanvasElement>(
    '.wildlife-preview'
  ).forEach(canvas => {
    const bounds = canvas.getBoundingClientRect()

    if (
      bounds.bottom < viewport.top ||
      bounds.top > viewport.bottom ||
      bounds.right < viewport.left ||
      bounds.left > viewport.right
    ) return

    paintPreview(canvas, seconds)
  })
}

export function startWildlifePreviews() {
  if (animationTimer !== null) return

  startedAt = performance.now()

  renderPreviews()

  animationTimer = window.setInterval(
    renderPreviews,
    80
  )
}

export function stopWildlifePreviews() {
  if (animationTimer === null) return

  window.clearInterval(animationTimer)
  animationTimer = null
}
