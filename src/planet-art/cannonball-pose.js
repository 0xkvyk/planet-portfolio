import { swimmingStroke } from './swimming-stroke.js'
import { Buf, N, blit } from './engine.js'

const clamp = value => Math.max(0, Math.min(1, value))
const mix = (a, b, t) => a + (b - a) * t

function smooth(value) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

function blendPoint(a, b, amount) {
  return [
    mix(a[0], b[0], amount),
    mix(a[1], b[1], amount)
  ]
}

// Draw connected limbs using the original indexed palette.
function limb(buffer, start, end, width, colour) {
  const dx = end[0] - start[0]
  const dy = end[1] - start[1]

  const length = Math.max(
    1,
    Math.ceil(Math.hypot(dx, dy))
  )

  for (let i = 0; i <= length; i++) {
    const t = i / length
    const x = start[0] + dx * t
    const y = start[1] + dy * t

    buffer.ell(
      x,
      y,
      width / 2,
      width / 2,
      colour
    )
  }
}

// All poses share the same body proportions.
// Coordinates are relative to the character's hips.

const standing = {
  shoulder: [-1, -5],
  head: [0, -9],
  knee: [1, 3],
  foot: [1, 7],
  elbow: [2, -2],
  hand: [3, 1]
}

const crouching = {
  shoulder: [1, -4],
  head: [2, -8],
  knee: [4, 1],
  foot: [-1, 4],
  elbow: [-4, -2],
  hand: [-5, 1]
}

const launching = {
  shoulder: [0, -6],
  head: [1, -10],
  knee: [-1, 4],
  foot: [-3, 8],
  elbow: [3, -7],
  hand: [4, -10]
}

const tucked = {
  shoulder: [1, -4],
  head: [3, -7],
  knee: [5, -3],
  foot: [1, 1],
  elbow: [5, -5],
  hand: [5, 0]
}

const streamlined = {
  shoulder: [0, -6],
  head: [0, -10],
  knee: [0, 4],
  foot: [-1, 8],
  elbow: [1, -9],
  hand: [1, -13]
}

function blendPose(a, b, amount) {
  const result = {}

  for (const joint of Object.keys(a)) {
    result[joint] = blendPoint(
      a[joint],
      b[joint],
      amount
    )
  }

  return result
}

// A coordinated swimming cycle.
// Reach, pull, kick and glide share the same phase.


export function swimmingJointPose(phase) {
  const stroke = swimmingStroke(phase)

  const pull = stroke.armPull
  const bend = stroke.legBend
  const kick = stroke.legKick

  // The body maintains a streamlined profile.
  const pose = blendPose(standing, streamlined, 1)

  // Arms reach forward, catch the water and sweep back.
  pose.elbow = [
    1 + pull * 4,
    -9 + pull * 8
  ]

  pose.hand = [
    1 + pull * 5,
    -13 + pull * 15
  ]

  // Knees compress before the propulsion phase.
  // The legs then extend as the character kicks.
  pose.knee = [
    bend * 4 - kick,
    4 - bend * 3 + kick
  ]

  pose.foot = [
    -1 + bend * 2 - kick * 2,
    8 - bend * 4 + kick
  ]

  // Keep head and torso stable during propulsion.
  pose.shoulder = [-pull * 0.5, -6]
  pose.head = [pull * 0.4, -10]

  return pose
}

export function cannonballJointPose(
  {
    crouch = 0,
    launch = 0,
    tuck = 0,
    swimming = 0,
    stroke = 0,
    surfaceBlend = 0
  } = {}
) {
  let pose = blendPose(
    standing,
    crouching,
    smooth(crouch)
  )

  pose = blendPose(
    pose,
    launching,
    smooth(launch)
  )

  pose = blendPose(
    pose,
    tucked,
    smooth(tuck)
  )

  pose = blendPose(
    pose,
    blendPose(
      swimmingJointPose(stroke),
      surfaceSwimmingJointPose(stroke),
      smooth(surfaceBlend)
    ),
    smooth(swimming)
  )

  return pose
}

