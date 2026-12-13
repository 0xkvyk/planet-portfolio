import { createBubbleTrail } from './planet-art/cannonball-bubbles.js'
import {
  createCannonballMotion
} from './planet-art/cannonball-motion.js'

import type {
  CannonballMotionState
} from './planet-art/cannonball-motion.js'

import {
  createDiveCamera
} from './planet-art/cannonball-camera.js'

import {
  airborneHeight,
  waterSurfaceOffset,
  isSwimmingAngle
} from './planet-art/character-jump.js'

import { createResidentTransitions } from './planet-art/resident-transitions.js'
import type { PlanetStatistics } from './services/planet-residents'

import { createTurnstileChallenge } from './services/turnstile'
import {
  getVisitorSession,
  ensureVisitorIdentity
} from './services/visitor-identity'
import { contributeAnimal } from './services/planet-contributions'
import { arrivalAngle } from './planet-art/wildlife.js'
import { getContributionStatus } from './services/visitor-identity'
import { startPlanetSync } from './services/planet-sync'
import { createAnimalPreview, startWildlifePreviews, stopWildlifePreviews, previewSignatureAction } from './wildlife-preview'
import { animalBehaviours } from './planet-art/animal-behaviour.js'
import { navigationStep } from './navigation.js'
import { performanceMonitor } from './performance-monitor'
import { meteorState, celestialPixel } from './planet-art/celestial-effects.js'
import { createAlpineSky } from './planet-art/alpine-sky.js'
import { articles } from './content/articles'
import { projects } from './content/projects'
import { certifications } from './content/certifications'
import { about } from './content/about'
import './style.css'
import { catalogue, type Resident } from './planet-art/wildlife.js'
import { frame, deg, W, H } from './planet-art/scene.js'
import { PAL } from './planet-art/engine.js'

const canvas = document.querySelector<HTMLCanvasElement>('#planet')!
const region = document.querySelector<HTMLParagraphElement>('#region')!
const ctx = canvas.getContext('2d')
if (!ctx) throw new Error('Canvas is unavailable')

canvas.width = W
canvas.height = H
const image = ctx.createImageData(W, H)
const regions = ['City · About', 'Alps · Certifications', 'Ocean · Projects', 'Desert · Blog']
let angle = 31

let swimHeadLeft = false
let characterMoving = false
let characterDistance = 0
let lastCharacterMovement = 0
const welcomeKey = 'planet:welcomed:v2'
// Allow visitors to choose how the interactive world is animated.
type MotionPreference = 'full' | 'system' | 'reduced'

const motionKey = 'planet:motion-preference:v1'
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)')

function loadMotionPreference(): MotionPreference {
  try {
    const saved = localStorage.getItem(motionKey)

    if (
      saved === 'full' ||
      saved === 'system' ||
      saved === 'reduced'
    ) {
      return saved
    }
  } catch {
    // The portfolio remains usable when storage is unavailable.
  }

  return 'full'
}

let motionPreference = loadMotionPreference()

function prefersReducedMotion(): boolean {
  return motionPreference === 'reduced' ||
    (motionPreference === 'system' && systemMotion.matches)
}

let reduced = prefersReducedMotion()

const form = document.querySelector<HTMLFormElement>('#animal-form')!
const status = document.querySelector<HTMLParagraphElement>('#animal-status')!
const list = document.querySelector<HTMLDataListElement>('#animal-list')!
const openAnimal = document.querySelector<HTMLButtonElement>('#open-animal')!
function readLocal(key: string) { try { return localStorage.getItem(key) } catch { return null } }
function saveLocal(key: string, value: string) { try { localStorage.setItem(key, value) } catch { /* Session still works. */ } }
const residents: Resident[] = []

let characterJumpHeight = 0

let characterJumpPose = 'airborne'
let characterTuck = 0

let cannonballActive = false

let diveMotion: ReturnType<
  typeof createCannonballMotion
> | null = null

let diveState: CannonballMotionState | null = null

const diveCamera = createDiveCamera()
const diveBubbles = createBubbleTrail()
let lastBubbleUpdate = performance.now()

let diveCameraOffset = 0
let diveStartAngle = 0
let diveDirection = 1
let cannonballElapsed = 0
let cannonballDepth = 0

let cannonballImpact: {
  angle: number
  born: number
  strength: number
} | null = null
let characterJumping = false
let characterJumpFrame = 0


const residentTransitions =
  createResidentTransitions(catalogue)



let houseState = 'outside'
let houseDoor = 0
let characterInside = false
let houseEntryOffset = 0

const houseTarget = 24 +
  Math.asin(10 / 262) * 180 / Math.PI

const housePrompt =
  document.querySelector<HTMLDivElement>('#house-prompt')!

const aboutDialog =
  document.querySelector<HTMLDialogElement>('#about-dialog')!

let mountainState = 'outside'
let mountainProgress = 0

let landedCanopy: {
  angle: number
  born: number
} | null = null

const mountainTarget = 128

const mountainPrompt =
  document.querySelector<HTMLDivElement>(
    '#mountain-prompt'
  )!

const certDialog =
  document.querySelector<HTMLDialogElement>(
    '#cert-dialog'
  )!

let boatLadder = 0
let boatBusy = false
let boatBoarding = false
let boatOnDeck = false
let boatProgress = 0

let boatJumping = false
let boatJumpProgress = 0

let boatCabinState = 'outside'
let boatCabinProgress = 0

const projectsDialog =
  document.querySelector<HTMLDialogElement>(
    '#projects-dialog'
  )!

const boatTarget =
  226 + Math.asin(26 / 262) * 180 / Math.PI

const boatPrompt =
  document.querySelector<HTMLDivElement>('#boat-prompt')!

const boardBoatButton =
  document.querySelector<HTMLButtonElement>('#board-boat')!

function nearBoatLadder() {
  return Math.abs(
    ((angle - boatTarget + 540) % 360) - 180
  ) <= 3.5
}

let fossilState = 'outside'
let fossilProgress = 0
let fossilExcavation = 0
let chamberOpening = 0
let chamberRope = 0
let chamberDescent = 0

let restorationProgress = 0

let restoredSand: {
  angle: number
  born: number
} | null = null


// Position the character above the buried skull.
const fossilTarget = 326 + Math.atan2(24, 230) * 180 / Math.PI

const fossilPrompt =
  document.querySelector<HTMLDivElement>('#fossil-prompt')!

const fossilButton =
  document.querySelector<HTMLButtonElement>('#excavate-fossil')!

function nearFossil() {
  return Math.abs(
    ((angle - fossilTarget + 540) % 360) - 180
  ) <= 4
}

let lastDraw = 0


// Pan the camera into the planet during underground exploration.
// The world geometry and character dimensions remain unchanged.
function undergroundCameraOffset() {
  if ([
    'descendingCavern',
    'cavernFloor',
    'ascendingCavern',
    'exploringCavern',
    'examiningAmber',
    'recordingDiscovery',
    'readingJournal',
    'returningToRope'
  ].includes(fossilState)) {

    const depth = Math.max(
      0,
      Math.min(1, chamberDescent)
    )

    const eased = depth * depth * (3 - 2 * depth)

    return Math.round(eased * 105)
  }

  return 0
}


const ALPINE_SKY_PADDING = 160

let alpineSkyCache: Uint8Array | null = null

function alpineCameraOffset() {
  if (mountainState === 'outside') return 0

  const depth = Math.max(
    0,
    Math.min(1, mountainProgress)
  )

  const eased = depth * depth * (3 - 2 * depth)

  return Math.round(eased * 105)
}

function readAlpineSky(
  x: number,
  y: number
): [number, number, number] {
  const sky = alpineSkyCache ?? (
    alpineSkyCache = createAlpineSky(
      W,
      H,
      ALPINE_SKY_PADDING
    )
  )

  const row = y + ALPINE_SKY_PADDING

  if (
    x < 0 ||
    x >= W ||
    row < 0 ||
    row >= H + ALPINE_SKY_PADDING
  ) {
    return [6, 9, 17]
  }

  const index = (row * W + x) * 3

  return [
    sky[index] ?? 6,
    sky[index + 1] ?? 9,
    sky[index + 2] ?? 17
  ]
}


function draw() {
  const started = performanceMonitor.begin()

  try {
    renderPlanetFrame()
  } finally {
    performanceMonitor.end(started)
  }
}


// Keep navigation consistent with the explorer's actual location.
function updateNavigationDock() {
  const currentAngle = ((angle % 360) + 360) % 360
  const regionIndex = Math.floor(currentAngle / 90)

  const regionKeys = ['45', '138', '226', '318']

  const targets: Record<string, number> = {
    '45': houseTarget,
    '138': mountainTarget,
    '226': boatTarget,
    '318': fossilTarget
  }

  const buttons = document.querySelectorAll<HTMLButtonElement>(
    '#destination-cards button[data-angle]'
  )

  for (const button of buttons) {
    const key = button.dataset.angle || ''
    const target = targets[key]

    if (target === undefined) continue

    const distance = Math.abs(
      ((target - currentAngle + 540) % 360) - 180
    )

    const inRegion = key === regionKeys[regionIndex]

    const travelling =
      button.classList.contains('travelling')

    const arrived =
      inRegion &&
      distance <= 2 &&
      !characterMoving &&
      !travelling

    button.classList.toggle('current-region', inRegion)
    button.classList.toggle('destination-arrived', arrived)

    if (inRegion) {
      if (button.getAttribute('aria-current') !== 'location') {
        button.setAttribute('aria-current', 'location')
      }
    } else {
      button.removeAttribute('aria-current')
    }
  }
}

