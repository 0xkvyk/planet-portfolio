const clamp = n => Math.max(0, Math.min(1, n))

function smooth(n) {
  const p = clamp(n)
  return p * p * (3 - 2 * p)
}

function mix(a, b, t) {
  return a + (b - a) * t
}

function hash(x, y, seed = 0) {
  let n =
    Math.imul(x + 127, 374761393) +
    Math.imul(y + 311, 668265263) +
    Math.imul(seed, 144269)

  n = Math.imul(
    n ^ (n >>> 13),
    1274126177
  )

  return (
    ((n ^ (n >>> 16)) >>> 0) /
    4294967295
  )
}

function noise(x, y, scale, seed) {
  const px = x / scale
  const py = y / scale

  const gx = Math.floor(px)
  const gy = Math.floor(py)

  const fx = smooth(px - gx)
  const fy = smooth(py - gy)

  return mix(
    mix(
      hash(gx, gy, seed),
      hash(gx + 1, gy, seed),
      fx
    ),
    mix(
      hash(gx, gy + 1, seed),
      hash(gx + 1, gy + 1, seed),
      fx
    ),
    fy
  )
}

// Multiple spatial scales produce fine,
// interconnected structures instead of large blobs.
function fractal(x, y, scale, seed) {
  let sum = 0
  let weight = 0
  let amplitude = 1

  for (let octave = 0; octave < 5; octave++) {
    sum += noise(
      x,
      y,
      scale,
      seed + octave * 17
    ) * amplitude

    weight += amplitude
    amplitude *= 0.52
    scale *= 0.49
  }

  return sum / weight
}

function gaussian(n, width) {
  return Math.exp(
    -(n * n) / (width * width)
  )
}

function channel(n) {
  return Math.round(
    Math.max(0, Math.min(255, n))
  )
}

export function alpineSkyPixel(
  x, y, width, height
) {
  const u = x / width

  // The galaxy runs diagonally across the
  // newly revealed upper sky.
  const centre =
    -72 +
    (u - 0.5) * 110 +
    Math.sin(u * 4.5) * 9

  const distance = y - centre

  // Distort the galactic coordinates using
  // continuous multi-scale structures.
  const warpX =
    (fractal(x, y, 65, 10) - 0.5) * 48

  const warpY =
    (fractal(x, y, 46, 30) - 0.5) * 26

  const gx = x + warpX
  const gy = distance + warpY

  // Broad stellar halo surrounding a narrow,
  // much brighter galactic centre.
  const halo = gaussian(distance, 44)
  const band = gaussian(gy, 24)
  const inner = gaussian(gy, 12)

  // A brighter concentration towards the
  // middle-right of the sky.
  const bulge = gaussian(
    u - 0.64,
    0.23
  )

  const fine = fractal(gx, gy, 22, 80)
  const medium = fractal(gx, gy, 48, 100)
  const detail = fractal(gx, gy, 7, 140)

  // Interconnected dust filaments.
  // Avoid binary thresholds that create
  // completely black circular holes.
  const filament = fractal(
    gx * 0.65,
    gy * 2.1,
    23,
    190
  )

  const dust = smooth(
    (filament - 0.42) / 0.23
  )

  const extinction =
    1 - dust * band * 0.76

  const stellarGlow =
    (
      halo * 0.12 +
      band * (0.21 + fine * 0.55) +
      inner * bulge * 0.65
    ) *
    extinction

  const cloudTexture =
    0.45 + medium * 0.35 + detail * 0.3

  const intensity =
    stellarGlow * cloudTexture

  // Cool midnight background.
  let r = 5
  let g = 7
  let b = 12

  // Subtle blue outer galactic halo.
  r += halo * 9
  g += halo * 12
  b += halo * 23

  // Pale, slightly warm unresolved starlight.
  r += intensity * 112
  g += intensity * 105
  b += intensity * 124

  // Warm galactic bulge.
  r += inner * bulge * extinction * 33
  g += inner * bulge * extinction * 20
  b += inner * bulge * extinction * 8

  // Very restrained rose-coloured dust.
  const nebula =
    Math.pow(
      fractal(gx, gy, 35, 225),
      4
    ) *
    band

  r += nebula * 37
  g += nebula * 9
  b += nebula * 24

  // Fine unresolved stellar grain.
  const grain = hash(x, y, 300)

  const grainLight =
    Math.pow(grain, 5) *
    intensity * 46

  r += grainLight
  g += grainLight
  b += grainLight

  // Stellar density increases significantly
  // inside the galactic plane.
  const density =
    0.002 +
    halo * 0.008 +
    band * extinction * 0.085 +
    inner * bulge * 0.025

  const stellar = hash(x, y, 400)

  if (stellar < density) {
    const magnitude = hash(x, y, 410)

    const brightness =
      22 + Math.pow(magnitude, 2.5) * 195

    const temperature = hash(x, y, 420)

    if (temperature < 0.20) {
      // Warm stars.
      r += brightness
      g += brightness * 0.85
      b += brightness * 0.65
    } else if (temperature > 0.75) {
      // Cool blue-white stars.
      r += brightness * 0.72
      g += brightness * 0.87
      b += brightness
    } else {
      // Neutral ivory stars.
      r += brightness
      g += brightness * 0.97
      b += brightness * 0.93
    }
  }

  // Sparse bright foreground stars.
  const foreground = hash(x, y, 500)

  if (foreground > 0.9991) {
    const warmth = hash(x, y, 510)

    r = 225 + warmth * 30
    g = 230 + warmth * 15
    b = 255 - warmth * 35
  }

  // Subtle optical halos around the
  // brightest stars only.
  for (const [dx, dy] of [
    [-1, 0], [1, 0],
    [0, -1], [0, 1]
  ]) {
    if (hash(x + dx, y + dy, 500) > 0.9991) {
      r += 24
      g += 29
      b += 38
    }
  }

  return [
    channel(r),
    channel(g),
    channel(b)
  ]
}

export function createAlpineSky(
  width,
  height,
  padding
) {
  const totalHeight = height + padding

  const pixels = new Uint8Array(
    width * totalHeight * 3
  )

  for (let y = 0; y < totalHeight; y++) {
    for (let x = 0; x < width; x++) {
      const colour = alpineSkyPixel(
        x,
        y - padding,
        width,
        height
      )

      const index = (y * width + x) * 3

      pixels[index] = colour[0]
      pixels[index + 1] = colour[1]
      pixels[index + 2] = colour[2]
    }
  }

  return pixels
}
