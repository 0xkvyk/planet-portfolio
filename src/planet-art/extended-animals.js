import { Buf, N } from './engine.js'

// Fennec fox
// Oversized ears, sandy fur, cream chest and a bushy tail.
function fennecFox(frame) {
  const b = new Buf(30, 23)
  const step = frame % 4
  const tail = Math.round(Math.sin(step * Math.PI / 2))

  // Tail outline and fur
  b.poly([
    [11,15], [5,11], [1,12 + tail],
    [2,17 + tail], [7,19], [12,17]
  ], N.wSh)

  b.poly([
    [10,15], [5,12], [2,13 + tail],
    [4,17 + tail], [8,18]
  ], N.skin)

  b.ell(3, 14 + tail, 2, 2, N.core)

  // Far legs
  b.rect(11 + step % 2, 17, 3, 5, N.earth)
  b.rect(20 - step % 2, 17, 3, 5, N.earth)

  // Body and soft belly
  b.ell(16, 14, 9, 6, N.wSh)
  b.ell(16, 13, 8, 5, N.flame)
  b.ell(13, 11, 5, 2, N.core)
  b.ell(17, 17, 6, 2, N.core)

  // Near legs
  b.rect(12 - step % 2, 17, 3, 5, N.skin)
  b.rect(21 + step % 2, 17, 3, 5, N.skin)
  b.rect(12 - step % 2, 21, 3, 1, N.wSh)
  b.rect(21 + step % 2, 21, 3, 1, N.wSh)

  // Large ears
  b.poly([[18,10],[16,0],[22,3],[24,10]], N.wSh)
  b.poly([[19,8],[18,2],[22,6]], N.skin)
  b.poly([[19,7],[19,4],[21,7]], N.tent)

  b.poly([
    [23,10], [25,1 + step % 2],
    [29,3], [28,11]
  ], N.wSh)

  b.poly([[24,8],[26,3],[28,4]], N.flame)
  b.poly([[25,8],[26,5],[27,7]], N.tent)

  // Head and cheeks
  b.ell(23, 12, 7, 5, N.wSh)
  b.ell(23, 11, 6, 4, N.flame)
  b.ell(25, 13, 5, 3, N.core)
  b.ell(26, 11, 2, 2, N.space)

  // Eyes, nose and highlights
  b.set(25, 10, N.core)
  b.set(29, 13, N.space)
  b.set(28, 15, N.earth)
  b.set(21, 8, N.core)

  return b
}

// Armadillo
// Segmented armour, pointed muzzle and small claws.
function armadillo(frame) {
  const b = new Buf(29, 19)
  const step = frame % 12

  // Curl into a protected ball during the resting cycle.
  if (step >= 8 && step <= 10) {
    b.ell(14, 10, 9, 9, N.wSh)
    b.ell(14, 9, 8, 8, N.rock)
    b.ell(12, 6, 5, 4, N.rockL)

    for (let i = 0; i < 4; i++) {
      b.line(8 + i * 4, 5, 6 + i * 4, 13, N.sil)
      b.line(6 + i * 4, 13, 9 + i * 4, 17, N.sil)
    }

    b.ell(19, 13, 3, 2, N.earth)
    b.set(20, 12, N.space)
    return b
  }

  // Tapered tail
  b.poly([[10,13],[1,14],[0,16],[11,16]], N.earth)
  b.line(2,14,9,13,N.skin)

  // Feet
  for (let i = 0; i < 4; i++) {
    const x = 9 + i * 4 + (step + i) % 2
    b.rect(x, 14, 2, 4, N.earth)
    b.set(x + 1, 18, N.core)
  }

  // Armoured body
  b.ell(14, 10, 10, 7, N.wSh)
  b.ell(14, 9, 9, 6, N.rock)
  b.ell(12, 6, 6, 3, N.rockL)

  // Individual armour bands
  for (let x = 8; x <= 20; x += 3) {
    b.line(x, 4, x - 2, 8, N.sil)
    b.line(x - 2, 8, x, 15, N.sil)
    b.line(x + 1, 6, x, 9, N.cloud)
  }

  // Head and ears
  b.ell(23, 11, 5, 4, N.earth)
  b.ell(22, 10, 4, 3, N.skin)
  b.ell(22, 6, 2, 3, N.wSh)
  b.set(22, 6, N.tent)

  // Pointed snout
  b.poly([[24,9],[28,12],[24,14]], N.skin)
  b.set(28, 12, N.space)
  b.set(24, 10, N.space)
  b.set(24, 9, N.core)

  return b
}