function renderPlanetFrame() {
  updateNavigationDock()

  fossilPrompt.hidden =
    !nearFossil() ||
    fossilState !== 'outside' ||
    houseState !== 'outside' ||
    mountainState !== 'outside' ||
    boatBusy ||
    boatOnDeck ||
    !form.hidden

  boatPrompt.hidden =
    !nearBoatLadder() ||
    houseState !== 'outside' ||
    mountainState !== 'outside' ||
    !form.hidden

  boardBoatButton.disabled = boatBusy

  if (landedCanopy &&
      Date.now() - landedCanopy.born >= 3000) {
    landedCanopy = null
  }

  const mountainDistance = Math.abs(
    ((angle - mountainTarget + 540) % 360) - 180
  )

  mountainPrompt.hidden =
    mountainState !== 'outside' ||
    houseState !== 'outside' ||
    mountainDistance > 4 ||
    !form.hidden

  const distance = Math.abs(
    ((angle - houseTarget + 540) % 360) - 180
  )

  housePrompt.hidden =
    houseState !== 'outside' || distance > 3.5

  lastDraw = performance.now()
  const bubbleNow = performance.now()

  diveBubbles.update(
    Math.min(0.1, (bubbleNow - lastBubbleUpdate) / 1000),
    angle,
    diveState?.depth ?? 0,
    cannonballActive && !reduced
  )

  lastBubbleUpdate = bubbleNow

  const pixels = frame(deg(angle), {
    diveBubbles: diveBubbles.snapshot(),
    characterJumpHeight,
    characterJumping,
    characterJumpPose,
    characterTuck,
    cannonballActive,
    diveState,
    cannonballElapsed,
    cannonballDepth,
    cannonballImpact,
    t: angle / 24,
    swimHeadLeft,
    residents: residentTransitions.getRenderableResidents(
      residents,
      Date.now(),
      reduced
    ),
    now: Date.now(),
    reduced,
    characterMoving,
    houseDoor,
    characterInside,
    houseEntryOffset,
    mountainActive: mountainState !== 'outside',
    mountainProgress,
    boatLadder,
    boatBoarding,
    boatOnDeck,
    boatProgress,
    fossilActive: fossilState !== 'outside' &&
      fossilState !== 'approaching',
    fossilState,
    fossilProgress,
    fossilExcavation,
    chamberOpening,
    chamberRope,
    chamberDescent,
    restorationProgress,
    restoredSand,

    boatJumping,
    boatJumpProgress,
    boatCabinState,
    boatCabinProgress,
    landedCanopy,
    mountainDescending: mountainState === 'descending',
    mountainAtSummit: mountainState === 'summit',
    houseTransition:
      houseState === 'entering' ||
      houseState === 'exiting',
    houseExiting: houseState === 'exiting',
    houseEntryProgress: houseState === 'exiting'
      ? 1 - houseEntryOffset / 9
      : houseEntryOffset / 9,


    characterFrame: reduced
      ? 0
      : characterMoving
        ? Math.floor(characterDistance / 6)
        : Math.floor(performance.now() / 180)
  }).d
  const mountainPan = alpineCameraOffset()

  const meteor =
    mountainPan > 30 && !reduced
      ? meteorState(performance.now(), W, H)
      : null

  const cameraOffsetY =
    undergroundCameraOffset() -
    mountainPan +
    Math.round(diveCameraOffset)

  document.body.classList.toggle(
    'exploring-alpine',
    mountainState !== 'outside'
  )

  canvas.classList.toggle(
    'underground-view',
    cameraOffsetY > 0
  )

  document.body.classList.toggle(
    'exploring-underground',
    undergroundCameraOffset() > 0
  )

  for (let i = 0; i < W * H; i++) {
    const sourceY =
      Math.floor(i / W) + cameraOffsetY

    const sourceX = i % W

    const sourceIndex =
      sourceY * W + sourceX

    let colour

    if (sourceY < 0) {
      colour = celestialPixel(
        sourceX,
        sourceY,
        readAlpineSky(sourceX, sourceY),
        meteor
      )
    } else if (sourceIndex < pixels.length) {
      colour = PAL[pixels[sourceIndex]!] ?? PAL[0]!

      // Blend the original upper sky into the expanded
      // galactic background without recolouring the mountain.
      if (mountainPan > 0 && sourceY < 30 &&
          pixels[sourceIndex] === 0) {

        const galaxy = readAlpineSky(sourceX, sourceY)

        const blend =
          Math.min(1, mountainPan / 105) *
          (1 - sourceY / 30)

        colour = [
          Math.round(colour[0]! * (1 - blend)
            + galaxy[0]! * blend),

          Math.round(colour[1]! * (1 - blend)
            + galaxy[1]! * blend),

          Math.round(colour[2]! * (1 - blend)
            + galaxy[2]! * blend)
        ]
      }
    } else {
      colour = PAL[0]!
    }
    const offset = i * 4
    image.data[offset] = colour[0]!
    image.data[offset + 1] = colour[1]!
    image.data[offset + 2] = colour[2]!
    image.data[offset + 3] = 255
  }
  ctx!.putImageData(image, 0, 0)
  const label = regions[Math.floor(angle / 90)]!
  if (region.textContent !== label) region.textContent = label
}

function go(next: number, direction = 0) {
  if (cannonballActive) return
  if (fossilState !== 'outside') return
  if (
    boatBusy ||
    boatOnDeck ||
    boatCabinState !== 'outside'
  ) return
  if (
    houseState !== 'outside' ||
    mountainState !== 'outside'
  ) return

  if (direction !== 0) {
    swimHeadLeft = direction < 0
    characterMoving = true
    lastCharacterMovement = performance.now()

    const distance = Math.abs(
      ((next - angle + 540) % 360) - 180
    )

    characterDistance += distance
  }
  angle = ((next % 360) + 360) % 360
  draw()
}

const leftKeys = ['ArrowLeft', 'KeyA']
const rightKeys = ['ArrowRight', 'KeyD']
const movementKeys = new Set([...leftKeys, ...rightKeys])
const held = new Set<string>()
let animation = 0
let previous = 0

let travelTarget: number | null = null
let travelButton: HTMLButtonElement | null = null

function canTravel() {
  return (
    fossilState === 'outside' &&
    houseState === 'outside' &&
    mountainState === 'outside' &&
    !boatBusy &&
    !boatOnDeck &&
    boatCabinState === 'outside' &&
    form.hidden
  )
}

function clearTravel() {
  travelTarget = null

  if (travelButton) {
    travelButton.classList.remove('travelling')
    travelButton.removeAttribute('aria-busy')
  }

  travelButton = null
}


interface QueuedDestination {
  target: number
  button: HTMLButtonElement
}

let queuedDestination: QueuedDestination | null = null
let departureRunning = false


function destinationTargets(): Record<string, number> {
  return {
    '45': houseTarget,
    '138': mountainTarget,
    '226': boatTarget,
    '318': fossilTarget
  }
}

function cancelQueuedDestination() {
  if (queuedDestination) {
    queuedDestination.button.classList.remove('travelling')
    queuedDestination.button.removeAttribute('aria-busy')
  }

  queuedDestination = null
}

function currentLandmark(): string | null {
  if (houseState !== 'outside') return '45'
  if (mountainState !== 'outside') return '138'

  if (
    boatBusy ||
    boatOnDeck ||
    boatCabinState !== 'outside'
  ) return '226'

  if (fossilState !== 'outside') return '318'

  return null
}

// Wait for an existing animation to finish without
// interrupting its state or modifying its coordinates.
function waitForTravelAvailability(
  timeout = 60000
): Promise<boolean> {
  const started = performance.now()

  return new Promise(resolve => {
    function check() {
      if (!queuedDestination) {
        resolve(false)
        return
      }

      if (canTravel()) {
        resolve(true)
        return
      }

      if (performance.now() - started >= timeout) {
        resolve(false)
        return
      }

      window.setTimeout(check, 50)
    }

    check()
  })
}

async function processQueuedDestination() {
  if (departureRunning || !queuedDestination) return

  departureRunning = true

  try {
    if (houseState === 'inside') {
      await exitHouse()

    } else if (mountainState === 'summit') {
      await descendMountain()

    } else if (boatOnDeck && !boatBusy) {
      await deployBoatLadder()

    } else if (fossilState === 'readingJournal') {
      closeArticlesJournal()
    }

    // Some exit handlers return before their entire
    // environmental restoration sequence finishes.
    const ready = await waitForTravelAvailability()

    if (!ready || !queuedDestination) {
      cancelQueuedDestination()
      return
    }

    const next = queuedDestination

    cancelQueuedDestination()

    travelToDestination(
      next.target,
      next.button
    )

  } catch (error) {
    cancelQueuedDestination()
    console.error('Destination travel failed:', error)

  } finally {
    departureRunning = false
  }
}

