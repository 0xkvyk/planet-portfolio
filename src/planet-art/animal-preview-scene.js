import { Buf, N, blit } from './engine.js'
import { animalPreviewSprite, catalogue } from './wildlife.js'
import { animalBehaviours } from './animal-behaviour.js'
import {
  applyAnimalAction,
  paintActionEffects
} from './animal-actions.js'

export const PREVIEW_WIDTH = 112
export const PREVIEW_HEIGHT = 72

const habitats = new Map(catalogue)

const hoppingAnimals = new Set([
  'rabbit',
  'kangaroo',
  'alpine ibex'
])

const heavyAnimals = new Set([
  'panda',
  'camel',
  'walrus'
])

const coastalLandAnimals = new Set([
  'penguin'
])

function movement(name, habitat, time) {
  const wet =
    habitat === 'water' ||
    (
      habitat === 'shore' &&
      !coastalLandAnimals.has(name)
    )

  // Aquatic animals move through the water
  // rather than bouncing against the ground.
  if (wet) {
    const slow = name === 'blue whale' ? 0.65 : 1.2

    return {
      x: Math.sin(time * slow) * 9,
      lift: Math.sin(time * slow * 1.5) * 3,
      rotation: Math.sin(time * slow) * 0.045,
      wet,
      direction: Math.cos(time * slow) >= 0 ? 1 : -1
    }
  }

  // Flying creatures use gentle aerial trajectories.
  if (habitat === 'sky') {
    const insect =
      name === 'bee' ||
      name === 'butterfly'

    const speed = insect ? 2.2 : 1

    return {
      x: Math.sin(time * speed) * 10,
      lift: Math.sin(time * speed * 1.7) * 4,
      rotation: Math.sin(time * speed) * 0.08,
      wet: false,
      direction: Math.cos(time * speed) >= 0 ? 1 : -1
    }
  }

  // Hopping animals require airborne movement
  // with a distinct landing phase.
  if (hoppingAnimals.has(name)) {
    const phase = (time * 1.6) % 1

    return {
      x: Math.sin(time) * 8,
      lift: Math.sin(phase * Math.PI) *
        (name === 'kangaroo' ? 8 : 5),
      rotation: 0,
      wet: false,
      direction: Math.cos(time) >= 0 ? 1 : -1
    }
  }

  // Heavier animals move more slowly.
  if (heavyAnimals.has(name)) {
    return {
      x: Math.sin(time * 0.7) * 7,
      lift: Math.abs(Math.sin(time * 3)) * 0.7,
      rotation: 0,
      wet: false,
      direction: Math.cos(time * 0.7) >= 0 ? 1 : -1
    }
  }

  // Ordinary land movement.
  return {
    x: Math.sin(time * 1.2) * 9,
    lift: Math.abs(Math.sin(time * 5)) * 1.4,
    rotation: 0,
    wet: false,
    direction: Math.cos(time * 1.2) >= 0 ? 1 : -1
  }
}

export function previewBehaviour(
  name,
  time,
  reduced = false,
  forceAction = false
) {
  const config = animalBehaviours[name]

  const idle = {
    active: false,
    action: 'roam',
    progress: 0,
    strength: 0
  }

  if (!config || reduced) return idle

  const ordinaryDuration = 3.5
  const actionDuration = config.duration

  const cycle =
    ordinaryDuration + actionDuration + 0.8

  const elapsed = forceAction
    ? Math.max(0, time)
    : Math.max(0, time) % cycle -
      ordinaryDuration

  if (elapsed < 0 || elapsed >= actionDuration) {
    return idle
  }

  const progress = elapsed / actionDuration

  return {
    active: true,
    action: config.action,
    progress,
    strength: Math.sin(progress * Math.PI)
  }
}

export function renderAnimalPreview(
  name,
  seconds = 0,
  reduced = false,
  forceAction = false
) {
  const habitat = habitats.get(name)

  if (!habitat) return null

  const time = reduced
    ? 0
    : Math.max(0, seconds)

  const motion = movement(name, habitat, time)

  const behaviour = previewBehaviour(
    name,
    time,
    reduced,
    forceAction
  )

  // Land-based penguin actions must remain on land.
  // Aquatic signature actions require a water setting.
  const base = animalPreviewSprite(
    name,
    time,
    reduced,
    motion.wet
  )

  if (!base) return null

  // Use a larger working buffer so special actions
  // such as breaching have room to develop.
  const B = new Buf(
    PREVIEW_WIDTH * 2,
    PREVIEW_HEIGHT * 2
  )

  const centreX = B.w / 2
  const surfaceY = Math.round(B.h * 0.60)

  const action = applyAnimalAction(
    base,
    behaviour,
    motion.wet ? 12 : 0
  )

  let x = centreX
  let y = B.h * 0.62

  if (motion.wet) {
    y = surfaceY + 12
  } else if (habitat === 'sky') {
    y = B.h * 0.48
  }

  // Reduce ordinary locomotion during signature actions.
  const movementWeight = behaviour.active
    ? 1 - behaviour.strength
    : 1

  if (!reduced) {
    x += motion.x * movementWeight
    x += action.horizontal

    y -= motion.lift * movementWeight
    y -= action.lift
  }

  const direction = behaviour.active
    ? 1
    : motion.direction

  if (motion.wet) {
    for (let px = 24; px < B.w - 24; px++) {
      if (px % 9 < 5) {
        B.set(px, surfaceY, N.oD)
      }
    }
  }

  blit(
    B,
    action.sprite,
    Math.round(x),
    Math.round(y),
    reduced ? 0 :
      motion.rotation * movementWeight +
      action.rotation,
    {
      flip: (direction < 0) !== action.flip
    }
  )

  if (!reduced) {
    paintActionEffects(
      B,
      behaviour,
      x,
      y,
      direction,
      {
        wet: motion.wet,
        surfaceY
      }
    )
  }

  return B
}
