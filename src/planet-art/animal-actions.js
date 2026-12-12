import { Buf, N, T } from './engine.js'

function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n))
}

function copySprite(sprite) {
  const b = new Buf(sprite.w, sprite.h)
  b.d.set(sprite.d)
  return b
}

function reshape(sprite, scaleX, scaleY) {
  const w = Math.max(1, Math.round(sprite.w * scaleX))
  const h = Math.max(1, Math.round(sprite.h * scaleY))
  const b = new Buf(w, h)

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const sx = Math.round(x * (sprite.w - 1) / Math.max(1, w - 1))
      const sy = Math.round(y * (sprite.h - 1) / Math.max(1, h - 1))

      b.d[y * w + x] = sprite.d[sy * sprite.w + sx]
    }
  }

  return b
}

function reverseBody(sprite) {
  const b = new Buf(sprite.w, sprite.h)

  for (let y = 0; y < sprite.h; y++) {
    for (let x = 0; x < sprite.w; x++) {
      b.d[y * sprite.w + x] =
        sprite.d[(sprite.h - 1 - y) * sprite.w + x]
    }
  }

  return b
}

// Extra space for props and supplementary poses.
function withPadding(sprite, padding = 8) {
  const b = new Buf(sprite.w + padding * 2, sprite.h)

  for (let y = 0; y < sprite.h; y++) {
    for (let x = 0; x < sprite.w; x++) {
      const c = sprite.d[y * sprite.w + x]

      if (c !== T) b.set(x + padding, y, c)
    }
  }

  return b
}


// Dedicated sitting and ear-scratching poses.
function scratchingDog(progress) {
  const b = new Buf(27, 25)

  const scratching = progress > 0.15 && progress < 0.85
  const stroke = Math.floor(progress * 35) % 3
  const tilt = scratching ? 1 : 0

  // Tail resting against the ground.
  b.poly([
    [8,19],[4,17],[1,19],
    [3,22],[10,23]
  ], N.wSh)

  b.ell(5,20,4,2,N.skin)
  b.set(2,19,N.core)

  // Seated hindquarters.
  b.ell(11,18,7,6,N.wSh)
  b.ell(11,17,6,5,N.skin)
  b.ell(10,16,4,3,N.flame)

  // Upright chest.
  b.ell(16,14,6,8,N.earth)
  b.ell(16,13,5,7,N.skin)
  b.ell(19,15,3,5,N.core)

  // Front legs and paws.
  b.rect(17,17,3,7,N.wSh)
  b.rect(18,17,2,6,N.skin)
  b.ell(19,23,3,1.5,N.core)

  b.rect(13,18,3,6,N.earth)
  b.ell(14,23,2,1.5,N.skin)

  // Neck and collar.
  b.ell(17,9,4,4,N.skin)
  b.rect(14,11,8,2,N.brick)
  b.set(20,12,N.flame)

  // Far ear.
  b.ell(15,5+tilt,3,5,N.earth)

  // Rounded head with warm fur highlights.
  b.ell(20,7+tilt,6,5,N.wSh)
  b.ell(20,6+tilt,5,4,N.skin)
  b.ell(21,4+tilt,3,2,N.flame)

  // Floppy near ear.
  b.ell(16,7+tilt,3,5,N.wSh)
  b.ell(16,7+tilt,2,4,N.earth)
  b.set(15,5+tilt,N.skin)

  // Cream muzzle.
  b.ell(23,9+tilt,4,3,N.core)
  b.ell(24,10+tilt,2,1.5,N.skin)

  // Eye and nose.
  b.rect(22,6+tilt,2,2,N.space)
  b.set(22,6+tilt,N.core)
  b.set(26,8+tilt,N.space)
  b.set(25,10+tilt,N.wSh)

  if (scratching) {
    // The raised hind leg bends towards the ear.
    const pawX = 14 + stroke % 2
    const pawY = 7 + stroke * 2

    b.poly([
      [9,19],[8,15],[11,12],
      [pawX,pawY],[pawX+3,pawY+1],
      [14,15],[13,19]
    ], N.wSh)

    b.poly([
      [10,18],[10,15],[12,12],
      [pawX+1,pawY+1],[14,15],
      [12,18]
    ], N.skin)

    b.ell(pawX+1,pawY+1,2,2,N.flame)

    // Tiny paw details.
    b.set(pawX,pawY,N.core)
    b.set(pawX+2,pawY+1,N.earth)
  } else {
    // Hind paw resting naturally beside the body.
    b.ell(10,22,4,2,N.earth)
    b.ell(11,22,3,1.5,N.skin)
  }

  return b
}