function requestDestination(key: string) {
  const targets = destinationTargets()
  const target = targets[key]

  if (target === undefined) return

  // Selecting the current landmark does not force an exit.
  if (currentLandmark() === key) {
    cancelQueuedDestination()
    return
  }

  const button = document.querySelector<HTMLButtonElement>(
    '#destination-cards button[data-angle="' + key + '"]'
  )

  if (!button) return

  if (canTravel() && !departureRunning) {
    cancelQueuedDestination()
    travelToDestination(target, button)
    return
  }

  // Only initiate departure from a stable landmark state.
  // Transitional animations must finish first.
  const readyToLeave =
    houseState === 'inside' ||
    mountainState === 'summit' ||
    (boatOnDeck && !boatBusy) ||
    fossilState === 'readingJournal'

  if (!readyToLeave && !departureRunning) return

  cancelQueuedDestination()

  queuedDestination = { target, button }

  button.classList.add('travelling')
  button.setAttribute('aria-busy', 'true')

  void processQueuedDestination()
}

function travelToDestination(
  target: number,
  button: HTMLButtonElement
) {
  if (!canTravel()) return

  // Cancel previous movement before starting a new journey.
  stopMoving()

  travelTarget = target
  travelButton = button

  button.classList.add('travelling')
  button.setAttribute('aria-busy', 'true')

  previous = 0

  animation = requestAnimationFrame(move)
}

function move(now: number) {
  animation = 0
  if (!held.size && travelTarget === null) return

  const seconds = previous ? Math.min((now - previous) / 1000, 0.08) : 1 / 60
  previous = now

 // Automatic journeys share the existing movement loop.
 if (travelTarget !== null) {
   if (!canTravel()) {
     stopMoving()
     return
   }

   const step = navigationStep(
     angle,
     travelTarget,
     65 * seconds
   )

   // Using go() preserves facing direction, character movement,
   // distance-based animation and existing terrain rendering.
   go(step.angle, step.direction)

   if (step.arrived) {
     stopMoving()
     draw()
     return
   }

   animation = requestAnimationFrame(move)
   return
 }

  const left = leftKeys.some((key) => held.has(key))
  const right = rightKeys.some((key) => held.has(key))
  const direction = Number(right) - Number(left)

  if (direction) {
    go(angle + direction * 65 * seconds, direction)
  } else {
    characterMoving = false
  }
  animation = requestAnimationFrame(move)
}

function stopMoving() {
 clearTravel()
  characterMoving = false
  held.clear()
  cancelAnimationFrame(animation)
  animation = 0
  previous = 0
}

window.addEventListener('keydown', (event) => {
  if (!movementKeys.has(event.code) || event.isComposing) return
  if (event.altKey || event.ctrlKey || event.metaKey) return
  if (event.target instanceof HTMLElement &&
      (event.target.isContentEditable || event.target.closest('input, textarea, select'))) return

  event.preventDefault()
  if (travelTarget !== null) {
   stopMoving()
 }

 held.add(event.code)
  if (!animation) animation = requestAnimationFrame(move)
})

window.addEventListener('keyup', (event) => {
  if (!movementKeys.has(event.code)) return
  held.delete(event.code)
  if (!held.size && travelTarget === null) stopMoving()
})

window.addEventListener('keydown', event => {
 if (event.code === 'Escape' && travelTarget !== null) {
   stopMoving()
   draw()
 }
})

window.addEventListener('blur', stopMoving)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopMoving()
})

document.querySelector('#left')!.addEventListener('click', () => {
 stopMoving()
 go(angle - 3, -1)
})
document.querySelector('#right')!.addEventListener('click', () => {
 stopMoving()
 go(angle + 3, 1)
})

document.querySelectorAll<HTMLButtonElement>(
  '#destination-cards [data-angle]'
).forEach(button => {
  button.addEventListener('click', () => {
    requestDestination(button.dataset.angle || '')
  })
})

draw()

for (const [name] of catalogue) {
  const option = document.createElement('option')
  option.value = name
  list.append(option)
}
form.hidden = true
function closeAnimalPrompt() {
  form.hidden = true
  saveLocal(welcomeKey, '1')
  openAnimal.focus()
}
openAnimal.addEventListener('click', openWildlifeCollection)
document.querySelector('#skip-animal')!.addEventListener('click', closeAnimalPrompt)

form.addEventListener('submit', event => {
  event.preventDefault()
  status.textContent = 'Shared wildlife contributions are coming soon.'
})

window.setInterval(() => {
  if (houseState === 'outside' && performance.now() - lastCharacterMovement > 150) {
    characterMoving = false
  }

  if (!document.hidden &&
      performance.now() - lastDraw >= 100) {
    draw()
  }
}, 125)

status.textContent = `${residents.length} of 20 residents.`


// The content is deliberately independent of the rendering code.
const aboutContent =
  document.querySelector<HTMLDivElement>('#about-content')!

const heading = document.createElement('h3')
heading.textContent = about.name

const title = document.createElement('p')
title.textContent = about.title

const intro = document.createElement('p')
intro.textContent = about.introduction

const interests = document.createElement('ul')

for (const item of about.interests) {
  const li = document.createElement('li')
  li.textContent = item
  interests.append(li)
}

const description = document.createElement('p')
description.textContent = about.description

aboutContent.append(
  heading,
  title,
  intro,
  interests,
  description
)

function animateHouse(
  duration: number,
  update: (progress: number) => void
): Promise<void> {
  if (reduced) {
    update(1)
    draw()
    return Promise.resolve()
  }

  return new Promise(resolve => {
    const start = performance.now()

    function tick(now: number) {
      const p = Math.min(1, (now - start) / duration)
      const eased = p * p * (3 - 2 * p)

      update(eased)
      draw()

      if (p < 1) {
        requestAnimationFrame(tick)
      } else {
        resolve()
      }
    }

    requestAnimationFrame(tick)
  })
}

async function enterHouse() {
  if (characterJumping) return

  const distance = Math.abs(
    ((angle - houseTarget + 540) % 360) - 180
  )

  if (houseState !== 'outside' || distance > 3.5) return
  if (!form.hidden) return

  stopMoving()
  houseState = 'opening'
  housePrompt.hidden = true

  // Approach the doorway smoothly.
  const initialAngle = angle

  await animateHouse(250, p => {
    angle = initialAngle + (houseTarget - initialAngle) * p
    characterMoving = true
    characterDistance += 1
  })

  characterMoving = false

  // Swing open the wooden door.
  await animateHouse(380, p => {
    houseDoor = p
  })

  // Step into the doorway.
  houseState = 'entering'

  await animateHouse(850, p => {
    characterMoving = true
    characterEntryStep(p)
    houseEntryOffset = p * 9

    characterInside = p >= 1
  })

  characterMoving = false
  characterInside = true

  // Close the door before presenting the portfolio.
  houseState = 'closing'

  await animateHouse(350, p => {
    houseDoor = 1 - p
  })

  houseState = 'inside'
  aboutDialog.show()
}

function characterEntryStep(progress: number) {
  characterDistance = Math.floor(progress * 24)
}

async function exitHouse() {
  if (houseState !== 'inside') return

  houseState = 'exitOpening'

  await fadePortfolioPanel(aboutDialog)

  await animateHouse(350, p => {
    houseDoor = p
  })

  houseState = 'exiting'

  await animateHouse(850, p => {
    characterInside = p <= 0
    characterMoving = true
    houseEntryOffset = 9 * (1 - p)
    characterEntryStep(p)
  })

  characterInside = false
  characterMoving = false
  houseEntryOffset = 0

  houseState = 'exitClosing'

  await animateHouse(350, p => {
    houseDoor = 1 - p
  })

  houseState = 'outside'
  canvas.focus()
  draw()
}

document.querySelector('#enter-house')!
  .addEventListener('click', () => { void enterHouse() })

document.querySelector('#leave-house')!
  .addEventListener('click', () => { void exitHouse() })

window.addEventListener('keydown', event => {
  if (event.repeat || event.isComposing) return
  if (event.ctrlKey || event.altKey || event.metaKey) return

  if (event.target instanceof HTMLElement &&
      (event.target.isContentEditable ||
       event.target.closest('input, textarea, select'))) return

  if (event.code === 'KeyW' || event.code === 'ArrowUp') {
    if (houseState === 'outside' && !housePrompt.hidden) {
      event.preventDefault()
      void enterHouse()
    }
  }

  if (event.code === 'KeyS' || event.code === 'ArrowDown') {
    if (houseState === 'inside') {
      event.preventDefault()
      void exitHouse()
    }
  }
})

aboutDialog.addEventListener('cancel', event => {
  event.preventDefault()
  void exitHouse()
})

draw()


// Render verified certification information.
const certContent =
  document.querySelector<HTMLDivElement>(
    '#cert-content'
  )!

if (certifications.length === 0) {
  const empty = document.createElement('p')
  empty.textContent =
    'My certification collection is being prepared.'
  certContent.append(empty)
}

for (const cert of certifications) {
  const card = document.createElement('article')
  card.className = 'cert-card'

  const title = document.createElement('h3')
  title.textContent = cert.title

  const issuer = document.createElement('p')
  issuer.textContent = cert.issuer

  card.append(title, issuer)

  if (cert.date) {
    const date = document.createElement('p')
    date.textContent = cert.date
    card.append(date)
  }

  if (cert.credentialUrl) {
    try {
      const url = new URL(cert.credentialUrl)

      if (url.protocol === 'https:') {
        const link = document.createElement('a')
        link.href = url.href
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        link.textContent = 'Verify credential'
        card.append(link)
      }
    } catch {
      // Ignore invalid verification links.
    }
  }

  certContent.append(card)
}

