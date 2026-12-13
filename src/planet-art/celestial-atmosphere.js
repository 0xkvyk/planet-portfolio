// A continuous atmosphere shared by the entire planet.

const regions = [
  {
    angle: 45,
    colour: [22, 35, 68],
    nebula: [48, 62, 108],
    aurora: 0.05,
    glow: 0.35
  },
  {
    angle: 135,
    colour: [25, 28, 65],
    nebula: [74, 50, 128],
    aurora: 1,
    glow: 0.25
  },
  {
    angle: 225,
    colour: [12, 37, 62],
    nebula: [25, 88, 112],
    aurora: 0.12,
    glow: 0.65
  },
  {
    angle: 315,
    colour: [43, 24, 57],
    nebula: [103, 49, 91],
    aurora: 0.03,
    glow: 0.45
  }
]

export function normalizeSkyAngle(angle) {
  return ((angle % 360) + 360) % 360
}

function smoothstep(value) {
  const t = Math.max(0, Math.min(1, value))
  return t * t * (3 - 2 * t)
}

function mix(a, b, amount) {
  return a + (b - a) * amount
}

function mixColour(a, b, amount) {
  return a.map((value, index) =>
    mix(value, b[index], amount)
  )
}

// Interpolate between neighbouring regional atmospheres.
// The final region blends back into the first naturally.

export function celestialAtmosphere(angle) {
  const position =
    normalizeSkyAngle(angle - 45) / 90

  const index = Math.floor(position)

  const current = regions[index]
  const next = regions[(index + 1) % regions.length]

  const blend = smoothstep(position - index)

  return {
    colour: mixColour(
      current.colour,
      next.colour,
      blend
    ),

    nebula: mixColour(
      current.nebula,
      next.nebula,
      blend
    ),

    aurora: mix(
      current.aurora,
      next.aurora,
      blend
    ),

    glow: mix(
      current.glow,
      next.glow,
      blend
    )
  }
}

// A circular coordinate keeps celestial layers continuous
// when the character crosses the world boundary.

export function celestialCoordinates(angle) {
  const radians =
    normalizeSkyAngle(angle) * Math.PI / 180

  return {
    x: Math.cos(radians),
    y: Math.sin(radians)
  }
}