// Alpine ibex
// Swept-back horns, beard, mountain-adapted hooves.
function alpineIbex(frame) {
  const b = new Buf(34, 35)
  const step = frame % 4
  const stride = step % 2

  // Far legs
  b.poly([[9,20],[13,20],[12,27],[14,33],[10,33]], N.earth)
  b.poly([[22,20],[25,20],[24,28],[25,33],[21,33]], N.earth)

  // Body
  b.ell(16, 19, 11, 7, N.wSh)
  b.ell(16, 18, 10, 6, N.skin)
  b.ell(14, 16, 7, 3, N.flame)
  b.ell(18, 22, 7, 2, N.core)

  // Neck
  b.poly([
    [21,20],[21,11],[26,7],
    [30,12],[27,23]
  ], N.earth)

  b.poly([[23,18],[23,12],[27,10],[28,19]], N.skin)

  // Chest fur
  b.poly([[25,14],[29,17],[26,24],[23,22]], N.core)

  // Two curved horns
  const horns = [
    [[26,9],[23,6],[20,2],[17,1],[14,3]],
    [[30,9],[28,5],[26,1],[23,0],[20,2]]
  ]

  for (const horn of horns) {
    for (let i = 1; i < horn.length; i++) {
      const [x,y] = horn[i-1]
      const [u,v] = horn[i]
      b.line(x,y,u,v,N.wSh)
      b.line(x,y+1,u,v+1,N.rockL)
      b.line(x,y+2,u,v+2,N.skin)
      b.set(x,y+1,N.cloud)
    }
  }

  // Ears and head
  b.poly([[23,12],[18,8],[22,15]], N.skin)
  b.ell(28, 12, 5, 4, N.wSh)
  b.ell(28, 11, 4, 3, N.skin)
  b.ell(30, 14, 3, 2, N.core)
  b.set(30, 11, N.space)
  b.set(29, 10, N.core)
  b.set(32, 14, N.space)

  // Beard
  b.poly([[26,15],[30,15],[27,21]], N.earth)

  // Tail
  b.poly([[7,17],[2,13],[3,19],[8,20]], N.earth)

  // Near legs and hooves
  b.poly([
    [11,22],[15,22],[13,28],
    [11+stride*3,33],[8+stride*3,33]
  ], N.skin)

  b.poly([
    [24,22],[27,22],[26,29],
    [28-stride*3,33],[24-stride*3,33]
  ], N.skin)

  b.rect(8+stride*3,33,4,2,N.space)
  b.rect(24-stride*3,33,4,2,N.space)

  return b
}

// Snow leopard
// Pale coat, dark rosettes and a long fluffy tail.
function snowLeopard(frame) {
  const b = new Buf(44, 25)
  const step = frame % 4
  const stride = step % 2
  const sway = Math.round(Math.sin(step * Math.PI / 2))

  // Thick, curved tail
  const tail = [
    [15,16],[9,17],[4,15],
    [2,11+sway],[3,7+sway]
  ]

  for (let i = 1; i < tail.length; i++) {
    const [x,y] = tail[i-1]
    const [u,v] = tail[i]

    for (let offset=0; offset<4; offset++) {
      b.line(x,y+offset,u,v+offset,N.rockL)
    }

    b.line(x,y+1,u,v+1,N.star)
    b.line(x,y+2,u,v+2,N.cloud)
  }

  b.rect(3,10+sway,2,2,N.sil)
  b.rect(7,16,2,2,N.sil)
  b.rect(12,17,2,2,N.sil)

  // Far legs
  b.rect(15 + stride,17,4,7,N.rockL)
  b.rect(31 - stride,17,4,7,N.rockL)

  // Body outline and coat
  b.ell(24, 14, 14, 7, N.rockL)
  b.ell(24, 13, 13, 6, N.cloud)
  b.ell(22, 11, 10, 4, N.star)
  b.ell(24, 17, 10, 2, N.core)

  // Rosettes
  for (const [x,y] of [
    [14,11],[19,9],[24,12],
    [29,9],[17,15],[26,15],[32,13]
  ]) {
    b.set(x,y,N.sil)
    b.set(x-1,y+1,N.sil)
    b.set(x+1,y+1,N.sil)
    b.set(x,y+2,N.sil)
    b.set(x,y+1,N.rockL)
  }

  // Rounded ears
  b.ell(33,7,3,3,N.sil)
  b.ell(39,7,3,3,N.sil)
  b.ell(33,7,2,2,N.cloud)
  b.ell(39,7,2,2,N.cloud)

  // Head and muzzle
  b.ell(36,11,7,6,N.rockL)
  b.ell(36,10,6,5,N.star)
  b.ell(39,13,4,3,N.core)

  // Facial markings
  b.set(33,9,N.sil)
  b.set(37,8,N.sil)
  b.set(34,13,N.sil)

  // Eye
  b.rect(38,10,2,2,N.space)
  b.set(38,10,N.oL)
  b.set(41,12,N.space)
  b.set(40,14,N.rockL)

  // Near legs and broad paws
  b.rect(16 - stride,17,4,6,N.cloud)
  b.rect(32 + stride,16,4,7,N.cloud)
  b.rect(15 - stride,22,6,2,N.star)
  b.rect(31 + stride,22,6,2,N.star)

  b.set(17-stride,20,N.sil)
  b.set(33+stride,19,N.sil)

  return b
}