async function climbMountain() {
  if (characterJumping) return

  const distance = Math.abs(
    ((angle - mountainTarget + 540) % 360) - 180
  )

  if (
    mountainState !== 'outside' ||
    houseState !== 'outside' ||
    distance > 4 ||
    !form.hidden
  ) return

  stopMoving()
  mountainPrompt.hidden = true

  const initialAngle = angle

  // Align the camera with the central mountain.
  await animateHouse(250, p => {
    angle = initialAngle +
      (mountainTarget - initialAngle) * p
  })

  mountainState = 'climbing'
  mountainProgress = 0

  // Trek along the switchback trail.
  await animateHouse(8400, p => {
    mountainProgress = p
  })

  mountainProgress = 1
  mountainState = 'summit'
  draw()

  if (!reduced) {
    await new Promise<void>(
      resolve => setTimeout(resolve, 500)
    )
  }

  certDialog.show()
}

async function descendMountain() {
  if (mountainState !== 'summit') return

  mountainState = 'descending'

  await fadePortfolioPanel(certDialog)

  await animateHouse(7000, p => {
    mountainProgress = 1 - p
  })

  mountainProgress = 0

  landedCanopy = {
    angle: angle - 5,
    born: Date.now()
  }

  mountainState = 'outside'

  canvas.focus()
  draw()
}

document.querySelector('#climb-mountain')!
  .addEventListener('click', () => {
    void climbMountain()
  })

document.querySelector('#descend-mountain')!
  .addEventListener('click', () => {
    void descendMountain()
  })

window.addEventListener('keydown', event => {
  if (
    event.repeat ||
    event.isComposing ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey
  ) return

  if (
    event.target instanceof HTMLElement &&
    (
      event.target.isContentEditable ||
      event.target.closest('input, textarea, select')
    )
  ) return

  if (
    (event.code === 'KeyW' ||
     event.code === 'ArrowUp') &&
    !mountainPrompt.hidden
  ) {
    event.preventDefault()
    void climbMountain()
  }

  if (
    (event.code === 'KeyS' ||
     event.code === 'ArrowDown') &&
    mountainState === 'summit'
  ) {
    event.preventDefault()
    void descendMountain()
  }
})

certDialog.addEventListener('cancel', event => {
  event.preventDefault()
  void descendMountain()
})

draw()


async function deployBoatLadder() {
  if (characterJumping) return

  if (
    boatBusy ||
    (!boatOnDeck && !nearBoatLadder()) ||
    houseState !== 'outside' ||
    mountainState !== 'outside' ||
    !form.hidden
  ) return

  stopMoving()
  boatBusy = true

  const leaving = boatOnDeck

  try {
    if (leaving) {
      // Only leave the cabin if the character is still inside.
      if (boatCabinState === 'inside') {
        await leaveBoatCabin()
      }

      boardBoatButton.textContent =
        'Preparing to jump...'

      boatJumpProgress = 0
      boatJumping = true

      // Keep movement locked throughout the jump.
      await animateHouse(2200, p => {
        boatJumpProgress = p

        // Pull the ladder back aboard during departure.
        boatLadder = Math.max(0, 1 - p * 2)
      })

      // Align the normal swimmer with the impact location.
      const landingRadius = 262 - 12 + 7
      angle = 226 +
        Math.atan2(116 - 50, landingRadius) *
        180 / Math.PI

      boatOnDeck = false
      boatBoarding = false
      boatJumping = false
      boatJumpProgress = 0
      boatProgress = 0
      boatLadder = 0

      characterMoving = false

      boardBoatButton.textContent =
        '[ W / ↑ ] Board expedition boat'
    } else {
      boardBoatButton.textContent =
        'Approaching ladder...'

      const initialAngle = angle

      await animateHouse(300, p => {
        angle = initialAngle +
          (boatTarget - initialAngle) * p
      })

      boardBoatButton.textContent =
        'Lowering rope ladder...'

      await animateHouse(850, p => {
        boatLadder = p
      })

      boardBoatButton.textContent =
        'Climbing aboard...'

      boatProgress = 0
      boatBoarding = true

      await animateHouse(3400, p => {
        boatProgress = p
      })

      boatOnDeck = true
      boatBoarding = false

      await enterBoatCabin()

      boardBoatButton.textContent =
        '[ S / ↓ ] Leave expedition boat'
    }
  } finally {
    boatBusy = false
    canvas.focus()
    draw()
  }
}

boardBoatButton.addEventListener('click', () => {
  void deployBoatLadder()
})

window.addEventListener('keydown', event => {
  if (
    event.repeat ||
    event.isComposing ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey
  ) return

  if (
    event.target instanceof HTMLElement &&
    (
      event.target.isContentEditable ||
      event.target.closest('input, textarea, select')
    )
  ) return

  if (boatPrompt.hidden || boatBusy) return

  const enter =
    event.code === 'KeyW' ||
    event.code === 'ArrowUp'

  const exit =
    event.code === 'KeyS' ||
    event.code === 'ArrowDown'

  if ((enter && !boatOnDeck) ||
      (exit && boatOnDeck)) {
    event.preventDefault()
    void deployBoatLadder()
  }
})

draw()


const projectsContent =
  document.querySelector<HTMLDivElement>(
    '#projects-content'
  )!

for (const project of projects) {
  const card = document.createElement('article')
  card.className = 'project-card'

  const title = document.createElement('h3')
  title.textContent = project.title

  const state = document.createElement('span')
  state.className = 'project-status'
  state.textContent = project.status

  const description = document.createElement('p')
  description.textContent = project.description

  const technologies = document.createElement('div')
  technologies.className = 'project-technologies'

  for (const technology of project.technologies) {
    const tag = document.createElement('span')
    tag.textContent = technology
    technologies.append(tag)
  }

  card.append(title, state, description, technologies)

  for (const [label, address] of [
    ['View source code', project.repository],
    ['Live demonstration', project.demo]
  ]) {
    if (typeof address !== 'string' ||
        typeof label !== 'string') continue

    try {
      const url = new URL(address)

      if (url.protocol === 'https:') {
        const link = document.createElement('a')
        link.href = url.href
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        link.textContent = label
        card.append(link, document.createElement('br'))
      }
    } catch {
      // Ignore invalid links.
    }
  }

  projectsContent.append(card)
}

async function cabinStage(
  state: string,
  duration: number
) {
  boatCabinState = state
  boatCabinProgress = 0

  await animateHouse(duration, p => {
    boatCabinProgress = p
  })
}

async function enterBoatCabin() {
  await cabinStage('recovering', 550)
  await cabinStage('walking', 1200)
  await cabinStage('opening', 400)
  await cabinStage('entering', 450)
  await cabinStage('closing', 400)

  boatCabinState = 'inside'
  draw()

  projectsDialog.show()
}

async function leaveBoatCabin() {
  if (boatCabinState !== 'inside') return

  boatCabinState = 'exitOpening'

  await fadePortfolioPanel(projectsDialog)

  await cabinStage('exitOpening', 400)
  await cabinStage('exiting', 450)
  await cabinStage('exitClosing', 350)
  await cabinStage('returning', 1200)

  boatCabinState = 'outside'
  boatCabinProgress = 0
}

document.querySelector('#leave-boat')!
  .addEventListener('click', () => {
    if (!boatBusy && boatOnDeck) {
      void deployBoatLadder()
    }
  })

projectsDialog.addEventListener('cancel', event => {
  event.preventDefault()

  if (!boatBusy && boatOnDeck) {
    void deployBoatLadder()
  }
})

projectsDialog.addEventListener('keydown', event => {
  if (event.repeat || event.ctrlKey ||
      event.altKey || event.metaKey) return

  if (event.code === 'KeyS' ||
      event.code === 'ArrowDown') {
    event.preventDefault()
    event.stopPropagation()

    if (!boatBusy && boatOnDeck) {
      void deployBoatLadder()
    }
  }
})


