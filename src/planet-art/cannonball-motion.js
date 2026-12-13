import { surfaceRecovery } from './cannonball-recovery.js'

import { swimmingStroke } from './swimming-stroke.js'

// Physics-driven cannonball movement.
//
// Depth is measured downwards from the water surface.
// Velocity is positive during descent and negative
// during ascent.

export const MAX_DIVE_DEPTH = 45
export const STROKE_DURATION = 0.74
export const RECOVERY_DURATION = 0.30

const FIXED_STEP = 1 / 120

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function smooth(value) {
  const t = clamp(value, 0, 1)
  return t * t * (3 - 2 * t)
}

function approach(current, target, amount) {
  return current + (target - current) * amount
}

// Swimming propulsion follows the same reach,
// pull, kick and glide cycle as the character artwork.

export function swimmingThrust(phase) {
  return swimmingStroke(phase).propulsion
}

export function createCannonballMotion({
  impactVelocity = 180,
  horizontalVelocity = 30,
  availableDepth = MAX_DIVE_DEPTH
} = {}) {
  const maximumDepth = clamp(
    availableDepth,
    0,
    MAX_DIVE_DEPTH
  )

  const impactSpeed = clamp(
    impactVelocity,
    0,
    320
  )

  const state = {
    phase: 'penetration',

    depth: 0,
    velocity: impactSpeed,

    horizontal: 0,
    horizontalVelocity,

    maximumDepth,

    elapsed: 0,
    phaseElapsed: 0,

    tuck: 1,
    rotation: 0.3,
    swimming: 0,

    stroke: 0,
    strokeCount: 0,

    deepestPoint: 0,

    impactStrength: clamp(
      impactSpeed / 180,
      0,
      1
    ),

    finished: false
  }

  let accumulator = 0

  function enterPhase(phase) {
    state.phase = phase
    state.phaseElapsed = 0
  }

  function updatePenetration(dt) {
    // Resistance increases as the character penetrates
    // deeper into the ocean.

    const depthRatio = state.maximumDepth > 0
      ? state.depth / state.maximumDepth
      : 1

    const brakingZone = smooth(
      (depthRatio - 0.65) / 0.35
    )

    const resistance =
      0.48 +
      depthRatio * 0.35 +
      brakingZone * 4.5
    const buoyancy = 28

    state.velocity -= (
      resistance * state.velocity +
      buoyancy
    ) * dt

    state.horizontalVelocity *= Math.exp(-2.8 * dt)

    const nextDepth =
      state.depth + state.velocity * dt

    state.depth = clamp(
      nextDepth,
      0,
      state.maximumDepth
    )

    state.deepestPoint = Math.max(
      state.deepestPoint,
      state.depth
    )

    state.rotation = approach(
      state.rotation,
      0.4,
      1 - Math.exp(-3 * dt)
    )

    if (
      state.velocity <= 1 ||
      state.depth >= state.maximumDepth
    ) {
      state.velocity = 0
      enterPhase('recovery')
    }
  }

  function updateRecovery(dt) {
    // Release the knees and prepare for an upward stroke.

    const progress = smooth(
      state.phaseElapsed / RECOVERY_DURATION
    )

    state.tuck = 1 - progress
    state.swimming = progress

    state.rotation = approach(
      state.rotation,
      0.55,
      1 - Math.exp(-6 * dt)
    )

    state.horizontalVelocity *= Math.exp(-4 * dt)

    if (state.phaseElapsed >= RECOVERY_DURATION) {
      state.tuck = 0
      state.swimming = 1
      enterPhase('ascending')
    }
  }

  function updateAscent(dt) {
    // Arm pulls and leg kicks provide thrust.
    // Between strokes, momentum produces natural gliding.

    state.stroke += dt / STROKE_DURATION
    state.strokeCount = Math.floor(state.stroke)

    const thrust = swimmingThrust(state.stroke)
    const buoyancy = 18
    const waterDrag = 2.1

    const acceleration =
      -buoyancy -
      thrust -
      waterDrag * state.velocity

    state.velocity += acceleration * dt

    state.depth += state.velocity * dt

    // Maintain a gentle diagonal ascent.

    state.horizontalVelocity = approach(
      state.horizontalVelocity,
      9 + thrust * 0.045,
      1 - Math.exp(-2.5 * dt)
    )

    state.rotation = approach(
      state.rotation,
      0.47,
      1 - Math.exp(-5 * dt)
    )

    if (state.depth <= 0) {
      state.depth = 0
      enterPhase('surface')
    }
  }



  function updateSurface(dt) {
    const recovery = surfaceRecovery(
      state.phaseElapsed
    )

    state.velocity *= Math.exp(-8 * dt)

    state.stroke += dt / STROKE_DURATION

    state.rotation = recovery.rotation

    state.tuck = 0
    state.swimming = 1

    state.horizontalVelocity = approach(
      state.horizontalVelocity,
      22,
      1 - Math.exp(-4 * dt)
    )

    state.depth = 0

    if (recovery.finished) {
      state.rotation = Math.PI / 2
      state.velocity = 0
      state.finished = true
      state.phase = 'swimming'
    }
  }

  function simulate(dt) {
    if (state.finished) return

    state.elapsed += dt
    state.phaseElapsed += dt

    switch (state.phase) {
      case 'penetration':
        updatePenetration(dt)
        break

      case 'recovery':
        updateRecovery(dt)
        break

      case 'ascending':
        updateAscent(dt)
        break

      case 'surface':
        updateSurface(dt)
        break
    }

    state.horizontal +=
      state.horizontalVelocity * dt
  }

  function update(seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) {
      return { ...state }
    }

    accumulator += Math.min(seconds, 0.1)

    while (accumulator >= FIXED_STEP) {
      simulate(FIXED_STEP)
      accumulator -= FIXED_STEP
    }

    return { ...state }
  }

  return {
    update,

    snapshot() {
      return { ...state }
    }
  }
}