export function applyAnimalAction(sprite, behaviour, waterDepth = 0) {
  const result = {
    sprite,
    lift: 0,
    rotation: 0,
    horizontal: 0,
    flip: false,
  }

  if (!behaviour.active) return result

  const p = behaviour.progress
  const s = behaviour.strength
  const hop = Math.abs(Math.sin(p * Math.PI * 3))

  switch (behaviour.action) {
    case 'groom': {
      result.sprite = reshape(sprite, 0.95, 0.88 + hop * 0.06)
      break
    }

    case 'scratch-ear': {
      const pose = scratchingDog(p)

      // Match the seated pose to the original dog's proportions.
      const targetWidth = sprite.w * 0.85
      const targetHeight = sprite.h * 1.10

      const scale = Math.min(
        targetWidth / pose.w,
        targetHeight / pose.h
      )

      result.sprite = reshape(pose, scale, scale)
      result.lift = 0
      result.rotation = 0
      break
    }

    case 'binky': {
      result.lift = hop * 13
      result.rotation = Math.sin(p * Math.PI * 4) * 0.25
      break
    }

    case 'popcorn': {
      result.lift = hop * 7
      result.sprite = reshape(sprite, 1 - hop * 0.08, 1 + hop * 0.12)
      break
    }

    case 'snow-pounce': {
      result.lift = Math.sin(p * Math.PI) * 10
      result.rotation = Math.sin(p * Math.PI * 2) * 0.3
      break
    }

    case 'eat-bamboo': {
      const b = withPadding(sprite)
      const x = b.w - 10
      const y = Math.floor(b.h * 0.6)

      // Bamboo stem and individual leaves.
      b.line(x, y + 3, x + 4, y - 7, N.pL)
      b.line(x + 1, y, x - 3, y - 3, N.pD)
      b.line(x + 2, y - 3, x + 6, y - 5, N.pL)

      result.sprite = b
      result.rotation = Math.sin(p * Math.PI * 12) * 0.025
      break
    }

    case 'stretch': {
      result.sprite = reshape(sprite, 1 + s * 0.15, 1 - s * 0.28)
      break
    }

    case 'pounce': {
      result.sprite = reshape(sprite, 1 + s * 0.08, 1 - s * 0.15)
      result.lift = Math.max(0, Math.sin((p - 0.25) * Math.PI * 2)) * 8
      break
    }

    case 'mountain-hop': {
      result.lift = Math.sin(p * Math.PI) * 14
      result.rotation = Math.sin(p * Math.PI * 2) * 0.14
      break
    }

    case 'tail-blanket': {
      const b = copySprite(sprite)

      const cy = b.h - 4
      const cx = Math.floor(b.w * 0.55)

      b.ell(cx, cy, Math.max(2, b.w * 0.21), 3, N.rockL)
      b.line(cx - 4, cy - 1, cx + 4, cy - 1, N.star)

      for (let x = cx - 4; x <= cx + 4; x += 3) {
        b.set(x, cy + 1, N.sil)
      }

      result.sprite = reshape(b, 0.95, 0.88)
      break
    }

    case 'kneel': {
      result.sprite = reshape(sprite, 1, 1 - s * 0.32)
      break
    }

    case 'show-joey': {
      const b = copySprite(sprite)
      const x = Math.floor(b.w * 0.66)
      const y = Math.floor(b.h * 0.66)

      b.ell(x, y, 3, 3, N.earth)
      b.ell(x, y - 1, 2, 2, N.skin)
      b.set(x - 1, y - 4, N.skin)
      b.set(x + 1, y - 4, N.skin)
      b.set(x + 1, y - 1, N.space)

      result.sprite = b
      break
    }

    case 'dig': {
      result.rotation = s * 0.14 + Math.sin(p * Math.PI * 10) * 0.035
      result.lift = hop
      break
    }

    case 'roll': {
      const size = 17
      const b = new Buf(size, size)

      b.ell(8.5, 8.5, 8, 8, N.wSh)
      b.ell(8.5, 8, 7, 7, N.rock)
      b.ell(6, 5, 4, 3, N.rockL)

      for (let x = 4; x < 14; x += 3) {
        b.line(x, 3, x - 1, 8, N.sil)
        b.line(x - 1, 8, x, 13, N.wSh)
      }

      result.sprite = b
      result.rotation = p * Math.PI * 4
      break
    }

    case 'blow': {
      // Rise toward the ocean surface.
      result.lift = Math.max(0, waterDepth - sprite.h * 0.45) * s
      break
    }

    case 'breach': {
      result.lift = Math.max(0, waterDepth + 18) * s
      result.rotation = -Math.sin(p * Math.PI * 2) * 0.45
      break
    }

    case 'ink': {
      const pulse = Math.sin(p * Math.PI * 4)

      result.sprite = reshape(
        sprite,
        1 + pulse * 0.08,
        1 - pulse * 0.12
      )

      result.horizontal = p > 0.25
        ? Math.sin((p - 0.25) / 0.75 * Math.PI) * 8
        : 0

      result.lift = Math.sin(p * Math.PI) * 3

      break
    }

    case 'dart': {
      result.horizontal = Math.sin(p * Math.PI * 4) * 5
      result.lift = Math.sin(p * Math.PI * 6) * 3
      break
    }

    case 'rest': {
      result.lift = -s * 5
      result.rotation = 0.05 * s
      break
    }

    case 'float': {
      result.sprite = reverseBody(sprite)
      result.lift = Math.max(0, waterDepth - sprite.h * 0.65) * s

      const b = result.sprite
      const x = Math.floor(b.w * 0.55)
      const y = Math.floor(b.h * 0.3)

      // Small shell resting against the belly.
      b.ell(x, y, 2, 2, N.flame)
      b.set(x, y - 1, N.core)
      break
    }

    case 'belly-slide': {
      result.sprite = reshape(sprite, 1.13, 0.6)
      result.rotation = s * 0.12
      break
    }

    case 'splash': {
      result.lift = Math.max(0, waterDepth - 5) * s
      break
    }

    case 'flower-rest': {
      result.lift = -12 * s
      result.sprite = reshape(sprite, 1 - s * 0.25, 1)
      break
    }

    case 'pollen': {
      result.lift = -10 * s
      break
    }

    case 'fire': {
      result.rotation = -0.12 * s
      break
    }

    case 'barrel-roll': {
      result.rotation = p * Math.PI * 2
      break
    }

    case 'flare': {
      result.sprite = reshape(sprite, 1 + s * 0.08, 1 + s * 0.08)
      break
    }
  }

  result.horizontal = clamp(result.horizontal, -8, 8)

  return result
}