async function excavateFossil() {
  if (characterJumping) return

  if (
    fossilState !== 'outside' ||
    !nearFossil() ||
    houseState !== 'outside' ||
    mountainState !== 'outside' ||
    boatBusy ||
    boatOnDeck ||
    !form.hidden
  ) return

  stopMoving()

  fossilState = 'approaching'
  fossilPrompt.hidden = true

  const initialAngle = angle
  swimHeadLeft = fossilTarget < initialAngle

  try {
    await animateHouse(300, p => {
      angle = initialAngle +
        (fossilTarget - initialAngle) * p

      characterMoving = true
      characterDistance += 1
    })

    characterMoving = false

    // Kneel and prepare the shovel.
    fossilState = 'preparing'
    fossilProgress = 0

    await animateHouse(500, p => {
      fossilProgress = p
    })

    // Remove the upper sediment.
    fossilState = 'digging'

    await animateHouse(2000, p => {
      fossilProgress = p
      fossilExcavation = p * 0.65
    })

    // Switch to the archaeological brush.
    fossilState = 'brushing'
    fossilProgress = 0

    await animateHouse(2000, p => {
      fossilProgress = p
      fossilExcavation = 0.65 + p * 0.35
    })

    // The fossil remains exposed after discovery.
    fossilExcavation = 1

    // Reveal the prehistoric memory after excavation.
    // Discover the underground chamber.
    fossilState = 'discovering'
    fossilProgress = 0

    await animateHouse(900, p => {
      chamberOpening = p
      fossilProgress = p
    })

    // Prepare the rope.
    fossilState = 'anchoring'

    await animateHouse(600, p => {
      fossilProgress = p
    })

    // Lower the rope into the chamber.
    await animateHouse(1000, p => {
      chamberRope = p
    })

    fossilState = 'chamberReady'
    draw()

    // Hold the discovery briefly before restoring the surface.
    // The actual rope descent is connected in the next step.
    // Descend using the deployed rope.
    fossilState = 'descendingCavern'
    chamberDescent = 0

    await animateHouse(3800, p => {
      chamberDescent = p
    })

    chamberDescent = 1
    fossilState = 'cavernFloor'
    draw()

    // Temporary observation checkpoint.
    await animateHouse(400, () => {})

    // Walk from the rope towards the amber.
    fossilState = 'exploringCavern'
    fossilProgress = 0

    await animateHouse(1600, p => {
      fossilProgress = p
    })

    // Examine the preserved prehistoric insect.
    fossilState = 'examiningAmber'
    fossilProgress = 0

    await animateHouse(2200, p => {
      fossilProgress = p
    })

    // Record the discovery in a field notebook.
    fossilState = 'recordingDiscovery'
    fossilProgress = 0

    await animateHouse(800, p => {
      fossilProgress = p
    })

    // Remain underground until the visitor exits the journal.
    fossilState = 'readingJournal'
    fossilProgress = 1
    draw()

    await openArticlesJournal()

    // Walk back to the rope before ascending.
    fossilState = 'returningToRope'
    fossilProgress = 0

    await animateHouse(1600, p => {
      fossilProgress = p
    })

    // Return along the same rope.
    fossilState = 'ascendingCavern'

    await animateHouse(3500, p => {
      chamberDescent = 1 - p
    })

    chamberDescent = 0
    fossilState = 'anchoring'

    // Return to the surface before filling the shaft.
    fossilState = 'surfaceArrival'

    await animateHouse(400, p => {
      fossilProgress = p
    })

    // Retrieve the rope while the entrance stays open.
    fossilState = 'retrievingRope'

    await animateHouse(700, p => {
      chamberRope = 1 - p
      fossilProgress = p
    })

    chamberRope = 0

    // Four shovel strokes refill the upper shaft.
    fossilState = 'backfilling'
    restorationProgress = 0

    await animateHouse(2000, p => {
      restorationProgress = p
      fossilProgress = p
    })

    // Remaining loose sediment settles naturally.
    fossilState = 'settling'

    await animateHouse(800, p => {
      restorationProgress = p
      fossilProgress = p
    })

    chamberOpening = 0
    fossilExcavation = 0

    // Smooth the restored surface.
    fossilState = 'levellingSand'

    await animateHouse(600, p => {
      restorationProgress = p
      fossilProgress = p
    })

    restoredSand = {
      angle: angle,
      born: Date.now()
    }

    restorationProgress = 0

    chamberOpening = 0
    chamberRope = 0

  } finally {
    fossilState = 'outside'
    fossilProgress = 0
    characterMoving = false

    canvas.focus()
    draw()
  }
}

fossilButton.addEventListener('click', () => {
  void excavateFossil()
})

window.addEventListener('keydown', event => {
  if (
    event.repeat ||
    event.isComposing ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey
  ) return

  if (event.target instanceof HTMLElement &&
      (event.target.isContentEditable ||
       event.target.closest('input, textarea, select'))) return

  if (
    (event.code === 'KeyS' ||
     event.code === 'ArrowDown') &&
    !fossilPrompt.hidden
  ) {
    event.preventDefault()
    void excavateFossil()
  }
})

draw()


const articlesDialog =
  document.querySelector<HTMLDialogElement>(
    '#articles-dialog'
  )!

const articlesContent =
  document.querySelector<HTMLDivElement>(
    '#articles-content'
  )!

let resolveJournalExit: (() => void) | null = null

if (articles.length === 0) {
  const empty = document.createElement('p')

  empty.textContent =
    'My research journal is being prepared. Check back for new discoveries.'

  articlesContent.append(empty)
}

for (const article of articles) {
  const card = document.createElement('article')
  card.className = 'article-card'

  const category = document.createElement('span')
  category.className = 'article-category'
  category.textContent = article.category

  const title = document.createElement('h3')
  title.textContent = article.title

  const meta = document.createElement('p')
  meta.className = 'article-meta'
  meta.textContent = [
    article.date,
    article.readingTime
  ].filter(Boolean).join(' · ')

  const summary = document.createElement('p')
  summary.textContent = article.summary

  card.append(category, title, meta, summary)

  if (article.image) {
    const image = document.createElement('img')
    image.src = article.image
    image.alt = article.title
    image.loading = 'lazy'
    card.append(image)
  }

  if (article.content) {
    const details = document.createElement('details')
    const heading = document.createElement('summary')

    heading.textContent = 'Read article'
    details.append(heading)

    for (const paragraph of article.content) {
      const text = document.createElement('p')
      text.textContent = paragraph
      details.append(text)
    }

    card.append(details)
  }

  if (article.url) {
    try {
      const url = new URL(article.url)

      if (url.protocol === 'https:') {
        const link = document.createElement('a')
        link.href = url.href
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        link.textContent = 'Read more'
        card.append(link)
      }
    } catch {
      // Ignore invalid article links.
    }
  }

  articlesContent.append(card)
}

function openArticlesJournal(): Promise<void> {
  return new Promise(resolve => {
    resolveJournalExit = resolve
    articlesDialog.show()
  })
}

async function closeArticlesJournal() {
  if (!resolveJournalExit) return

  const resume = resolveJournalExit
  resolveJournalExit = null

  await fadePortfolioPanel(articlesDialog)

  resume()
}

document.querySelector('#leave-chamber')!
  .addEventListener('click', closeArticlesJournal)

articlesDialog.addEventListener('cancel', event => {
  event.preventDefault()
  closeArticlesJournal()
})

articlesDialog.addEventListener('keydown', event => {
  if (
    event.repeat ||
    event.isComposing ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey
  ) return

  if (
    event.code === 'KeyW' ||
    event.code === 'ArrowUp'
  ) {
    event.preventDefault()
    event.stopPropagation()

    closeArticlesJournal()
  }
})


// Initialize optional developer diagnostics.
performanceMonitor.initialize(canvas)






// Cancel an onward journey without interrupting
// the departure animation already in progress.
window.addEventListener('keydown', event => {
  if (event.isComposing) return

  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey
  ) return

  if (
    event.target instanceof HTMLElement &&
    (
      event.target.isContentEditable ||
      event.target.closest('input, textarea, select')
    )
  ) return

  if (
    event.code === 'Escape' ||
    movementKeys.has(event.code)
  ) {
    cancelQueuedDestination()
  }
})



// Optional introduction for first-time visitors.
const planetWelcome =
  document.querySelector<HTMLElement>('#planet-welcome')!

const planetWelcomeKey = 'planet-introduction-v1'

planetWelcome.hidden =
  readLocal(planetWelcomeKey) === '1'

function dismissPlanetWelcome() {
  if (planetWelcome.hidden) return

  planetWelcome.hidden = true
  saveLocal(planetWelcomeKey, '1')
}

document.querySelector('#start-exploring')!
  .addEventListener('click', () => {
    dismissPlanetWelcome()
    canvas.focus()
  })

document.querySelector('#welcome-wildlife')!
  .addEventListener('click', () => {
    dismissPlanetWelcome()
    openAnimal.click()
  })

// Exploring directly also dismisses the introduction.
document.querySelectorAll(
  '.controls button, #destination-cards button'
).forEach(button => {
  button.addEventListener(
    'click',
    dismissPlanetWelcome
  )
})

window.addEventListener('keydown', event => {
  if (event.isComposing ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey) return

  if (event.target instanceof HTMLElement &&
      (
        event.target.isContentEditable ||
        event.target.closest('input, textarea, select')
      )) return

  if (movementKeys.has(event.code) ||
      event.code === 'Escape') {
    dismissPlanetWelcome()
  }
})


// Wildlife collection and resident management.

const wildlifeDialog =
  document.querySelector<HTMLDialogElement>('#wildlife-dialog')!

const wildlifeSearch =
  document.querySelector<HTMLInputElement>('#wildlife-search')!

const wildlifeHabitat =
  document.querySelector<HTMLSelectElement>('#wildlife-habitat')!

const wildlifePopulation =
  document.querySelector<HTMLElement>('#wildlife-population')!

const wildlifeCapacity =
  document.querySelector<HTMLProgressElement>('#wildlife-capacity')!

const wildlifeCatalogue =
  document.querySelector<HTMLElement>('#wildlife-catalogue')!

const wildlifeResidents =
  document.querySelector<HTMLElement>('#wildlife-residents')!

const wildlifeDiscover =
  document.querySelector<HTMLElement>('#wildlife-discover')!

const wildlifeMessage =
  document.querySelector<HTMLElement>('#wildlife-message')!

const discoverTab =
  document.querySelector<HTMLButtonElement>('#wildlife-discover-tab')!

const residentsTab =
  document.querySelector<HTMLButtonElement>('#wildlife-residents-tab')!

const habitatLabels: Record<string, string> = {
  city: 'City',
  alps: 'Mountains',
  desert: 'Desert',
  water: 'Ocean',
  shore: 'Coastline',
  sky: 'Sky'
}