export function articulatedCannonballSprite(options = {}) {
  const pose = cannonballJointPose(options)

  // Extra transparent space prevents limbs from clipping.
  const sprite = new Buf(28, 32)
  const cx = 14
  const cy = 16

  const point = joint => [
    cx + joint[0],
    cy + joint[1]
  ]

  const hip = [cx, cy]
  const shoulder = point(pose.shoulder)
  const head = point(pose.head)
  const knee = point(pose.knee)
  const foot = point(pose.foot)
  const elbow = point(pose.elbow)
  const hand = point(pose.hand)

  // Rear leg.
  const rearKnee = [knee[0] - 2, knee[1] + 1]
  const rearFoot = [foot[0] - 2, foot[1] + 1]

  limb(sprite, hip, rearKnee, 3, N.sil)
  limb(sprite, rearKnee, rearFoot, 2, N.shadow)

  sprite.rect(
    rearFoot[0] - 1,
    rearFoot[1],
    3, 2, N.space
  )

  // Jacket and torso.
  limb(sprite, hip, shoulder, 5, N.pD)
  limb(sprite, hip, shoulder, 3, N.pL)

  // Backpack follows the shoulder and body.
  const bagX = shoulder[0] - 5
  const bagY = shoulder[1] + 1

  sprite.rect(bagX, bagY, 3, 6, N.wSh)
  sprite.rect(bagX, bagY, 2, 2, N.flame)
  sprite.rect(bagX + 2, bagY, 1, 5, N.earth)

  // Head and rounded hair.
  sprite.ell(head[0], head[1], 3, 3.5, N.skin)

  sprite.ell(
    head[0] - 0.5,
    head[1] - 2,
    3.2,
    2,
    N.earth
  )

  sprite.set(head[0] + 2, head[1], N.space)
  sprite.set(head[0] + 1, head[1] + 2, N.core)

  // Foreground leg. During the tuck, the knee rises
  // in front of the torso and creates a rounded silhouette.
  limb(sprite, hip, knee, 4, N.rock)
  limb(sprite, knee, foot, 3, N.sil)

  sprite.rect(
    foot[0] - 1,
    foot[1],
    4, 2, N.space
  )

  // Foreground arm wraps around the tucked legs.
  limb(sprite, shoulder, elbow, 3, N.pL)
  limb(sprite, elbow, hand, 2, N.skin)

  sprite.ell(
    hand[0],
    hand[1],
    1.2,
    1.2,
    N.skin
  )

  return sprite
}

export function paintArticulatedCannonball(
  buffer,
  x,
  y,
  options = {}
) {
  const {
    rotation = 0,
    facingLeft = false,
    ...pose
  } = options

  const sprite = articulatedCannonballSprite(pose)

  // Rotate around the hips instead of the sprite's feet.
  // Changing posture therefore does not shift its anchor.

  blit(
    buffer,
    sprite,
    x,
    y,
    rotation,
    {
      ax: 14,
      ay: 16,
      flip: facingLeft
    }
  )
}


// Compact swimming strokes used near the water surface.
// The hands remain closer to the chest while the elbows
// sweep outwards and downwards to support resurfacing.

export function surfaceSwimmingJointPose(phase) {
  const stroke = swimmingStroke(phase)

  const sweep = stroke.armPull
  const kick = stroke.legKick

  return {
    shoulder: [0, -5],
    head: [0, -9],

    elbow: [
      3 + sweep * 2,
      -3 + sweep * 3
    ],

    hand: [
      4 + sweep * 2,
      -1 + sweep * 4
    ],

    knee: [
      1 + stroke.legBend * 2,
      4 - stroke.legBend * 2
    ],

    foot: [
      -1 - kick * 2,
      7 + kick
    ]
  }
}