// Scarlet macaw
// Red body, yellow shoulder coverts, blue flight feathers.
function scarletMacaw(frame) {
  const b = new Buf(35, 32)
  const pose = frame % 4
  const wingY = [2,8,18,10][pose]

  // Long layered tail
  b.poly([
    [15,18],[4,29],[1,31],
    [12,28],[20,20]
  ], N.dusk)

  b.poly([[17,19],[8,29],[16,26],[21,20]],N.oM)
  b.line(15,21,6,30,N.fire)
  b.line(18,22,11,29,N.tent)

  // Far wing
  b.poly([
    [18,14],[6,wingY],[1,wingY+3],
    [8,wingY+8],[17,19]
  ], N.oD)

  // Body
  b.ell(19, 16, 8, 7, N.brick)
  b.ell(19, 15, 7, 6, N.tent)
  b.ell(21, 13, 4, 4, N.fire)

  // Near wing, blue outer feathers
  b.poly([
    [18,14],[12,wingY],
    [19,wingY+1],[26,wingY+5],
    [24,18]
  ],N.dusk)

  b.poly([
    [18,14],[13,wingY+2],
    [20,wingY+3],[24,wingY+6],
    [22,16]
  ],N.oM)

  // Golden shoulder feathers
  b.poly([
    [18,14],[15,wingY+4],
    [20,wingY+5],[22,13]
  ],N.flame)

  b.line(17,wingY+4,19,14,N.fire)
  b.line(21,wingY+6,23,17,N.oL)

  // Scarlet head
  b.ell(26,10,6,6,N.brick)
  b.ell(26,9,5,5,N.fire)

  // White facial patch
  b.ell(29,10,4,3,N.core)
  b.set(29,9,N.space)
  b.set(28,9,N.star)

  // Curved upper and lower beak
  b.poly([[31,9],[34,10],[34,14],[31,13]],N.flame)
  b.poly([[30,12],[34,14],[31,15]],N.space)

  // Feather highlights
  b.line(23,5,26,5,N.flame)
  b.set(24,6,N.flame)

  return b
}

// Phoenix
// Mythical fire bird with layered golden wings and flowing tail.
function phoenix(frame) {
  const b = new Buf(43, 36)
  const pose = frame % 4
  const wingY = [1,9,20,8][pose]

  // Three long trailing feathers
  for (let feather = 0; feather < 3; feather++) {
    let lastX = 20
    let lastY = 23 + feather

    for (let j = 1; j <= 12; j++) {
      const x = 20-j
      const y = Math.round(
        23 + feather * 2 + j * 0.6 +
        Math.sin(j*0.4+pose+feather)*1.5
      )

      b.line(lastX,lastY,x,y,N.brick)
      b.line(lastX,lastY+1,x,y+1,N.fire)

      if(j<9) b.set(x,y,N.flame)

      lastX=x
      lastY=y
    }
  }

  // Far wing and feathers
  b.poly([
    [22,18],[10,wingY],
    [2,wingY+4],[8,wingY+11],
    [20,23]
  ],N.brick)

  for(let i=0;i<4;i++){
    const x=5+i*3
    b.line(x,wingY+5+i,20,20,N.tent)
  }

  // Golden body
  b.ell(24,21,9,6,N.brick)
  b.ell(24,20,8,5,N.fire)
  b.ell(27,18,5,3,N.flame)
  b.ell(28,21,3,2,N.core)

  // Main wing
  b.poly([
    [23,20],[18,wingY+1],
    [21,wingY],[28,wingY+3],
    [33,wingY+7],[30,20]
  ],N.brick)

  b.poly([
    [23,19],[20,wingY+3],
    [25,wingY+3],[30,wingY+7],
    [28,18]
  ],N.fire)

  for(let i=0;i<4;i++){
    b.line(21+i*2,wingY+3+i,26+i,17,N.flame)
  }

  b.poly([
    [23,15],[23,wingY+5],
    [27,wingY+7],[28,16]
  ],N.core)

  // Head and crest
  b.ell(33,13,5,5,N.brick)
  b.ell(33,12,4,4,N.flame)
  b.ell(34,13,3,2,N.core)

  b.poly([[30,10],[26,4],[33,7],[35,10]],N.fire)
  b.poly([[33,9],[32,2],[37,7],[36,10]],N.flame)

  // Beak and eyes
  b.poly([[37,12],[42,14],[37,15]],N.flame)
  b.set(36,11,N.space)
  b.set(35,10,N.core)
  b.set(40,14,N.fire)

  // Small trailing embers
  b.set(4,28+pose,N.flame)
  b.set(7,32-pose,N.fire)
  b.set(1+pose,25,N.tent)

  return b
}

export const extendedAnimalCatalogue = [
  ['fennec fox', 'desert'],
  ['armadillo', 'desert'],
  ['alpine ibex', 'alps'],
  ['snow leopard', 'alps'],
  ['scarlet macaw', 'sky'],
  ['phoenix', 'sky'],
]

const spriteFactories = new Map([
  ['fennec fox', fennecFox],
  ['armadillo', armadillo],
  ['alpine ibex', alpineIbex],
  ['snow leopard', snowLeopard],
  ['scarlet macaw', scarletMacaw],
  ['phoenix', phoenix],
])

export function extendedAnimalSprite(name, frame) {
  const factory = spriteFactories.get(name)
  return factory ? factory(frame) : null
}