function wildlifeTitle(name: string) {
  return name.charAt(0).toUpperCase() + name.slice(1)
}

function refreshWildlifePopulation() {
  wildlifePopulation.textContent =
    residents.length + ' of 20 residents'

  wildlifeCapacity.value = residents.length

  status.textContent =
    residents.length + ' of 20 residents.'
}


function addWildlife(name: string) {
  if (contributionEligibility !== 'eligible') return

  openContributionConfirmation(name)
}


// Contribution eligibility is determined by the shared backend.
type ContributionEligibility =
  | 'checking'
  | 'eligible'
  | 'contributed'
  | 'unavailable'

let contributionEligibility: ContributionEligibility = 'checking'
let contributedAnimal: string | null = null
let eligibilityRequest = 0

async function refreshContributionEligibility() {
  const request = ++eligibilityRequest

  contributionEligibility = 'checking'

  updateContributionEligibility()

  try {
    const result = await getContributionStatus()

    if (request !== eligibilityRequest) return

    contributionEligibility = result.has_contributed
      ? 'contributed'
      : 'eligible'

    contributedAnimal = result.animal_name ?? null

  } catch (error) {
    if (request !== eligibilityRequest) return

    contributionEligibility = 'unavailable'

    console.error(
      'Unable to check contribution eligibility:',
      error
    )
  }

  updateContributionEligibility()
}

function updateContributionEligibility() {
  const description =
    wildlifeDialog.querySelector<HTMLElement>(
      '.wildlife-description'
    )

  if (!description) return

  description.replaceChildren()

  const heading = document.createElement('strong')
  const detail = document.createElement('span')

  if (contributionEligibility === 'contributed') {
    heading.textContent =
      "You've already left a little life behind."

    detail.textContent =
      'Thank you for being part of this world.'

    if (contributedAnimal) {
      detail.textContent +=
        ' Your contribution: ' +
        wildlifeTitle(contributedAnimal) + '.'
    }

  } else if (contributionEligibility === 'checking') {
    heading.textContent =
      'Connecting to our shared world...'

    detail.textContent =
      'Checking your contribution eligibility.'

  } else if (contributionEligibility === 'unavailable') {
    heading.textContent =
      'The shared world is temporarily unavailable.'

    detail.textContent =
      'You can still explore wildlife and preview behaviours.'

  } else {
    heading.textContent =
      'Leave a little life behind.'

    detail.textContent =
      'Choose one creature to become part of this shared world.'
  }

  description.append(
    heading,
    document.createElement('br'),
    detail
  )

  wildlifeCatalogue
    .querySelectorAll<HTMLButtonElement>(
      '.wildlife-contribute'
    )
    .forEach(button => {

      // Submission remains disabled until Step 10.4.
      button.disabled = contributionEligibility !== 'eligible'

      button.textContent =
        contributionEligibility === 'contributed'
          ? 'Already contributed'
          : contributionEligibility === 'checking'
          ? 'Checking...'
          : contributionEligibility === 'unavailable'
          ? 'Temporarily unavailable'
          : 'Welcome this creature'
    })
}

function renderWildlifeCollection() {
  refreshWildlifePopulation()

  const query = wildlifeSearch.value
    .trim()
    .toLowerCase()

  const selectedHabitat = wildlifeHabitat.value

  wildlifeCatalogue.replaceChildren()
  wildlifeResidents.replaceChildren()

  const filtered = catalogue.filter(([name, habitat]) =>
    name.toLowerCase().includes(query) &&
    (
      selectedHabitat === 'all' ||
      selectedHabitat === habitat
    )
  )

  for (const [name, habitat] of filtered) {
    const card = document.createElement('article')
    card.className = 'wildlife-card'

    const tag = document.createElement('span')
    tag.className = 'wildlife-habitat'
    tag.textContent = habitatLabels[habitat] ?? habitat

    const heading = document.createElement('h3')
    heading.textContent = wildlifeTitle(name)

    const behaviour = document.createElement('p')
    behaviour.className = 'wildlife-behaviour'

    const config = animalBehaviours[name]

    behaviour.textContent = config
      ? 'Signature action: ' + config.action.replace(/-/g, ' ')
      : 'Ordinary roaming'

    const count = residents.filter(
      resident => resident.name === name
    ).length

    const population = document.createElement('p')
    population.className = 'wildlife-count'
    population.textContent = count + ' on the shared planet'

    const add = document.createElement('button')
    add.type = 'button'
    add.textContent = 'Welcome this creature'
    add.classList.add('wildlife-contribute')
    add.disabled = true

    add.setAttribute(
      'aria-label',
      'Add ' + name
    )

    add.addEventListener('click', () => {
      addWildlife(name)
    })

    const preview = createAnimalPreview(
      name,
      habitat === 'water' || habitat === 'shore'
    )

    const previewAction = document.createElement('button')
    previewAction.type = 'button'
    previewAction.className = 'wildlife-preview-action'
    previewAction.textContent = 'Preview behaviour'

    previewAction.addEventListener('click', () => {
      previewSignatureAction(preview)
    })

    card.append(
      preview,
      tag,
      heading,
      behaviour,
      population,
      previewAction,
      add
    )

    wildlifeCatalogue.append(card)
  }

  if (filtered.length === 0) {
    wildlifeCatalogue.textContent = 'No matching creatures.'
  }

  for (const resident of residents) {
    const row = document.createElement('div')
    row.className = 'wildlife-resident-row'

    const name = document.createElement('span')
    name.textContent = wildlifeTitle(resident.name)

    row.append(name)
    wildlifeResidents.append(row)
  }

  if (residents.length === 0) {
    wildlifeResidents.textContent =
      'Our shared planet is waiting for its first resident.'
  }
  updateContributionEligibility()
}

function selectWildlifeTab(discover: boolean) {
  wildlifeDiscover.hidden = !discover
  wildlifeResidents.hidden = discover

  discoverTab.setAttribute(
    'aria-pressed', String(discover)
  )

  residentsTab.setAttribute(
    'aria-pressed', String(!discover)
  )
}

function openWildlifeCollection() {
  if (!canTravel() || wildlifeDialog.open) return

  stopMoving()

  form.hidden = true
  wildlifeMessage.textContent = ''

  renderWildlifeCollection()
  wildlifeDialog.showModal()
  void refreshContributionEligibility()
  startWildlifePreviews()
}

discoverTab.addEventListener('click', () => {
  selectWildlifeTab(true)
})

residentsTab.addEventListener('click', () => {
  selectWildlifeTab(false)
})

wildlifeSearch.addEventListener(
  'input', renderWildlifeCollection
)

wildlifeHabitat.addEventListener(
  'change', renderWildlifeCollection
)

document.querySelector('#close-wildlife')!
  .addEventListener('click', () => {
    wildlifeDialog.close()
  })

wildlifeDialog.addEventListener('close', () => {
  stopWildlifePreviews()
  openAnimal.focus()
  draw()
})

// Prevent movement keys from reaching the planet
// while the wildlife modal is open.
window.addEventListener('keydown', event => {
  if (!wildlifeDialog.open) return

  if (event.code === 'Escape') return

  event.stopImmediatePropagation()

  if (
    movementKeys.has(event.code) &&
    !(event.target instanceof HTMLInputElement) &&
    !(event.target instanceof HTMLSelectElement)
  ) {
    event.preventDefault()
  }
}, true)


// The shared database is the authoritative population source.
let sharedPopulationReady = false


// Display authoritative statistics from the shared database.

function setStatistic(id: string, value: string) {
  const element = document.getElementById(id)

  if (element && element.textContent !== value) {
    element.textContent = value
  }
}

function updatePlanetStatistics(
  statistics: PlanetStatistics
) {
  const format = new Intl.NumberFormat()

  setStatistic(
    'stat-population',
    format.format(statistics.population) +
    ' / ' +
    format.format(statistics.maximum_population)
  )

  setStatistic(
    'stat-contributions',
    format.format(statistics.total_contributions)
  )

  setStatistic(
    'stat-species',
    format.format(statistics.unique_species)
  )

  setStatistic(
    'stat-catalogue',
    format.format(catalogue.length)
  )

  setStatistic(
    'stat-arrival',
    statistics.latest_arrival
      ? wildlifeTitle(statistics.latest_arrival)
      : 'Awaiting our first arrival'
  )

  setStatistic(
    'stat-connection',
    'Shared population synchronized'
  )
}

function markPlanetStatisticsOffline() {
  setStatistic(
    'stat-connection',
    'Live updates unavailable. Reconnecting...'
  )
}

function initializeSharedPopulation() {
  status.textContent = 'Connecting to the shared planet...'

  try {
    startPlanetSync(
      snapshot => {
        const previous = JSON.stringify(residents)
        const incoming = JSON.stringify(snapshot.residents)

        residentTransitions.update(
          snapshot.residents,
          Date.now()
        )

        // Preserve the array reference used by the planet renderer.
        residents.splice(
          0,
          residents.length,
          ...snapshot.residents
        )

        sharedPopulationReady = true

        updatePlanetStatistics(snapshot.statistics)

        refreshWildlifePopulation()

        // Avoid rebuilding animated cards when nothing has changed.
        if (
          wildlifeDialog.open &&
          previous !== incoming
        ) {
          renderWildlifeCollection()
        }

        draw()
      },

      error => {
        console.error('Shared population connection:', error)
        markPlanetStatisticsOffline()

        status.textContent = sharedPopulationReady
          ? 'Shared population temporarily offline.'
          : 'Unable to connect to the shared planet.'
      }
    )
  } catch (error) {
    console.error('Shared population initialization:', error)
    markPlanetStatisticsOffline()

    status.textContent =
      'Shared population configuration unavailable.'
  }
}