export function paintActionEffects(B, behaviour, x, y, dir, context) {
  if (!behaviour.active) return

  const p = behaviour.progress
  const s = behaviour.strength
  const direction = dir < 0 ? -1 : 1

  const dot = (px, py, color) => {
    B.set(Math.round(px), Math.round(py), color)
  }

  switch (behaviour.action) {
    case 'snow-pounce':
      if (p > 0.45) {
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6
          const r = (p - 0.45) * 28

          dot(
            x + Math.cos(a) * r,
            y - Math.abs(Math.sin(a)) * r,
            i % 2 ? N.star : N.cloud
          )
        }
      }
      break

    case 'dig':
      for (let i = 0; i < 8; i++) {
        const age = (p * 4 + i / 8) % 1

        dot(
          x - direction * (4 + age * 15),
          y - Math.sin(age * Math.PI) * 8,
          i % 2 ? N.skin : N.dune
        )
      }
      break

    case 'blow':
      if (p > 0.38 && p < 0.74) {
        const surface = context.surfaceY

        for (let i = 0; i < 9; i++) {
          const h = i * 2

          dot(
            x + Math.sin(i * 1.8 + p) * h * 0.23,
            surface - h,
            i % 2 ? N.star : N.oL
          )
        }
      }
      break

    case 'breach':
    case 'splash':
      if (p > 0.5) {
        for (let i = 0; i < 14; i++) {
          const a = i / 13 * Math.PI
          const r = s * 20

          dot(
            x + Math.cos(a) * r,
            context.surfaceY - Math.sin(a) * r,
            i % 2 ? N.star : N.oL
          )
        }
      }
      break

    case 'ink': {
      if (!context.wet || p < 0.15) break

      const elapsed = (p - 0.15) / 0.85
      const inkCloudRadius = 4 + elapsed * 15

      const cloudX = x - direction * (10 + elapsed * 18)
      const cloudY = Math.max(
        context.surfaceY + 12,
        y - 7
      )

      // Dense centre surrounded by expanding ink lobes.
      for (
        let dy = -Math.ceil(inkCloudRadius);
        dy <= inkCloudRadius;
        dy++
      ) {
        for (
          let dx = -Math.ceil(inkCloudRadius);
          dx <= inkCloudRadius;
          dx++
        ) {
          const distance = Math.hypot(
            dx,
            dy * 1.4
          )

          const edge =
            inkCloudRadius +
            Math.sin(dx * 1.7 + dy * 0.8) * 2

          if (distance > edge) continue

          const py = cloudY + dy

          if (py <= context.surfaceY + 2) continue

          const noise = (
            Math.sin(dx * 12.9898 + dy * 78.233) *
            43758.5453
          )

          const grain = noise - Math.floor(noise)

          if (elapsed > 0.65 &&
              grain < (elapsed - 0.65)) continue

          let colour = N.space

          if (distance > inkCloudRadius * 0.7) {
            colour = grain > 0.5 ? N.rockL : N.sil
          } else if (distance > inkCloudRadius * 0.35) {
            colour = grain > 0.7 ? N.rock : N.shadow
          }

          dot(cloudX + dx, py, colour)
        }
      }

      // Small particles disperse outside the main cloud.
      for (let i = 0; i < 18; i++) {
        const a = i * 2.39996
        const r = inkCloudRadius + 3 + i % 5

        const px = cloudX + Math.cos(a) * r
        const py = cloudY + Math.sin(a) * r * 0.7

        if (py > context.surfaceY + 2) {
          dot(px, py, i % 3 ? N.rockL : N.shadow)
        }
      }

      break
    }

    case 'flower-rest':
    case 'pollen': {
      // A small stylized flower.
      const fy = context.surfaceY
      B.line(x + 3, fy, x + 3, fy - 7, N.pL)

      dot(x + 3, fy - 8, N.flame)
      dot(x + 2, fy - 9, N.tent)
      dot(x + 4, fy - 9, N.tent)
      dot(x + 3, fy - 10, N.tent)

      for (let i = 0; i < 5; i++) {
        dot(
          x + Math.sin(i + p * 5) * 4,
          y - ((i * 3 + p * 10) % 9),
          N.flame
        )
      }
      break
    }

    case 'fire':
      for (let i = 0; i < 20; i++) {
        const length = i * s
        const spread = Math.sin(i * 3 + p * 15) * (1 + length * 0.1)

        dot(
          x + direction * (12 + length),
          y - 12 + spread,
          i < 6 ? N.core : i < 13 ? N.flame : N.fire
        )
      }
      break

    case 'flare':
      for (let i = 0; i < 24; i++) {
        const a = i * 2.4 + p
        const r = 9 + s * 9

        dot(
          x + Math.cos(a) * r,
          y - 12 + Math.sin(a) * r,
          i % 3 === 0 ? N.core : i % 3 === 1 ? N.flame : N.fire
        )
      }
      break
  }
}
