import { paintCelestialEvents } from './celestial-events.js'
import {
  paintAurora,
  moonlightReflection
} from './celestial-lighting.js'

import { paintCelestialObjects } from './celestial-objects.js'
import { paintMilkyWay } from './celestial-galaxy.js'
import { paintCelestialStars } from './celestial-stars.js'
import { celestialAtmosphere } from './celestial-atmosphere.js'

import { paintBubbleTrail } from './cannonball-bubbles.js'
import {
  paintArticulatedCannonball
} from './cannonball-pose.js'

import {
  paintWaterDisplacement,
  waterDisplacement
} from './cannonball-displacement.js'

import { jumpingCharacterSprite } from './character.js'
import { paintCannonballCharacter } from './cannonball-character.js'
import {
  paintCannonballSplash,
  paintCannonballBubbles
} from './cannonball-water.js'
import { cannonballState } from './cannonball.js'

import { paintSummitSnow, paintAlpineClouds } from './alpine-atmosphere.js'
import { iconicMountain, groundedMountain } from './iconic-mountains.js'
import { paintModernStreet } from './modern-street.js'
import { gardenObject } from './modern-garden.js'
import { modernHouse } from './modern-house.js'
import { modernBuilding } from './modern-city.js'
import { backfillAmount, paintBackfillSand, paintSettlingSediment, paintWeatheredSand } from './excavation-restoration.js'
import { paintAmberDiscovery } from './amber-examination.js'
import { paintCavernDescent } from './cavern-character.js'
import { amberChamber, CHAMBER } from './amber-chamber.js'
import { paintChamberEntrance } from './chamber-entrance.js'
import { paintExcavationPit } from './excavation-terrain.js'
import { paintExcavationCharacter, paintExcavationSand } from './excavation-character.js'
import { dinosaurFossil } from './dinosaur-fossil.js'
import { paintBoatJump } from './boat-jump.js'
import { paintBoatCabin } from './boat-cabin.js'
import { paintBoardingCharacter } from './boarding-character.js'
import { expeditionBoat } from './expedition-boat.js'
import { landedCanopySprite, CANOPY_LIFETIME } from './landed-canopy.js'
import { paintParaglider } from './paraglider.js'
import { drawAlpineMountain } from './mountain-interaction.js'
import { drawHouseDoor } from './house-interaction.js'
import { characterSprite } from './character.js'
import * as E from './engine.js'
import * as O from './objects.js'
import * as A from './animals.js'
import { paintResidents } from './wildlife.js'
const { N, T, Buf, blit, bay, clamp, sm, norm, wrap, hash, rng } = E
const W = 480, H = 270, CX = 240, CY = 400, R = 262
const WATER = 7
const deg = (d) => (d * Math.PI) / 180
const ZONES = [
  { rim: [N.cloud, N.rockL], body: [N.rock, N.sil, N.shadow], hatch: N.rockL },
  { rim: [N.star, N.cloud], body: [N.rock, N.sil, N.shadow], hatch: N.rockL },
  { rim: [N.oL, N.oL], body: [N.oM, N.oD, N.dusk], hatch: N.oL },
  { rim: [N.tent, N.dune], body: [N.brick, N.earth, N.wSh], hatch: N.dune }
]
const UP = [15, 15, 15, 15, 15, 16, 17, 18, 20, 21, 11, 12, 9, 14, 18, 16, 17, 18, 19, 20, 21, 22, 22, 21]
const wetAt = (a) => Math.min(sm((norm(a) - Math.PI) / 0.12), sm((Math.PI * 1.5 - norm(a)) / 0.12))