initializeSharedPopulation()


// Animal contribution selection and confirmation.

const contributionConfirmation =
  document.querySelector<HTMLElement>(
    '#contribution-confirmation'
  )!

const contributionHeading =
  document.querySelector<HTMLElement>(
    '#contribution-heading'
  )!

const contributionPreview =
  document.querySelector<HTMLElement>(
    '#contribution-preview'
  )!

const contributionMessage =
  document.querySelector<HTMLElement>(
    '#contribution-message'
  )!

const confirmContributionButton =
  document.querySelector<HTMLButtonElement>(
    '#confirm-contribution'
  )!

function openContributionConfirmation(name: string) {
  const animal = catalogue.find(
    ([animalName]) => animalName === name
  )

  if (!animal) return

  const [animalName, habitat] = animal

  contributionConfirmation.dataset.animal = animalName

  const article = /^[aeiou]/i.test(animalName)
    ? 'an'
    : 'a'

  contributionHeading.textContent =
    'Welcome ' + article + ' ' + animalName + '?'

  contributionPreview.replaceChildren(
    createAnimalPreview(
      animalName,
      habitat === 'water' || habitat === 'shore'
    )
  )

  contributionMessage.textContent =
    'Preparing secure contribution...'

  void prepareContributionVerification()

  confirmContributionButton.disabled = true

  wildlifeDiscover.hidden = true
  wildlifeResidents.hidden = true
  contributionConfirmation.hidden = false

  discoverTab.hidden = true
  residentsTab.hidden = true

  contributionConfirmation.scrollIntoView({
    block: 'nearest'
  })

  document.querySelector<HTMLButtonElement>(
    '#cancel-contribution'
  )?.focus()
}

function closeContributionConfirmation() {
  if (contributionSubmitting) return

  clearContributionVerification()

  delete contributionConfirmation.dataset.animal

  contributionConfirmation.hidden = true
  contributionPreview.replaceChildren()
  contributionMessage.textContent = ''

  confirmContributionButton.disabled = true

  discoverTab.hidden = false
  residentsTab.hidden = false

  selectWildlifeTab(true)
}

document.querySelector('#cancel-contribution')!
  .addEventListener(
    'click',
    closeContributionConfirmation
  )

wildlifeDialog.addEventListener(
  'close',
  closeContributionConfirmation
)


// Protected wildlife contribution workflow.

const contributionSecurity =
  document.querySelector<HTMLElement>(
    '#contribution-security'
  )!

const contributionTurnstile =
  document.querySelector<HTMLElement>(
    '#contribution-turnstile'
  )!

const cancelContributionButton =
  document.querySelector<HTMLButtonElement>(
    '#cancel-contribution'
  )!

const closeWildlifeButton =
  document.querySelector<HTMLButtonElement>(
    '#close-wildlife'
  )!

const retryContributionButton =
  document.querySelector<HTMLButtonElement>(
    '#retry-contribution'
  )!

let captchaToken = ''
let contributionSubmitting = false
let verificationRequest = 0
let verificationReady = false

let contributionChallenge:
  Awaited<ReturnType<typeof createTurnstileChallenge>>
  | null = null

function clearContributionVerification() {
  retryContributionButton.hidden = true
  verificationRequest++

  contributionChallenge?.remove()
  contributionChallenge = null

  captchaToken = ''
  verificationReady = false

  contributionTurnstile.replaceChildren()
  contributionSecurity.hidden = true

  confirmContributionButton.disabled = true
}

function updateConfirmationButton() {
  confirmContributionButton.disabled =
    contributionSubmitting ||
    !verificationReady ||
    contributionEligibility !== 'eligible'
}

async function prepareContributionVerification() {
  clearContributionVerification()

  const request = verificationRequest

  contributionMessage.textContent =
    'Preparing secure contribution...'

  try {
    const session = await getVisitorSession()

    if (request !== verificationRequest) return

    if (session) {
      verificationReady = true

      contributionMessage.textContent =
        'Your creature is ready to join our world.'

      updateConfirmationButton()
      return
    }

    contributionSecurity.hidden = false

    contributionMessage.textContent =
      'Complete the security verification to continue.'

    const challenge = await createTurnstileChallenge(
      contributionTurnstile,

      token => {
        if (request !== verificationRequest) return

        captchaToken = token
        verificationReady = Boolean(token)

        if (token) {
          retryContributionButton.hidden = true
        }

        if (token) {
          contributionMessage.textContent =
            'Verification complete. Ready to contribute.'
        }

        updateConfirmationButton()
      },

      message => {
        if (request !== verificationRequest) return

        verificationReady = false
        contributionMessage.textContent = message
        retryContributionButton.hidden = false
        updateConfirmationButton()
      }
    )

    if (request !== verificationRequest) {
      challenge.remove()
      return
    }

    contributionChallenge = challenge

  } catch (error) {
    if (request !== verificationRequest) return

    console.error('Contribution verification:', error)

    contributionMessage.textContent =
      'Security verification is unavailable. Please try again.'

    verificationReady = false
    retryContributionButton.hidden = false
    updateConfirmationButton()
  }
}

function setContributionBusy(busy: boolean) {
  contributionSubmitting = busy

  cancelContributionButton.disabled = busy
  retryContributionButton.disabled = busy
  closeWildlifeButton.disabled = busy

  confirmContributionButton.textContent = busy
    ? 'Welcoming your creature...'
    : 'Confirm contribution'

  updateConfirmationButton()
}

async function submitWildlifeContribution() {
  if (
    contributionSubmitting ||
    !verificationReady ||
    contributionEligibility !== 'eligible'
  ) return

  const name = contributionConfirmation.dataset.animal

  const animal = catalogue.find(
    ([animalName]) => animalName === name
  )

  if (!animal) return

  setContributionBusy(true)

  let completed = false

  try {
    contributionMessage.textContent =
      'Verifying your contribution...'

    await ensureVisitorIdentity(captchaToken)

    const eligibility = await getContributionStatus()

    if (eligibility.has_contributed) {
      contributionEligibility = 'contributed'
      contributedAnimal = eligibility.animal_name ?? null
      completed = true
      return
    }

    const result = await contributeAnimal(
      animal[0],
      arrivalAngle(animal, angle)
    )

    if (!result.success) {
      if (result.reason === 'already_contributed') {
        const existing = await getContributionStatus()

        contributionEligibility = 'contributed'
        contributedAnimal = existing.animal_name ?? null
        completed = true
        return
      }

      throw new Error('The contribution could not be completed.')
    }

    contributionEligibility = 'contributed'
    contributedAnimal = animal[0]
    completed = true

    wildlifeMessage.textContent =
      'Your ' + animal[0] +
      ' has joined the planet. Every visitor can now discover it.'

    // The existing synchronization service retrieves
    // the authoritative population from PostgreSQL.

  } catch (error) {
    console.error('Wildlife contribution:', error)

    contributionMessage.textContent =
      'Unable to complete your contribution. Checking its status...'

    try {
      const existing = await getContributionStatus()

      if (existing.has_contributed) {
        contributionEligibility = 'contributed'
        contributedAnimal = existing.animal_name ?? null
        completed = true

        wildlifeMessage.textContent =
          "You've already left a little life behind. " +
          'Thank you for being part of this world.'
      } else {
        contributionMessage.textContent =
          'Your contribution was not completed. Please try again.'
      }
    } catch {
      contributionEligibility = 'unavailable'

      contributionMessage.textContent =
        'Unable to verify your contribution status. Reopen Wildlife before trying again.'
    }

  } finally {
    setContributionBusy(false)

    if (completed) {
      closeContributionConfirmation()
      updateContributionEligibility()

      if (!wildlifeMessage.textContent) {
        wildlifeMessage.textContent =
          "You've already left a little life behind. " +
          'Thank you for being part of this world.'
      }
    } else {
      clearContributionVerification()

      retryContributionButton.hidden =
        contributionEligibility !== 'eligible'
    }
  }
}

confirmContributionButton.addEventListener(
  'click',
  () => {
    void submitWildlifeContribution()
  }
)

wildlifeDialog.addEventListener('cancel', event => {
  if (contributionSubmitting) {
    event.preventDefault()
  }
})


retryContributionButton.addEventListener('click', () => {
  if (
    contributionSubmitting ||
    contributionConfirmation.hidden ||
    contributionEligibility !== 'eligible'
  ) return

  void prepareContributionVerification()
})


// Visitor-controlled animation preferences.

const motionControl = document.createElement('div')
motionControl.className = 'motion-preference-control'

const motionLabel = document.createElement('label')
motionLabel.htmlFor = 'planet-motion-preference'
motionLabel.textContent = 'Animation'

const motionSelect = document.createElement('select')
motionSelect.id = 'planet-motion-preference'

const motionOptions: [MotionPreference, string][] = [
  ['full', 'Full experience'],
  ['system', 'System default'],
  ['reduced', 'Reduced motion']
]

for (const [value, label] of motionOptions) {
  const option = document.createElement('option')
  option.value = value
  option.textContent = label
  motionSelect.append(option)
}

motionSelect.value = motionPreference

