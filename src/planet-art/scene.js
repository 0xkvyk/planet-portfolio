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
function sky(B) {
  const ramp = [N.space, N.space, N.sky, N.shadow, N.dusk, N.band]
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = Math.pow(clamp(y / (CY - R + 36), 0, 1), 1.7), pos = t * (ramp.length - 1), i = Math.min(ramp.length - 2, Math.floor(pos)), f = pos - i
    B.set(x, y, bay(x, y) < f ? ramp[i + 1] : ramp[i])
  }
  const r = rng(11)
  for (let i = 0; i < 90; i++) { const x = Math.floor(r() * W), y = Math.floor(r() * (H * 0.62)), c = r() > 0.8 ? N.star : r() > 0.5 ? N.cloud : N.rockL; if (B.get(x, y) <= N.dusk) B.set(x, y, c); if (r() > 0.93) { B.set(x + 1, y, c); B.set(x, y + 1, c) } }
}
function planet(B, p, opt) {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const dx = x + 0.5 - CX, dy = y + 0.5 - CY, d = Math.hypot(dx, dy), ang = norm(Math.atan2(dx, -dy) + p), zone = Math.floor(ang / (Math.PI / 2)) % 4
    const off = WATER * wetAt(ang), e = R - d - off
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
  const B = new Buf(W, H); sky(B); planet(B, p, opt)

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
  P(O.peak(46, 3), 100); P(O.pine(26), 111); P(O.pine(20), 116); P(drawAlpineMountain(
    O.peak(62, 8),
    opt.mountainActive ? {
      progress: opt.mountainProgress || 0,
      descending: opt.mountainDescending === true,
      atSummit: opt.mountainAtSummit === true,
      reduced: opt.reduced === true
    } : null
  ), 128); P(O.pine(30), 143);  P(O.peak(40, 5), 160); P(O.pine(22), 170)
  // city (zone 0: 0..90)
  P(O.building(22, 54, 3), 4); P(O.building(28, 40, 6), 12)
  const hs = P(drawHouseDoor(
    O.house(),
    opt.houseDoor || 0,
    opt.houseTransition ? {
      progress: opt.houseEntryProgress || 0,
      exiting: opt.houseExiting === true
    } : null
  ), 24)
  if (hs) lights.push({ x: hs.x - 12, y: hs.y - 22, r: 30, k: 0.9 })
  P(O.crates(), 36)
  const ff = P(O.fire(), 43)
  if (ff) lights.push({ x: ff.x, y: ff.y - 8, r: 78, k: 1.05 })
  P(O.tent(), 50); P(O.sign(), 58); P(O.building(26, 62, 9), 67); P(O.building(20, 36, 12), 75); P(O.building(30, 48, 15), 83)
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

  const person = characterSprite(
    swimming,
    moving,
    characterFrame
  )

  const floatBob = swimming && !moving && !opt.reduced
    ? Math.round(Math.sin(characterFrame * 0.4) * 2)
    : 0

  if (!opt.characterInside &&
      !opt.houseTransition &&
      !opt.mountainActive
      && !opt.boatBoarding
      && !opt.boatOnDeck
      && !opt.boatJumping
      && !opt.fossilActive) blit(
    B,
    person,
    CX,
    wy + (swimming ? 9 + floatBob : 0),
    0,
    {
      ax: person.w / 2,
      ay: swimming ? 8 : person.h - 1,
      flip: opt.swimHeadLeft === true
    }
  )
  if (opt.mountainActive && opt.mountainDescending) {
    paintParaglider(
      B,
      1 - (opt.mountainProgress || 0),
      CX,
      CY - R
    )
  }

  if (opt.fossilActive) {
    const progress = opt.fossilProgress || 0

    const tool = opt.fossilState === 'digging'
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

  

  return B
}
export { frame, W, H, CX, CY, R, deg, place, surf, N, O }