// One continuous celestial background shared by all biomes.
function sky(B, p = 0, opt = {}) {
  const angle = norm(p) * 180 / Math.PI
  const atmosphere = celestialAtmosphere(angle)

  const ramp = [
    N.space,
    N.space,
    N.sky,
    N.shadow,
    N.dusk,
    N.band
  ]

  const horizon = Math.max(1, CY - R + 36)

  for (let y = 0; y < B.h; y++) {
    const vertical = clamp(y / horizon, 0, 1)

    const illumination =
      Math.pow(vertical, 1.7) *
      (0.8 + atmosphere.glow * 0.2)

    const position =
      illumination * (ramp.length - 1)

    const index = Math.min(
      ramp.length - 2,
      Math.floor(position)
    )

    const fraction = position - index

    for (let x = 0; x < B.w; x++) {
      B.set(
        x,
        y,
        bay(x, y) < fraction
          ? ramp[index + 1]
          : ramp[index]
      )
    }
  }

  // Galactic structures are persistent and panoramic.
  paintMilkyWay(B, angle, {
    intensity: 0.72,
    skyHeight: B.h * 0.62
  })

  // Independent stellar layers sit above the galactic clouds.
  paintAurora(
    B,
    angle,
    opt.now ?? Date.now(),
    {
      reduced: opt.reduced === true,
      skyHeight: B.h * 0.62
    }
  )

  paintCelestialStars(
    B,
    angle,
    opt.now ?? Date.now(),
    {
      reduced: opt.reduced === true,
      skyHeight: B.h * 0.62
    }
  )

  // Persistent celestial objects sit above the star field.
  paintCelestialObjects(B, angle, {
    skyHeight: B.h * 0.62
  })

  // Celestial events share a continuous world timeline.
  paintCelestialEvents(
    B,
    angle,
    opt.now ?? Date.now(),
    {
      reduced: opt.reduced === true,
      skyHeight: B.h * 0.62
    }
  )
}