motionSelect.addEventListener('change', () => {
  const value = motionSelect.value

  if (
    value !== 'full' &&
    value !== 'system' &&
    value !== 'reduced'
  ) return

  motionPreference = value
  reduced = prefersReducedMotion()

  try {
    localStorage.setItem(motionKey, motionPreference)
  } catch {
    // Continue with the current session preference.
  }

  draw()
})

systemMotion.addEventListener('change', () => {
  reduced = prefersReducedMotion()
  draw()
})

motionControl.append(motionLabel, motionSelect)
document.body.append(motionControl)


// Spacebar jumping uses an independent animation clock.


function canContinueCharacterJump() {
  return (
    canTravel() &&
    !document.hidden &&
    !document.querySelector('dialog[open]')
  )
}

function canCharacterJump() {
  return (
    canContinueCharacterJump() &&
    !isSwimmingAngle(angle)
  )
}

function cancelCharacterJump() {
  cancelAnimationFrame(characterJumpFrame)

  characterJumpFrame = 0
  characterJumpHeight = 0
  characterTuck = 0
  characterJumping = false
  characterJumpPose = 'airborne'
  cannonballActive = false
  cannonballElapsed = 0
  cannonballDepth = 0
  diveMotion = null
  diveState = null
  diveCamera.reset()
  diveCameraOffset = 0
}

function startCharacterJump() {
  if (characterJumping || !canCharacterJump()) return

  cancelQueuedDestination()

  if (travelTarget !== null) {
    stopMoving()
  }

  characterJumping = true
  characterJumpPose = 'takeoff'
  characterTuck = 0

  const started = performance.now()
  let previousJumpFrame = started

  function tick(now: number) {
    if (!canContinueCharacterJump()) {
      cancelCharacterJump()
      draw()
      return
    }


    const dt = Math.min(
      0.05,
      Math.max(0, (now - previousJumpFrame) / 1000)
    )

    previousJumpFrame = now

    if (cannonballActive && diveMotion) {
      diveState = diveMotion.update(dt)

      cannonballElapsed = diveState.elapsed * 1000

      // Convert underwater travel from pixels to world degrees.
      const travel =
        diveState.horizontal / 255 * 180 / Math.PI

      const nextAngle =
        diveStartAngle + travel * diveDirection

      // Keep the swimmer within the ocean during recovery.
      if (isSwimmingAngle(nextAngle)) {
        angle = ((nextAngle % 360) + 360) % 360
      }

      diveCameraOffset = diveCamera.update(
        dt,
        diveState.depth,
        reduced
      )

      if (diveState.finished) {
        cannonballActive = false
        characterJumping = false
        characterJumpHeight = 0

        function finishCamera(now: number) {
          const seconds = Math.min(
            0.05,
            Math.max(0, (now - previousJumpFrame) / 1000)
          )

          previousJumpFrame = now

          diveCameraOffset = diveCamera.update(
            seconds,
            0,
            reduced
          )

          draw()

          if (diveCameraOffset > 0) {
            characterJumpFrame =
              requestAnimationFrame(finishCamera)
          } else {
            cancelCharacterJump()
            draw()
          }
        }

        characterJumpFrame =
          requestAnimationFrame(finishCamera)

        return
      }

      draw()

      characterJumpFrame = requestAnimationFrame(tick)
      return
    }

    const elapsed = Math.max(0, now - started)
    const height = airborneHeight(elapsed)

    const water = isSwimmingAngle(angle)
    const surface = -waterSurfaceOffset(angle)

    const direction =
      Number(rightKeys.some(key => held.has(key))) -
      Number(leftKeys.some(key => held.has(key)))

    // Estimate the landing location using the existing travel speed.
    const remaining = Math.max(0, 700 - elapsed) / 1000

    const predictedAngle =
      angle + direction * 65 * remaining

    const approachingWater =
      water || isSwimmingAngle(predictedAngle)

    const targetTuck = approachingWater && elapsed > 100
      ? 1
      : 0

    characterTuck +=
      (targetTuck - characterTuck) *
      (1 - Math.exp(-12 * dt))


    if (elapsed < 100) {
      characterJumpPose = 'takeoff'
    } else if (approachingWater) {
      characterJumpPose = elapsed < 260
        ? 'preparing'
        : 'cannonball'
    } else {
      characterJumpPose = 'airborne'
    }

    characterJumpHeight = height

    // Water entry occurs only during descent at surface contact.
    if (water && elapsed >= 325 && height <= surface) {
      cannonballActive = true
      cannonballElapsed = 0
      characterJumpPose = 'cannonball'
      characterJumpHeight = surface

      diveStartAngle = angle
      diveDirection = swimHeadLeft ? -1 : 1

      // Use a conservative depth near the coastline.
      const normalized = ((angle % 360) + 360) % 360

      const shoreDistance = Math.max(
        0,
        Math.min(normalized - 180, 270 - normalized)
      )

      // Conservative clearance near the shoreline.
      // The existing ocean has no explicit seabed collision mesh.
      cannonballDepth = Math.min(
        45,
        Math.max(10, shoreDistance * 3)
      )

      // Derivative of the current parabolic jump trajectory.
      const progress = elapsed / 650

      const downwardVelocity =
        Math.max(0, 4 * 24 / 0.65 * (2 * progress - 1))

      diveMotion = createCannonballMotion({
        impactVelocity: downwardVelocity,
        horizontalVelocity: direction ? 36 : 0,
        availableDepth: cannonballDepth
      })

      diveState = diveMotion.snapshot()

      cannonballImpact = {
        angle,
        born: Date.now(),
        strength: diveState.impactStrength *
          Math.min(1, cannonballDepth / 50)
      }

      stopMoving()

    } else if (!water && elapsed >= 325 && height <= surface) {
      cancelCharacterJump()
      draw()
      return
    }

    draw()

    characterJumpFrame = requestAnimationFrame(tick)
  }

  characterJumpFrame = requestAnimationFrame(tick)
}

window.addEventListener('keydown', event => {
  if (event.code !== 'Space') return

  if (
    event.defaultPrevented ||
    event.isComposing ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey
  ) return

  // Preserve normal keyboard accessibility for interface controls.
  if (
    event.target instanceof HTMLElement &&
    (
      event.target.isContentEditable ||
      event.target.closest(
        'input, textarea, select, button, a, [role="button"]'
      )
    )
  ) return

  if (document.querySelector('dialog[open]')) return

  event.preventDefault()

  if (event.repeat) return
  if (!canCharacterJump()) return

  dismissPlanetWelcome()
  startCharacterJump()
})

window.addEventListener('blur', () => {
  cancelCharacterJump()
})

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelCharacterJump()
  }
})


// The open portfolio dialog determines the interface mode.
// Existing landmark controllers remain responsible for travel.

function initializePortfolioInterface() {
  const panels = [
    aboutDialog,
    certDialog,
    projectsDialog,
    articlesDialog
  ]

  function synchronizeInterface() {
    const activePanel = panels.find(panel => panel.open)

    document.body.classList.toggle(
      'portfolio-mode',
      Boolean(activePanel)
    )

    if (activePanel) {
      document.body.dataset.activePortfolio = activePanel.id
    } else {
      delete document.body.dataset.activePortfolio
    }
  }

  // Observe native dialog state changes without modifying
  // the existing departure and arrival animations.

  const observer = new MutationObserver(
    synchronizeInterface
  )

  for (const panel of panels) {
    observer.observe(panel, {
      attributes: true,
      attributeFilter: ['open']
    })

    panel.addEventListener(
      'close',
      synchronizeInterface
    )
  }

  synchronizeInterface()
}

initializePortfolioInterface()


// Align every portfolio panel with the existing destination cards.
function initializePortfolioLayout() {
  const navigation = document.getElementById('destination-cards')

  if (!navigation) return

  function updateLayout() {
    if (!navigation) return

    const bounds = navigation.getBoundingClientRect()
    const viewportWidth = document.documentElement.clientWidth

    const availableWidth = Math.max(
      0,
      Math.min(viewportWidth, bounds.left - 16)
    )

    document.documentElement.style.setProperty(
      '--portfolio-panel-width',
      `${availableWidth}px`
    )
  }

  const observer = new ResizeObserver(updateLayout)
  observer.observe(navigation)

  window.addEventListener('resize', updateLayout)

  // Recalculate whenever a portfolio section opens or closes.
  const interfaceObserver = new MutationObserver(updateLayout)

  interfaceObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ['class']
  })

  updateLayout()
}

initializePortfolioLayout()


// Dissolve portfolio content before the departure cinematic.
const departingPortfolioPanels = new WeakMap<
  HTMLDialogElement,
  Promise<void>
>()

// Close the panel smoothly before continuing the
// existing landmark departure sequence.
function fadePortfolioPanel(
  panel: HTMLDialogElement
): Promise<void> {
  const pending = departingPortfolioPanels.get(panel)

  if (pending) return pending
  if (!panel.open) return Promise.resolve()

  const departure = (async () => {
    if (!reduced) {
      panel.classList.add('portfolio-leaving')

      await new Promise<void>(resolve => {
        window.setTimeout(resolve, 280)
      })
    }

    if (panel.open) panel.close()

    panel.classList.remove('portfolio-leaving')
  })()

  departingPortfolioPanels.set(panel, departure)

  void departure.finally(() => {
    departingPortfolioPanels.delete(panel)
  })

  return departure
}