function planet(B, p, opt) {
  for (let y = 0; y < B.h; y++) for (let x = 0; x < W; x++) {
    const dx = x + 0.5 - CX, dy = y + 0.5 - CY, d = Math.hypot(dx, dy), ang = norm(Math.atan2(dx, -dy) + p), zone = Math.floor(ang / (Math.PI / 2)) % 4
    let off = WATER * wetAt(ang)

    if (
      opt.cannonballImpact &&
      !opt.reduced &&
      wetAt(ang) > 0.5
    ) {
      const impact = opt.cannonballImpact

      const elapsed =
        (opt.now || Date.now()) - impact.born

      const distance =
        wrap(ang - deg(impact.angle)) * R

      if (
        elapsed >= 0 &&
        elapsed < 3000 &&
        Math.abs(distance) < 145
      ) {
        const shoreline = sm(
          (wetAt(ang) - 0.5) * 2
        )

        off += waterDisplacement(
          distance,
          elapsed,
          impact.strength
        ) * shoreline
      }
    }

    const e = R - d - off
    if (e < -6) continue
    if (e < 0) { const f = (e + 6) / 6; if (bay(x, y) < f * 0.9) B.set(x, y, N.dusk); else if (bay(x, y) < f * 1.2 && e > -3) B.set(x, y, N.band); continue }
    const u = (ang % (Math.PI / 2)) / (Math.PI / 2), bw = 0.11
    let z2 = zone
    if (u < bw) { if (bay(x, y) < 0.5 * (1 - u / bw)) z2 = (zone + 3) % 4 } else if (u > 1 - bw) { if (bay(x, y) < 0.5 * (1 - (1 - u) / bw)) z2 = (zone + 1) % 4 }
    const Z = ZONES[z2], seed = z2 * 13, n = hash(x, y, seed), stripe = ((x * 2 + y * 3 + z2 * 7) % 7) === 0
    let c
    if (z2 === 2) {
      const wave = Math.sin(ang * 90 + (opt.t || 0) * 2) > 0.55
      if (e < 1) c = wave ? N.star : N.oL
      else if (e < 3) c = bay(x, y) < 0.5 ? N.oL : N.oM
      else if (e < 14) c = (stripe && n > 0.3) ? N.oL : N.oM
      else if (e < 26) c = bay(x, y) < (e - 14) / 12 ? N.oD : N.oM
      else if (e < 44) c = bay(x, y) < (e - 26) / 18 ? N.dusk : N.oD
      else c = e < 60 ? (bay(x, y) < (e - 44) / 16 ? N.shadow : N.dusk) : N.shadow
    } else {
      const el = e
      if (el < 1.4) c = Z.rim[0]
      else if (el < 3) c = Z.rim[1]
      else if (el < 8) c = (stripe && n > 0.25) ? Z.hatch : Z.body[0]
      else if (el < 18) c = (stripe && n > 0.55) ? Z.body[0] : Z.body[1]
      else if (el < 34) c = bay(x, y) < (el - 18) / 16 ? Z.body[2] : Z.body[1]
      else if (el < 56) c = bay(x, y) < (el - 34) / 22 ? N.shadow : Z.body[2]
      else c = N.shadow
      if (z2 === 0 && el > 3 && el < 30 && (x % 9 === 0 || y % 7 === 0) && n > 0.4) c = Z.body[2]
    }

    // Apply moonlight only to the shallow ocean surface.
    if (
      z2 === 2 &&
      wetAt(ang) > 0.5 &&
      e >= 0 &&
      e < 18
    ) {
      const observerAngle =
        norm(p) * 180 / Math.PI

      const moonRelative =
        (15 - observerAngle) * Math.PI / 180

      const reflectionCentre =
        CX + Math.sin(moonRelative) * W * 0.85

      const reflection = moonlightReflection(
        observerAngle,
        x - reflectionCentre,
        e,
        opt.now ?? Date.now(),
        opt.reduced === true
      )

      const shoreline = sm(
        (wetAt(ang) - 0.5) * 2
      )

      if (bay(x, y) < reflection * shoreline * 0.75) {
        c = reflection > 0.65
          ? N.cloud
          : N.oL
      }
    }

if (e > 48) {
      // Anchor the texture to the world so it turns with the terrain.
      const along = Math.floor(ang * R)
      const depth = Math.floor(e)
      const grain = hash(along, depth, 31)
      const seam = Math.sin(along * 0.037 + depth * 0.09)
      if (c === N.shadow && grain > 0.82 && seam > 0.05) c = N.sil
      if (c === N.shadow && grain < 0.13) c = N.sky
    }
    B.set(x, y, c)
  }
}
const surf = (deg_) => { const a = deg(deg_), off = WATER * wetAt(a); return R - off }
function place(B, buf, deg_, o) {
  o = o || {}; const a = deg(deg_), sa = wrap(a - opt0.p), r = surf(deg_) + (o.lift || 0) + (o.sink === undefined ? 1 : o.sink) * -1
  const x = CX + r * Math.sin(sa), y = CY - r * Math.cos(sa)
  if (Math.abs(sa) > 1.35) return null
  blit(B, buf, x, y, sa * (o.rot === undefined ? 1 : o.rot), { flip: o.flip, ax: o.ax, ay: o.ay })
  return { x, y, sa }
}
let opt0 = { p: 0 }
function tufts(B, p, zone, color, spacing, seed) {
  const r = rng(seed)
  for (let k = 0; k < 360; k += spacing) { const dg = k + r() * spacing, a = deg(dg); if (Math.floor(norm(a) / (Math.PI / 2)) !== zone) continue; const sa = wrap(a - p); if (Math.abs(sa) > 1.35) continue; const rr = surf(dg), h = 1 + Math.floor(r() * 3); for (let i = 0; i < h; i++) { const q = rr + 1 + i; B.set(CX + q * Math.sin(sa), CY - q * Math.cos(sa), r() > 0.35 ? color : N.dune) } }
}
function glow(B, srcs) {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let f = 0
    for (const s of srcs) { const d = Math.hypot(x + 0.5 - s.x, (y + 0.5 - s.y) * 1.15); if (d < s.r) f = Math.max(f, Math.pow(1 - d / s.r, 1.7) * s.k) }
    if (f <= 0) continue
    const c = B.get(x, y); if (c === T) continue
    const t = bay(x, y)
    let n = c
    if (f > t * 0.8) n = UP[n]
    if (f > 0.35 + t * 0.6) n = UP[n]
    if (n !== c) B.set(x, y, n)
  }
}
function frame(p, opt) {


  opt = opt || {}; opt0 = { p }
  const renderHeight = H + 120
 const B = new Buf(W, renderHeight)
 sky(B, p, opt)
 planet(B, p, opt)

 // Modern urban surface beneath the City landmarks.
 paintModernStreet(B, p, CX, CY, R)


 // Excavate before rendering the fossil and scenery.
 if (opt.fossilActive &&
     (opt.fossilExcavation || 0) > 0) {

   paintExcavationPit(
     B,
     CX,
     CY,
     R,
     opt.fossilExcavation
   )
 }

  const lights = []
  const P = (o, d, op) => place(B, o, d, op)
  // alps (zone 1: 90..180)
  P(
    groundedMountain(iconicMountain('matterhorn'), R),
    100,
    { ay: 71 }
  ); const everestPlacement = P(groundedMountain(drawAlpineMountain(
    iconicMountain('everest'),
    opt.mountainActive ? {
      progress: opt.mountainProgress || 0,
      descending: opt.mountainDescending === true,
      atSummit: opt.mountainAtSummit === true,
      reduced: opt.reduced === true
    } : null
  ), R), 128, { ay: 107 })

 // Wind-driven snow follows Everest's real summit.
 if (everestPlacement && !opt.reduced) {
   const { x, y, sa } = everestPlacement

   // Summit coordinates relative to the original anchor:
   // X = 63 - 58, Y = 13 - 107.
   const dx = 5
   const dy = -94

   const summitX = Math.round(
     x + dx * Math.cos(sa) - dy * Math.sin(sa)
   )

   const summitY = Math.round(
     y + dx * Math.sin(sa) + dy * Math.cos(sa)
   )

   paintSummitSnow(
     B,
     summitX,
     summitY,
     opt.now || 0,
     opt.mountainActive ? 1 : 0.5
   )

   if (opt.mountainActive) {
     paintAlpineClouds(
       B,
       x,
       y,
       opt.now || 0,
       opt.mountainProgress || 0
     )
   }
 }
; P(
    groundedMountain(iconicMountain('kilimanjaro'), R),
    168,
    { ay: 57 }
  ); // Modern City: deliberate spacing and clean architecture.
 // Restrained residential landscaping.
 const gardenFrame = opt.reduced
   ? 0
   : Math.floor((opt.now || 0) / 140)

 // Small landscaped transition from the Desert.
 P(gardenObject('planter'), 8)

 // Open garden between the residence and downtown.
 P(gardenObject('tree', gardenFrame), 35)
 P(gardenObject('bench'), 38)
 P(gardenObject('fountain', gardenFrame), 43)

 // Low pathway lighting.
 P(gardenObject('light'), 31)
 P(gardenObject('light'), 47)

 P(modernBuilding('residence'), 51)

 // Preserve the interactive About Me residence.
 const hs = P(drawHouseDoor(
    modernHouse(),
    opt.houseDoor || 0,
    opt.houseTransition ? {
      progress: opt.houseEntryProgress || 0,
      exiting: opt.houseExiting === true
    } : null
  ), 24)

 // Open space reserved for the landscaped urban park.

 // Contemporary downtown.
 P(modernBuilding('signature'), 63)
 P(modernBuilding('commercial'), 74)

 // Low-rise transition towards the Alps.
 P(modernBuilding('lowRise'), 84)

 // desert (zone 3: 270..360)
  P(O.cactus(26), 279); P(O.acacia(40, 4), 291);    P(
    dinosaurFossil(
            opt.fossilExcavation || 0,
            opt.reduced
              ? 0
              : Math.floor((opt.now || 0) / 180)
    ),
    326, { sink: 32 }); P(O.acacia(34, 9), 308); P(O.cactus(20), 347); P(O.tent(), 354)

  // ocean (zone 2: 180..270)
   const vessel = expeditionBoat(
    opt.reduced
      ? 0
      : Math.floor((opt.now || 0) / 220),
    opt.boatLadder || 0
  )

  // Copy the cached artwork before adding the character.
  const boardingVessel = new Buf(
    opt.boatJumping ? 148 : vessel.w,
    opt.boatJumping ? 112 : vessel.h
  )
  for (let y = 0; y < vessel.h; y++) {
    boardingVessel.d.set(
      vessel.d.subarray(
        y * vessel.w,
        (y + 1) * vessel.w
      ),
      y * boardingVessel.w
    )
  }

  if (opt.boatJumping) {
    paintBoatJump(
      boardingVessel,
      opt.boatJumpProgress || 0
    )
  } else if (opt.boatCabinState &&
      opt.boatCabinState !== 'outside') {
    paintBoatCabin(
      boardingVessel,
      opt.boatCabinState,
      opt.boatCabinProgress || 0,
      opt.reduced === true
    )
  } else if (opt.boatBoarding || opt.boatOnDeck) {
    paintBoardingCharacter(
      boardingVessel,
      opt.boatOnDeck ? 1 : (opt.boatProgress || 0)
    )
  }

  P(
    boardingVessel,
    226,
    {
      ax: 50,
      ay: 81,
      sink: 12 + (
        opt.reduced
          ? 0
          : Math.round(Math.sin((opt.now || 0) / 650))
      )
    }
  );
  tufts(B, p, 3, N.dune, 5, 21); tufts(B, p, 1, N.pD, 9, 5)
  glow(B, lights)
  paintResidents(B, opt.residents || [], p, CX, CY, R, opt.now || 0, opt.reduced === true)
  // Detached paraglider fabric stays at its landing position.
  if (opt.landedCanopy) {
    const age = Math.max(
      0,
      (opt.now || Date.now()) - opt.landedCanopy.born
    )

    if (age < CANOPY_LIFETIME) {
      P(
        landedCanopySprite(age),
        opt.landedCanopy.angle,
        { sink: 0 }
      )
    }
  }

  // the walker, always at the top of the screen
  const wet = wetAt(p), wy = CY - (R - WATER * wet)
  const swimming = wet > 0.5
  const moving = opt.characterMoving === true
  const characterFrame = opt.reduced
    ? 0
    : (opt.characterFrame || 0)

  const airborne =
    opt.characterJumping === true &&
    opt.cannonballActive !== true

  const person = airborne
    ? jumpingCharacterSprite(opt.characterJumpPose)
    : characterSprite(
    swimming,
    moving,
    characterFrame
  )

  const floatBob = swimming && !moving && !opt.reduced
    ? Math.round(Math.sin(characterFrame * 0.4) * 2)
    : 0

  if (!airborne && !opt.cannonballActive && !opt.characterInside &&
      !opt.houseTransition &&
      !opt.mountainActive
      && !opt.boatBoarding
      && !opt.boatOnDeck
      && !opt.boatJumping
      && !opt.fossilActive) blit(
    B,
    person,
    CX,
    (airborne
      ? CY - R - (opt.characterJumpHeight || 0)
      : wy + (swimming ? 9 + floatBob : 0)),
    0,
    {
      ax: person.w / 2,
      ay: swimming && !airborne ? 8 : person.h - 1,
      flip: opt.swimHeadLeft === true
    }
  )



  // Continuous airborne cannonball rendering.
  if (
    airborne &&
    !opt.characterInside &&
    !opt.houseTransition &&
    !opt.mountainActive &&
    !opt.boatBoarding &&
    !opt.boatOnDeck &&
    !opt.boatJumping &&
    !opt.fossilActive
  ) {
    const tuck = Math.max(
      0,
      Math.min(1, opt.characterTuck || 0)
    )

    const facingLeft = opt.swimHeadLeft === true

    if (tuck < 0.01) {
      // Preserve the original normal jumping artwork.
      blit(
        B,
        person,
        CX,
        CY - R - (opt.characterJumpHeight || 0),
        0,
        {
          ax: person.w / 2,
          ay: person.h - 1,
          flip: facingLeft
        }
      )
    } else {
      paintArticulatedCannonball(
        B,
        CX,
        CY - R -
          (opt.characterJumpHeight || 0) - 8,
        {
          tuck,
          launch: 0,
          rotation:
            tuck * 0.3 * (facingLeft ? -1 : 1),
          facingLeft
        }
      )
    }
  }

  // Physics and character anatomy share the same motion state.
  if (opt.cannonballActive && opt.diveState) {
    const state = opt.diveState

    const facingLeft = opt.swimHeadLeft === true

    const target = {
      set(x, y, colour) {
        // Preserve air-exposed pixels and shade submerged pixels.
        if (y >= wy) {
          const depth = y - wy
          const tint = Math.min(0.65, depth / 120)

          if (bay(Math.floor(x), Math.floor(y)) < tint) {
            colour = colour === N.skin || colour === N.core
              ? N.oL
              : colour === N.space
                ? N.oD
                : N.oM
          }
        }

        B.set(x, y, colour)
      }
    }

    // Keep the swimmer's torso submerged during recovery.
    // The rendering anchor represents the hips, not the head.
    const surfaceProximity = Math.max(
      0,
      Math.min(1, (24 - state.depth) / 24)
    )

    const immersionBlend =
      surfaceProximity *
      surfaceProximity *
      (3 - 2 * surfaceProximity)

    const uprightImmersion =
      10 * Math.max(0, Math.cos(state.rotation))

    const horizontalImmersion = 6

    const immersion =
      (horizontalImmersion + uprightImmersion) *
      immersionBlend *
      state.swimming

    paintArticulatedCannonball(
      target,
      CX,
      wy + state.depth + immersion,
      {
        tuck: state.tuck,
        swimming: state.swimming,
        stroke: state.stroke,

        // Gradually shorten arm strokes near the surface.
        surfaceBlend: state.phase === 'surface'
          ? 1
          : Math.max(
              0,
              Math.min(1, (24 - state.depth) / 18)
            ),
        rotation: state.rotation * (facingLeft ? -1 : 1),
        facingLeft
      }
    )


  }

  if (opt.diveBubbles?.length) {
    paintBubbleTrail(
      B,
      opt.diveBubbles,
      p,
      CX,
      CY,
      R,
      opt.reduced === true
    )
  }

  // The splash is anchored to its original world location.
  if (opt.cannonballImpact) {
    const impact = opt.cannonballImpact
    const worldAngle = deg(impact.angle)
    const relative = wrap(worldAngle - p)
    const surfaceRadius = R - WATER * wetAt(worldAngle)

    const x = CX + surfaceRadius * Math.sin(relative)
    const y = CY - surfaceRadius * Math.cos(relative)

    if (Math.abs(relative) < 1.35) {
      paintWaterDisplacement(
        B,
        x,
        y,
        (opt.now || Date.now()) - impact.born,
        {
          rotation: relative,
          strength: impact.strength,
          reduced: opt.reduced === true
        }
      )
    }
  }

  if (opt.mountainActive && opt.mountainDescending) {
    paintParaglider(
      B,
      1 - (opt.mountainProgress || 0),
      CX,
      CY - R
    )
  }

  if (opt.fossilActive &&
    !['descendingCavern', 'cavernFloor',
      'ascendingCavern', 'exploringCavern',
      'examiningAmber', 'recordingDiscovery', 'readingJournal',
      'returningToRope']
      .includes(opt.fossilState || '')) {
    const progress = opt.fossilProgress || 0

    const tool = (
      opt.fossilState === 'digging' ||
      opt.fossilState === 'backfilling' ||
      opt.fossilState === 'levellingSand'
    )
      ? 'shovel'
      : 'brush'

    const phase = opt.reduced
      ? 0
      : Math.floor(progress * 30)

    if (
      !opt.reduced &&
      ['digging', 'brushing'].includes(opt.fossilState)
    ) {
      paintExcavationSand(
        B, tool, progress, CX + 12, wy
      )
    }

    paintExcavationCharacter(
      B, tool, phase, CX, wy
    )
  }



  if (opt.chamberOpening > 0) {
    const restoring =
      opt.fossilState === 'backfilling' ||
      opt.fossilState === 'settling'

    const fill = opt.fossilState === 'backfilling'
      ? backfillAmount(opt.restorationProgress || 0) * 0.8
      : opt.fossilState === 'settling'
        ? 0.8 + (opt.restorationProgress || 0) * 0.2
        : 0

    const opening = (opt.chamberOpening || 0) *
      (1 - fill)

    const entranceX = CX + 25
    const entranceY = Math.round(
      CY - Math.sqrt(
        R * R - 25 * 25
      )
    )

    const cave = amberChamber(
      opt.reduced
        ? 0
        : Math.floor((opt.now || 0) / 180),
      opening
    )

    if (restoring) {
      const limit = Math.round(cave.h * fill)

      // Transparent pixels reveal the original
      // terrain beneath the chamber overlay.
      for (let y = 0; y < limit; y++) {
        for (let x = 0; x < cave.w; x++) {
          cave.d[y * cave.w + x] = E.T
        }
      }
    }

    blit(
      B,
      cave,
      entranceX,
      entranceY + 3,
      0,
      {
        ax: CHAMBER.entranceX,
        ay: CHAMBER.entranceY
      }
    )

    paintChamberEntrance(
      B,
      entranceX,
      entranceY,
      opening,
      opt.chamberRope || 0,
      opt.reduced
        ? 0
        : Math.floor((opt.now || 0) / 100)
    )

    if ([
      'descendingCavern',
      'cavernFloor',
      'ascendingCavern'
    ].includes(opt.fossilState || '')) {
      paintCavernDescent(
        B,
        entranceX,
        entranceY,
        opt.chamberDescent || 0,
        opt.fossilState === 'cavernFloor',
        opt.reduced === true,
        CHAMBER.floorY + 3
      )
    }

    if ([
      'exploringCavern',
      'examiningAmber',
      'recordingDiscovery', 'readingJournal',
      'returningToRope'
    ].includes(opt.fossilState || '')) {
      paintAmberDiscovery(
        B,
        entranceX,
        entranceY,
        opt.fossilState,
        opt.fossilProgress || 0,
        opt.reduced === true
      )
    }

}

  if (!opt.reduced) {
    const progress = opt.restorationProgress || 0

    if (opt.fossilState === 'backfilling') {
      paintBackfillSand(
        B, CX + 25, wy, progress
      )
    }

    if (opt.fossilState === 'settling') {
      paintSettlingSediment(
        B, CX + 25, wy, progress
      )
    }

    if (opt.restoredSand) {
      const age = (opt.now || Date.now()) -
        opt.restoredSand.born

      const offset = deg(
        opt.restoredSand.angle
      ) - p

      if (age >= 0 &&
          age < 5000 &&
          Math.abs(offset) < 0.25) {

        const sx = Math.round(
          CX + R * Math.sin(offset) + 25
        )

        const sy = Math.round(
          CY - R * Math.cos(offset)
        )

        paintWeatheredSand(B, sx, sy, age)
      }
    }
  }

  return B
}
export { frame, W, H, CX, CY, R, deg, place, surf, N, O }
