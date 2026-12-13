import { catStretchSprite } from './animal-animations/city/cat-stretch.js'
import { bay as departureDither } from './engine.js'
import { getAnimalBehaviour } from './animal-behaviour.js'
import { applyAnimalAction, paintActionEffects } from './animal-actions.js'
import { extendedAnimalSprite } from './extended-animals.js'
import { Buf, N, wrap, blit } from './engine.js'
import * as original from './animals.js'
import { giraffe } from './objects.js'
export const catalogue = [["cat", "city"], ["dog", "city"], ["rabbit", "city"], ["guinea pig", "city"], ["fox", "alps"], ["panda", "alps"], ["tiger", "alps"], ["leopard", "alps"], ["camel", "desert"], ["kangaroo", "desert"], ["blue whale", "water"], ["orca", "water"], ["octopus", "water"], ["clownfish", "water"], ["sea turtle", "shore"], ["otter", "shore"], ["penguin", "shore"], ["walrus", "shore"], ["butterfly", "sky"], ["bee", "sky"], ["dragon", "sky"], ["fennec fox", "desert"], ["armadillo", "desert"], ["alpine ibex", "alps"], ["snow leopard", "alps"], ["pigeon", "sky"], ["phoenix", "sky"]]
const names = new Map(catalogue.map(row => [row[0], row]))
const aliases = new Map([['kitty','cat'],['puppy','dog'],['bunny','rabbit'],['sea otter','otter'],['killer whale','orca'],['bald eagle','eagle'],['western dragon','dragon']])
export function resolveAnimal(text) {
  const n = text.trim().toLowerCase().replace(/[-_\s]+/g,' ')
  return names.get(aliases.get(n) ?? n) ?? names.get(n.replace(/s$/, ''))
}
export function arrivalAngle(row, current) {
  if (row[0] === 'bee' || row[0] === 'butterfly') return 57
  return ({city:38,alps:145,desert:313,water:219,shore:180})[row[1]] ?? current
}
const cache = new Map()
const inSet = (n,s) => s.split('|').includes(n)
const protectedAnimalArt = new Set(["tiger", "orca", "bee", "leopard", "walrus", "blue whale"])
const newAnimalPixels = {
  "cat": [
    "...........k...k..",
    "..........kok.kok.",
    "..kk......koooook.",
    ".kook....kooyyook.",
    ".kkok....koikiiok.",
    "...kok...kooccook.",
    "...kok.kkkooccck..",
    "....kkkooyooook...",
    ".....kooyooocok...",
    ".....koooocook....",
    "......kkokkok.....",
    ".......kk..kk....."
  ],
  "dog": [
    "...........kkkk...",
    "..........kccbbk..",
    "..........kccbbbk.",
    "..kk.....kccibbbk.",
    ".kyk.....kcccyyik.",
    "..kykkkkkccccyyk..",
    "...kcyyycccckkk...",
    "...kccccccckck....",
    "....kcccyyckck....",
    ".....kckkkckck....",
    ".....kk...kkkk...."
  ],
  "rabbit": [
    "..........kk..kk..",
    ".........kcqkkcqk.",
    ".........kcqkkcqk.",
    "..........kckkck..",
    "..........kcccck..",
    ".........kcciccck.",
    "..kk....kccccqccik",
    ".kcck.kkccccccckk.",
    "..kkkcccccccyyck..",
    "....kcccccyyyck...",
    ".....kcyyykcck....",
    "......kkkk.kk....."
  ],
  "guinea pig": [
    "..................",
    ".......kk...kk....",
    "....kkkbbkkkcck...",
    "...kbbbbbbccccck..",
    "..kboooobcciccck..",
    ".kbooooobcccccqik.",
    ".kbooooobccyyyyck.",
    ".kbbboobccyyyyck..",
    "..kbbbbcccccckk...",
    "...kkkckkkkck.....",
    "......kk...kk....."
  ],
  "fox": [
    ".............k..k..",
    "............kokkok.",
    "............koooook",
    "...kkk.....koyiyook",
    "..kccokk..koocccik.",
    ".kcccoookkkoocckk..",
    "..kccooooooookk....",
    "...kkooooooook.....",
    ".....kkboooobk.....",
    ".......kbkkbk......",
    ".......kk..kk......"
  ],
  "panda": [
    ".......kk...kk....",
    "......kggk.kggk...",
    "......kggkkkggk...",
    "......kccccccck...",
    ".....kcggccggcck..",
    ".....kcgiccgicck..",
    ".....kcccckcccck..",
    "...kkkcccyyycck...",
    "..kccckkcccckk....",
    ".kcccccggggggk....",
    ".kcyyccgggggk.....",
    "..kggkggkkggk.....",
    "...kk.kk..kk......"
  ],
  "camel": [
    "...............kk...",
    "..............kyyk..",
    "..............kyyik.",
    ".............kyyyyk.",
    "......kk..kk.kyykk..",
    ".....kyykkoykkyk....",
    ".k..kyyyooyyykyk....",
    ".kkkyyyooyyyyyk.....",
    "...kyyyyyyyyyk......",
    "....kbyybybyk.......",
    "....kbkkkkyk........",
    "....kb....yk........",
    "....kb....yk........",
    "....kk....kk........"
  ],
  "kangaroo": [
    "..............k..k..",
    ".............kqkkqk.",
    "..............kykyk.",
    "..............kyyyk.",
    ".............kyiyyyk",
    "............kyyykkk.",
    "...........kycyk....",
    "..........kyccyk....",
    ".........kyccykyk...",
    ".......kkyyccyk.k...",
    ".....kkyyoycyk......",
    "..kkkyyoyyyyk.......",
    ".kbbbyyoyybyk.......",
    "..kkkkkkyybyk.......",
    "........kkkyykk.....",
    "...........kkkk....."
  ],
  "otter": [
    "....................",
    "............kk.kk...",
    "...........kbbkbbk..",
    "..........kbyyyybyk.",
    ".........kbyiyyyiyk.",
    "..kk....kbyyycccyik.",
    ".kbbkkkkbbyycccyyk..",
    "..kbbbbbbyyycyykk...",
    "...kkbbbyyyyyyk.....",
    ".....kkkbybybk......",
    "........kk.kk......."
  ],
  "penguin": [
    ".......kkkk......",
    "......kggggk.....",
    ".....kggccggk....",
    ".....kgccigggk...",
    ".....kgcccoookk..",
    "....kggccccck....",
    "...kgggcccccck...",
    "...kgggcccccck...",
    "...kgggyccccck...",
    "....kgggyccck....",
    ".....kkgggkk.....",
    ".....kookook.....",
    "......kk.kk......"
  ],
  "clownfish": [
    "...................",
    "..........kk.......",
    ".kk......kook......",
    ".kok...kkkoookk....",
    ".kook.kcococooik...",
    ".kookkcococoooook..",
    ".kookkcococoooock..",
    ".kok..kcococooik...",
    ".kk....kkkoookk....",
    ".........kkkk......"
  ],
  "sea turtle": [
    ".....................",
    ".......kkkkkk........",
    ".....kkmmmmmmkk......",
    "....kmmllmllmmmk.kk..",
    "...kmlmllmllmlmkkllk.",
    ".kkkmmmmmmmmmmmkllilk",
    "..kkkyyyyyyyyykklllk.",
    ".....kllkkkllk..kkk..",
    "....kllk..klllk......",
    "...kkk.....klllk.....",
    "............kkk......"
  ],
  "octopus": [
    "...................",
    "......kkkkkk.......",
    ".....kvvvvvvkk.....",
    "....kvrrrrrrvvk....",
    "...kvrrppprrrvvk...",
    "...kvriirriirvvk...",
    "...kvrrrrrrrrvvk...",
    "...kvrrqrrqrrvvk...",
    "...kkvrrkkrrvvkk...",
    ".kkkvvvrvvvrvvvvkk.",
    ".kvvvkkvkkvkkkvvvk.",
    "..kk..kvkkvk..kkk..",
    ".......kk.kk......."
  ],
  "butterfly": [
    "...................",
    ".kkkkk.......kkkkk.",
    ".kocook.....koocok.",
    ".kcoooook.kcoooock.",
    ".koocookk.kkoocook.",
    "..kooook.k.kooook..",
    "...kooookkkooook...",
    "....kooookooook....",
    "...koyookkkooyok...",
    "...kocok.k.kocok...",
    "....kkk.....kkk...."
  ],
  "dragon": [
    "......................",
    "...............k...k..",
    "..............kok.kok.",
    "..............koookok.",
    ".............kooyyook.",
    ".............koiyooook",
    "..kk........kooooccoik",
    ".kook......kooooccckk.",
    "..kookkkkkkooooccck...",
    "...kkoooooooooocck....",
    ".....kkkboooocckk.....",
    "........kbkkkck.......",
    "........kk..kk........"
  ]
}
const dragonWingPixels = [
  [
    "....kk....",
    "...kokk...",
    "..koookk..",
    ".kooyoook.",
    "kooyyoook.",
    "kk..koook.",
    ".....kkok.",
    ".......kk."
  ],
  [
    "..........",
    "..........",
    "..kkkkk...",
    ".koooookk.",
    "kooyyooook",
    ".kk.kooook",
    ".....kkok.",
    ".......kk."
  ],
  [
    "..........",
    "..........",
    "..........",
    "..........",
    ".....kkkk.",
    "...koyook.",
    "..koyook..",
    ".kookkk...",
    ".kkk......"
  ],
  [
    "..........",
    "...kkk....",
    "..koook...",
    ".kooyoook.",
    "kooyyooook",
    ".kk.kooook",
    ".....kkok.",
    ".......kk."
  ]
]
const animalPixelColours = {"k": "space", "g": "rockL", "c": "core", "b": "earth", "o": "fire", "y": "skin", "i": "star", "q": "tent", "m": "pD", "l": "pL", "v": "dusk", "r": "oM", "p": "oL"}
function paintAnimalPixels(buffer, rows, ox = 0, oy = 0) {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const colour = animalPixelColours[row[x]]
      if (colour) buffer.set(ox + x, oy + y, N[colour])
    }
  })
}


// Octopus with a shaded mantle and eight moving arms.
function animatedOctopus(phase) {
  const b = new Buf(28, 25)
  const wave = Math.sin(phase * Math.PI / 4)

  for (let arm = 0; arm < 8; arm++) {
    const startX = 7 + arm * 2
    let lastX = startX
    let lastY = 13

    for (let j = 1; j <= 8; j++) {
      const spread = (arm - 3.5) * j * 0.18
      const bend = Math.sin(j * 0.5 + phase + arm) * 1.5
      const x = Math.round(startX + spread + bend)
      const y = Math.round(13 + j + wave * j * 0.18)

      b.line(lastX, lastY, x, y, N.wSh)
      b.line(lastX + 1, lastY, x + 1, y, N.tent)

      if (j % 3 === 0) b.set(x, y, N.skin)

      lastX = x
      lastY = y
    }
  }

  b.ell(14, 10, 9, 8, N.wSh)
  b.ell(14, 9, 8, 7, N.tent)
  b.ell(11, 6, 5, 3, N.fire)
  b.ell(10, 5, 2, 1, N.flame)

  b.ell(10, 11, 2, 2, N.space)
  b.ell(18, 11, 2, 2, N.space)
  b.set(10, 10, N.core)
  b.set(18, 10, N.core)

  b.set(7, 14, N.skin)
  b.set(21, 14, N.skin)

  b.line(12, 14, 13, 15, N.wSh)
  b.line(13, 15, 15, 15, N.wSh)
  b.line(15, 15, 16, 14, N.wSh)

  return b
}

// Dedicated swimming poses for coastal animals.
function coastalSwimmingSprite(name, phase) {
  const b = new Buf(30, 18)
  const stroke = phase % 2

  if (name === 'otter') {
    b.poly([[1, 12], [10, 8], [12, 12], [2, 15]], N.earth)
    b.ell(15, 10, 10, 5, N.earth)
    b.ell(15, 8, 8, 3, N.skin)
    b.ell(24, 7, 5, 4, N.skin)
    b.ell(26, 9, 3, 2, N.core)
    b.ell(22, 3, 2, 2, N.earth)
    b.set(26, 6, N.space)
    b.set(28, 8, N.space)
    b.line(19, 12, 15 + stroke * 4, 16, N.earth)
    b.line(10, 12, 6 + stroke * 4, 15, N.skin)
    return b
  }

  if (name === 'penguin') {
    b.poly([[2, 10], [8, 7], [8, 13]], N.sil)
    b.ell(15, 10, 11, 5, N.space)
    b.ell(16, 12, 9, 3, N.star)
    b.ell(24, 8, 4, 4, N.sil)
    b.set(25, 7, N.star)
    b.poly([[27, 8], [30, 9], [27, 10]], N.fire)
    b.poly([
      [13, 9],
      [18, 10],
      [stroke ? 10 : 19, stroke ? 3 : 17]
    ], N.rockL)
    return b
  }

  if (name === 'sea turtle') {
    b.ell(14, 9, 10, 6, N.pD)
    b.ell(14, 7, 8, 4, N.pL)
    b.line(9, 8, 13, 4, N.skin)
    b.line(13, 4, 18, 6, N.pD)
    b.line(18, 6, 20, 10, N.pD)

    b.ell(25, 9, 4, 3, N.pL)
    b.set(26, 8, N.space)
    b.set(26, 7, N.star)

    b.poly([
      [19, 11],
      [23, 12],
      [stroke ? 27 : 17, 17],
      [16, 14]
    ], N.oL)

    b.poly([[7, 11], [10, 13], [3, 16]], N.pL)
    b.poly([[5, 8], [1, 10], [5, 11]], N.pD)
    return b
  }

  return null
}

function coastalWalkingSprite(name, phase) {
  const rows = newAnimalPixels[name]
  const width = Math.max(...rows.map(row => row.length))
  const b = new Buf(width, rows.length + 2)

  paintAnimalPixels(b, rows)

  const y = rows.length - 1
  const step = phase % 2
  const rear = Math.floor(width * 0.35)
  const front = Math.floor(width * 0.70)

  b.rect(rear + step, y, 3, 2, N.wSh)
  b.rect(front - step, y, 3, 2, N.wSh)

  return b
}

function redrawAnimal(name, phase) {
  const extended = extendedAnimalSprite(name, phase)
  if (extended) return extended

  if (name === 'octopus') return animatedOctopus(phase)

  const rows = newAnimalPixels[name]
  const width = Math.max(...rows.map(row => row.length))
  const buffer = new Buf(width, rows.length + (name === 'dragon' ? 3 : 0))
  if (name === 'dragon') paintAnimalPixels(buffer, dragonWingPixels[phase % 4], 4, 0)
  paintAnimalPixels(buffer, rows, 0, name === 'dragon' ? 3 : 0)
  return buffer
}

function art(name, zone, phase) {

  const key = name + ':' + phase
  if (cache.has(key)) return cache.get(key)
  const b = protectedAnimalArt.has(name)
    ? (name === 'giraffe' ? giraffe() : Object.hasOwn(original,name) ? original[name]() : make(name,zone,phase))
    : redrawAnimal(name, phase)
  cache.set(key,b)
  return b
}
function guineaPig(step) {
  const b = new Buf(28, 17)
  // Small paws sit under the body, not on long legs.
  b.rect(7 + step, 14, 4, 3, N.wSh)
  b.rect(18 - step, 14, 4, 3, N.wSh)
  b.ell(12, 10, 10, 6, N.earth)
  b.ell(11, 8, 8, 4, N.skin)
  b.ell(9, 7, 5, 3, N.tent)
  b.ell(20, 10, 6, 5, N.skin)
  b.ell(18, 5, 2.5, 2, N.wSh)
  b.set(18, 5, N.tent)
  // Cream blaze, cheek, and muzzle.
  b.poly([[20, 5], [23, 6], [22, 10], [19, 12], [18, 10]], N.core)
  b.ell(22, 12, 4, 2.5, N.flame)
  b.ell(23, 11, 3, 2, N.core)
  b.rect(21, 8, 2, 2, N.space)
  b.set(21, 8, N.star)
  b.set(25, 10, N.wSh)
  b.set(24, 12, N.earth)
  return b
}

// Dedicated silhouettes, drawn at their intended relative sizes.
function referenceSprite(n, f) {
  if (n === 'bee') {
    const b = new Buf(17, 12)
    b.ell(7, f ? 3 : 5, 4, 2, N.cloud)
    b.ell(9, f ? 2 : 4, 3, 2, N.star)
    b.ell(6, 8, 5, 3, N.wSh)
    b.ell(6, 8, 4, 2.5, N.flame)
    b.rect(4, 6, 1, 4, N.wSh)
    b.rect(7, 6, 1, 5, N.wSh)
    b.ell(10, 7, 2.5, 2.5, N.tent)
    b.ell(13, 7, 2, 2, N.earth)
    b.line(12, 5, 11, 3, N.skin)
    b.line(14, 5, 15, 3, N.skin)
    b.set(13, 6, N.core)
    return b
  }
  if (n === 'butterfly') {
    const b = new Buf(21, 17), y = f ? 1 : 4
    for (const x of [5, 16]) {
      b.ell(x, y + 5, 5, 5, N.wSh)
      b.ell(x, y + 5, 4, 4, N.fire)
      b.ell(x, 12, 3.5, 3.5, N.tent)
      b.set(x, y + 4, N.core)
      b.set(x, 13, N.flame)
    }
    b.rect(10, 5, 1, 10, N.earth)
    b.line(10, 6, 8, 3, N.skin)
    b.line(10, 6, 12, 3, N.skin)
    return b
  }
  if (n === 'kangaroo') {
    const b = new Buf(32, 29)
    b.poly([[1, 25], [12, 20], [17, 15], [20, 20], [12, 24]], N.earth)
    b.ell(18, 18, 6, 7, N.skin)
    b.ell(21, 15, 4, 6, N.tent)
    b.ell(23, 16, 2, 4, N.flame)
    b.ell(24, 8, 4, 4, N.skin)
    b.ell(27, 9, 3, 2, N.skin)
    b.line(22, 6, 21, 1, N.skin)
    b.line(25, 5, 26, 0, N.skin)
    b.line(23, 13, 28, 16, N.earth)
    b.ell(18, 21, 4, 4, N.earth)
    b.line(18, 22, 22 - f * 3, 27 - f * 2, N.skin)
    b.rect(21 - f * 3, 27 - f * 2, 6, 2, N.skin)
    b.set(25, 7, N.space)
    b.set(29, 9, N.wSh)
    return b
  }
  if (n === 'sea turtle') {
    const b = new Buf(31, 20)
    b.poly([[6, 11], [1, 13], [7, 14]], N.pL)
    b.ell(14, 10, 10, 6, N.pD)
    b.ell(14, 8, 8, 4, N.pL)
    b.line(8, 9, 12, 6, N.pD)
    b.line(12, 6, 17, 6, N.pD)
    b.line(17, 6, 20, 9, N.pD)
    b.line(8, 13, 21, 13, N.skin)
    b.ell(25, 10, 4, 3, N.pL)
    b.poly([[18, 12], [23, 13], [f ? 26 : 20, f ? 16 : 19], [17, 16]], N.oL)
    b.poly([[8, 12], [10, 14], [5, 17]], N.pL)
    b.set(26, 9, N.space)
    b.set(27, 8, N.star)
    return b
  }
}

// Big cats are drawn separately from the generic quadruped.
function bigCatSprite(name, step) {
  const tiger = name === 'tiger'
  const b = new Buf(39, 23)
  const ink = N.space, shade = tiger ? N.brick : N.wSh
  const coat = tiger ? N.fire : N.skin, light = tiger ? N.flame : N.tent
  const cream = tiger ? N.core : N.flame
  const poly = (pts, col) => b.poly(pts, col)
  // Tail: heavy and low on the tiger; long and curled on the leopard.
  const tail = tiger ? [[13,13],[8,14],[4,13],[2,11],[1,8]] : [[13,12],[8,13],[4,12],[2,9],[2,5],[4,3]]
  for (let i=1;i<tail.length;i++) {
    const [x,y]=tail[i-1], [u,v]=tail[i]
    for (let d=0;d<3;d++) b.line(x,y+d,u,v+d,ink)
    b.line(x,y+1,u,v+1,coat)
  }
  for (const [x,y] of tiger ? [[3,13],[7,15],[10,14]] : [[2,8],[4,13],[8,14]]) b.set(x,y,ink)
  // Far legs sit behind the belly; near paws move in opposite phases.
  const rear = step ? 13 : 10, fore = step ? 28 : 31
  poly([[13,14],[17,14],[17,18],[19-step*2,21],[15-step*2,21],[13,18]],shade)
  poly([[26,14],[30,14],[29,18],[27+step*2,21],[23+step*2,21],[25,17]],shade)
  const outline = tiger ? [[8,12],[10,9],[15,8],[21,8],[26,6],[31,6],[34,8],[35,12],[32,16],[28,17],[24,17],[21,18],[15,17],[11,17],[8,15]] : [[8,12],[10,9],[15,8],[21,9],[26,8],[30,7],[34,8],[35,11],[32,14],[28,15],[25,16],[20,16],[15,17],[10,16],[8,15]]
  poly(outline,ink)
  poly(tiger ? [[9,12],[12,10],[16,9],[22,9],[27,7],[31,8],[33,10],[32,14],[27,16],[22,17],[16,16],[11,16],[9,14]] : [[9,12],[12,10],[16,9],[21,10],[26,9],[31,8],[33,10],[31,13],[27,14],[24,15],[19,15],[15,16],[11,15],[9,14]],coat)
  poly([[10,13],[15,14],[20,14],[25,13],[28,12],[28,15],[23,16],[17,16],[12,15]],cream)
  poly([[11,13],[15,14],[15,17],[rear+2,20],[rear+3,22],[rear-1,22],[rear-2,20],[10,17]],ink)
  poly([[12,14],[14,15],[14,17],[rear+1,20],[rear+2,21],[rear,21],[rear-1,20],[11,17]],coat)
  poly([[26,12],[30,13],[29,17],[fore,20],[fore+2,22],[fore-2,22],[fore-3,20],[25,17]],ink)
  poly([[27,13],[29,14],[28,17],[fore-1,20],[fore+1,21],[fore-1,21],[fore-2,20],[26,17]],coat)
  if (tiger) {
    // Tapered stripes wrap over the shoulder and flank.
    for (const [x,y,len] of [[12,10,3],[16,9,4],[20,9,4],[24,9,4],[27,8,4]]) {
      b.line(x,y,x+1,y+len-1,ink)
      b.set(x+1,y,ink)
    }
    b.set(rear,19,ink); b.set(fore-1,19,ink)
  } else {
    // Small open rosettes, with a warmer center rather than vertical bars.
    for (const [x,y] of [[12,11],[17,10],[21,12],[25,10],[16,14]]) {
      b.set(x,y,ink); b.set(x-1,y+1,ink); b.set(x+1,y+1,ink)
      b.set(x,y+1,light); b.set(x,y+2,ink)
    }
    b.set(rear,19,ink); b.set(fore-1,19,ink)
  }
  // Low feline head, rounded ears and a pale muzzle.
  b.ell(29,7,2.4,2.5,ink); b.ell(33,7,2.1,2.1,ink)
  b.set(29,6,cream); b.set(33,6,coat)
  b.ell(32,10,tiger?5:4.5,tiger?4.5:3.7,ink)
  b.ell(32,10,tiger?4:3.7,tiger?3.5:2.9,coat)
  b.ell(35,12,3,2,cream)
  b.set(36,11,ink); b.set(37,11,ink); b.set(35,13,shade)
  b.set(33,9,cream); b.set(34,9,ink)
  if(tiger) { b.line(30,8,31,10,ink); b.set(30,11,ink); b.set(31,12,cream) }
  else { b.set(30,9,ink); b.set(31,11,ink) }
  return b
}

function make(n,z,f) {
  if (n === 'tiger' || n === 'leopard') return bigCatSprite(n, f)
  const reference = referenceSprite(n, f)
  if (reference) return reference
  if (n === 'guinea pig') return guineaPig(f)
  const b = new Buf(38,28), pale=N.core, shade=N.shadow
  const ink=[N.skin,N.tent,N.rockL,N.fire,N.earth,N.cloud,N.pL,N.dune]
  let c=ink[[...n].reduce((a,k)=>a*17+k.charCodeAt(0),0)>>>0 & 7]
  const e=(...a)=>b.ell(...a), r=(...a)=>b.rect(...a), l=(...a)=>b.line(...a), p=(a,k=c)=>b.poly(a,k)
  const eye=(x,y)=>{b.set(x,y,shade); b.set(x-1,y,pale)}
  if(inSet(n,'octopus|squid|kraken|jellyfish|crab|lobster|scorpion')) {
    if(n==='squid') p([[11,14],[19,2],[27,14]])
    else e(19,12,n==='jellyfish'?10:8,7,c)
    for(let i=0;i<8;i++){const x=11+i*2;l(x,15,x+i-4,23+(i+f)%3,c)}
    if(inSet(n,'crab|lobster|scorpion')){e(5,14,4,3,c);e(33,14,4,3,c);l(6,14,12,19,c);l(31,14,25,19,c)}
    if(n==='scorpion') {l(15,12,9,4,c);l(9,4,14,2,c)}
    eye(16,12);eye(23,12)
  } else if(inSet(n,'snake|eel|seahorse')) {
    const pts=n==='seahorse'?[[26,6],[20,10],[22,16],[17,23],[12,21],[14,17]]:[[2,21],[8,15],[15,19+f],[22,14],[29,17],[33,11]]
    for(let i=1;i<pts.length;i++)for(let d=0;d<3;d++)l(pts[i-1][0],pts[i-1][1]+d,pts[i][0],pts[i][1]+d,c)
    e(pts[n==='seahorse'?0:5][0],pts[n==='seahorse'?0:5][1],4,3,c);eye(n==='seahorse'?27:34,n==='seahorse'?5:10)
  } else if(z==='water' && n!=='sea turtle' || inSet(n,'seal|walrus')) {
    c=n==='orca'?N.sil:inSet(n,'clownfish|goldfish')?N.fire:inSet(n,'seal|walrus')?c:N.oM
    p([[11,15],[1,8+f],[4,15],[1,22-f],[12,17]])
    if(n.endsWith('ray')){p([[6,16],[18,5],[36,16],[20,23]]);l(7,17,1,25,N.oL)}
    else {e(22,15,13,6,c);e(23,18,10,2,N.cloud);p([[15,11],[20,4],[23,11]]);p([[18,17],[24,24],[27,17]])}
    if(n==='hammerhead')r(29,9,7,10,c)
    if(n==='dolphin')r(30,14,7,2,c)
    if(n==='orca')e(27,12,4,2,pale)
    if(n==='clownfish'){r(17,10,2,10,pale);r(24,10,2,10,pale)}
    if(n==='walrus'){r(31,17,1,7,pale);r(34,17,1,6,pale)}
    eye(31,14)
  } else if(z==='sky'||inSet(n,'duck|goose|penguin|flamingo')) {
    const wing=f?5:14
    if(z==='sky'){
      p([[19,15],[5,wing],[1,wing+3],[7,wing+9],[18,19]])
      p([[20,15],[33,wing],[37,wing+4],[30,wing+9],[21,19]])
      if(n==='butterfly'){e(9,wing+5,7,5,c);e(29,wing+5,7,5,c);e(9,wing+5,3,2,pale);e(29,wing+5,3,2,pale)}
      if(n==='bat')p([[17,13],[17,6],[20,11],[23,6],[23,14]])
    }
    if(n==='penguin')c=N.sil
    e(19,17,n==='penguin'?6:8,n==='penguin'?9:5,c)
    e(23,18,4,4,n==='penguin'?pale:N.skin)
    const hy=n==='flamingo'||n==='goose'?7:12
    if(hy===7)l(24,17,27,7,c)
    if(n==='flamingo'){l(19,20,18,27,c);l(22,20,24,27,c)}
    e(27,hy,4,4,c)
    if(!inSet(n,'bat|butterfly|bee'))p([[30,hy-2],[36,hy],[30,hy+2]],N.flame)
    if(n==='bee'){r(15,14,2,7,shade);r(20,14,2,7,shade)}
    eye(28,hy-1)
  } else {
    const low=inSet(n,'mouse|rat|hamster|guinea pig|ferret|lizard|chameleon|crocodile|alligator|tortoise|sea turtle|frog|hedgehog|armadillo')
    const tall=inSet(n,'horse|pony|donkey|zebra|unicorn|deer|elk|moose|camel')
    const bulk=inSet(n,'bear|polar bear|panda|elephant|rhino|hippo|cow|gorilla')
    const y=low?20:17, hy=tall?10:y-5
    if(inSet(n,'polar bear|sheep|zebra|unicorn|panda|snow leopard'))c=N.star
    l(10,y,3,y-4,c)
    if(inSet(n,'red panda|raccoon|squirrel|skunk'))e(6,y-4,5,4,c)
    for(const [i,x] of [10,14,23,27].entries())r(x,y+2,bulk?3:2,25-y+(i+f)%2,c)
    e(18,y,bulk?13:11,low?4:6,c)
    e(19,y-2,7,2,c===N.star?N.cloud:N.skin)
    if(n==='camel'){e(14,12,5,5,c);e(22,12,5,5,c)}
    if(tall)p([[22,y],[26,hy],[31,hy],[28,y]])
    if(inSet(n,'tortoise|sea turtle'))e(17,y-2,10,6,N.pD)
    if(inSet(n,'hedgehog|armadillo'))for(let x=8;x<26;x+=3)p([[x,y-2],[x+1,y-8],[x+3,y-2]])
    if(inSet(n,'rabbit|donkey')){r(25,hy-10,2,8,c);r(29,hy-9,2,8,c)}
    else if(inSet(n,'cat|lynx|bobcat|wolf|tiger|cougar')){p([[23,hy],[25,hy-8],[28,hy]]);p([[28,hy],[31,hy-8],[33,hy]])}
    else {e(25,hy-4,2,2,c);e(30,hy-4,2,2,c)}
    if(inSet(n,'deer|moose|elk|goat|mountain goat|cow')){l(26,hy-2,23,hy-8,N.skin);l(29,hy-2,32,hy-8,N.skin)}
    if(n==='unicorn')p([[29,hy-3],[33,hy-10],[32,hy-2]],N.flame)
    e(28,hy,bulk?6:5,4,c);e(32,hy+2,3,2,N.skin)
    if(n==='elephant'){e(26,hy+1,4,5,N.cloud);l(33,hy,35,hy+9,c);l(34,hy,36,hy+8,c);l(33,hy+4,37,hy+2,pale)}
    if(n==='rhino')p([[32,hy],[35,hy-5],[36,hy+2]],pale)
    if(inSet(n,'pig|hippo|wild boar'))e(33,hy+2,4,2,N.skin)
    if(inSet(n,'tiger|zebra|leopard|snow leopard|jaguar'))for(let x=10;x<26;x+=4)r(x,y-3,1,inSet(n,'tiger|zebra')?5:2,shade)
    if(inSet(n,'panda|raccoon|red panda'))e(29,hy-1,3,2,shade)
    if(n==='skunk')l(9,y-4,23,y-5,pale)
    eye(30,hy-1)
  }
  return b
}
const animalScale = 0.85
const smallerSprites = new WeakMap()

function smallerAnimal(sprite) {
  const cached = smallerSprites.get(sprite)
  if (cached) return cached

  const w = Math.max(1, Math.round(sprite.w * animalScale))
  const h = Math.max(1, Math.round(sprite.h * animalScale))
  const small = new Buf(w, h)

  // Keep the original palette and sharp pixel edges.
  for (let y = 0; y < h; y++) {
    const sy = Math.floor(y * (sprite.h - 1) / Math.max(1, h - 1) + 0.5)
    for (let x = 0; x < w; x++) {
      const sx = Math.floor(x * (sprite.w - 1) / Math.max(1, w - 1) + 0.5)
      small.d[y * w + x] = sprite.d[sy * sprite.w + sx]
    }
  }

  smallerSprites.set(sprite, small)
  return small
}

// Coordinates are in world degrees, independent of the camera.
const habitatArcs = {
  city: [5, 85], alps: [95, 175], desert: [275, 355],
  shore: [150, 265],
}

function residentRoute(zone, start, id, seconds) {
  const seed = id % 17
  if (zone === 'sky') {
    const dir = id % 2 ? 1 : -1
    return { degrees: start + dir * seconds * (8 + seed * 0.3), dir }
  }
  if (zone === 'water') {
    // One continuous coast-to-coast crossing, with no long pause at either end.
    const lo = 183, hi = 267
    const u = Math.max(0, Math.min(1, (start - lo) / (hi - lo)))
    const crossing = 8 + seed * 0.25
    const offset = id % 2 ? u : 2 - u
    const phase = ((offset + seconds / crossing) % 2 + 2) % 2
    return { degrees: lo + (hi - lo) * (phase <= 1 ? phase : 2 - phase), dir: phase < 1 ? 1 : -1 }
  }
  const [lo, hi] = habitatArcs[zone]
  const u = Math.max(0, Math.min(1, (start - lo) / (hi - lo)))
  const initial = Math.acos(1 - 2 * u) * (id % 2 ? 1 : -1)
  const period = (zone === 'shore' ? 14 : 32) + seed * 0.7
  const phase = initial + seconds * 2 * Math.PI / period
  return { degrees: lo + (hi - lo) * (1 - Math.cos(phase)) / 2,
    dir: Math.sin(phase) < 0 ? -1 : 1 }
}


function catStretchTiming(id, age, reduced) {
  const travel = Math.max(0, age - 0.8)

  if (reduced || age < 3) {
    return {
      active: false,
      elapsed: 0,
      travelTime: travel
    }
  }

  const seed =
    ((id * 2654435761) >>> 0) / 4294967296

  const interval = 19 + seed * 8
  const cycle = interval + 4
  const duration = 2.8

  // Start two seconds after the previous grooming cycle.
  const start = 2

  const initial = seed * interval
  const total = age - 3 + initial

  function pausedTime(value) {
    const completed = Math.floor(value / cycle)
    const local = value - completed * cycle

    return completed * duration +
      Math.max(
        0,
        Math.min(duration, local - start)
      )
  }

  const local = total % cycle

  // Do not enter an action halfway through during arrival.
  const initialLocal = initial % cycle
  const skipInitial =
    initialLocal > start &&
    initialLocal < start + duration

  const initialCycle = Math.floor(initial / cycle)
  const currentCycle = Math.floor(total / cycle)

  const skipped = skipInitial && currentCycle === initialCycle

  const active =
    !skipped &&
    local >= start &&
    local < start + duration

  const skippedTime = skipInitial
    ? Math.max(
        0,
        Math.min(
          total - initial,
          start + duration - initialLocal
        )
      )
    : 0

  const paused = Math.max(
    0,
    pausedTime(total) -
    pausedTime(initial) -
    skippedTime
  )

  return {
    active,
    elapsed: active ? (local - start) * 1000 : 0,
    travelTime: Math.max(0, travel - paused)
  }
}

export function paintResidents(B, residents, camera, cx, cy, radius, now, reduced) {
  for (const a of residents) {
    const row = names.get(a.name)

    const departing =
      Number.isFinite(a.departingAt) &&
      Number.isFinite(a.departureDuration) &&
      a.departureDuration > 0

    const departureProgress = departing
      ? Math.max(0, Math.min(
          1,
          (now - a.departingAt) / a.departureDuration
        ))
      : 0

    if (departing && (reduced || departureProgress >= 1)) {
      continue
    }
    if (!row) continue
    const insect = a.name === 'bee' || a.name === 'butterfly'
    const zone = insect ? 'city' : row[1]
    const seed = a.id % 17
    const age = Math.max(0, now - a.born) / 1000
    // Basic wildlife movement continues in reduced-motion mode.
    // Elaborate actions and transitions remain suppressed.
    const motionSpeed = reduced ? 0.5 : 1
    const catTiming = a.name === 'cat'
   ? catStretchTiming(a.id, age, reduced)
   : null

 const catStretching =
   catTiming?.active === true &&
   !departing &&
   !reduced

 const t = (
   catTiming
     ? catTiming.travelTime
     : Math.max(0, age - 0.8)
 ) * motionSpeed
    const route = residentRoute(zone, insect ? 57 : a.angle, a.id, t)
    // Hold the dog's location while it sits and scratches.
    const dogAction = a.name === 'dog'
      ? getAnimalBehaviour(a.name, a.id, age, false, reduced)
      : null

    if (dogAction?.active && dogAction.action === 'scratch-ear') {
      const actionDuration = 3
      const pausedTime = Math.max(
        0,
        t - dogAction.progress * actionDuration
      )

      const pausedRoute = residentRoute(
        zone, a.angle, a.id, pausedTime
      )

      route.degrees = pausedRoute.degrees
      route.dir = pausedRoute.dir
    }

    const angle = route.degrees * Math.PI / 180
    const f = wrap(angle - camera)
    if (Math.abs(f) > 1.35) continue

    const phase = Math.floor(t * 5) % 2
    const wet = zone === 'water' ||
      (zone === 'shore' && route.degrees >= 180)

    const coastal = ['otter', 'penguin', 'sea turtle'].includes(a.name)

    const animationPhase = Math.floor(t * (wet ? 7 : 4))

    const extendedNames = [
      'fennec fox', 'armadillo', 'alpine ibex',
      'snow leopard', 'pigeon', 'phoenix'
    ]

    const extendedFrame = Math.floor(t * (
          zone === 'sky' ? 8 : 5
        )) % (a.name === 'armadillo' ? 12 : 4)

    const sprite = a.name === 'octopus'
      ? animatedOctopus(animationPhase % 8)
      : coastal
        ? wet
          ? coastalSwimmingSprite(a.name, animationPhase)
          : coastalWalkingSprite(a.name, animationPhase)
        : extendedNames.includes(a.name)
          ? art(a.name, row[1], extendedFrame)
          : art(a.name, row[1],
            a.name === 'dragon'
              ? Math.floor(t * 7) % 4
              : phase)

    const behaviour = getAnimalBehaviour(
      a.name, a.id, age, wet, reduced
    )

    const display = smallerAnimal(
   catStretching
     ? catStretchSprite(catTiming.elapsed)
     : sprite
 )

    const surfaceOtter = a.name === 'otter' && wet

 const smoothShore = value => {
   const u = Math.max(0, Math.min(1, value))
   return u * u * (3 - 2 * u)
 }

 const otterWaterOffset = 7 * Math.min(
   smoothShore((angle - Math.PI) / 0.12),
   smoothShore((Math.PI * 1.5 - angle) / 0.12)
 )

 const waterline = radius - (
   surfaceOtter
     ? otterWaterOffset
     : wet ? 7 : 0
 )
    const minDepth = display.h + 3
    const depth = minDepth + Math.max(0, 72 - minDepth) * (0.5 + 0.5 * Math.sin(t * 0.9 + seed))
    const height = insect ? 16 + Math.sin(t * 2.4) * 4
      : zone === 'sky' ? 46 + seed + phase * 2
      : zone === 'water' ? -depth
 : surfaceOtter
   ? -display.h * 0.55 + Math.sin(t * 2.6) * 0.4
      : wet ? -Math.min(
        display.h + 12,
        8 + (route.degrees - 180) * 0.9
      )
      : catStretching ? 0
 : a.name === 'kangaroo'
   ? Math.abs(Math.sin(t * 4)) * 6
   : phase
    const arrivalAge =
      a.arrivingAt === null
        ? 0.8
        : Number.isFinite(a.arrivingAt)
          ? Math.max(0, now - a.arrivingAt) / 1000
          : age

    const fall = reduced || departing
      ? 0
      : 105 * (1 - Math.min(1, arrivalAge / 0.8) ** 2)
    const action = applyAnimalAction(
      display,
      behaviour,
      wet ? Math.max(0, -height) : 0
    )

    const departureEase =
      departureProgress * departureProgress

    const departureLift = departing
      ? wet
        ? -departureEase * 38
        : zone === 'sky' || insect
          ? departureEase * 65
          : 0
      : 0

    const r =
      waterline +
      height +
 fall +
 (surfaceOtter ? 0 : action.lift) +
 departureLift
    const x = cx + r * Math.sin(f) +
 (surfaceOtter ? 0 : action.horizontal)
    const y = cy - r * Math.cos(f)
    const nearCoast = zone === 'water' && age >= 0.8 && (route.degrees < 192 || route.degrees > 258)
    const target = nearCoast ? { set(px, py, colour) {
      const world = ((Math.atan2(px + 0.5 - cx, cy - py - 0.5) + camera) * 180 / Math.PI + 360) % 360
      if (world >= 180 && world < 270) B.set(px, py, colour)
    } } : B
    const departureTarget = departing
      ? {
          set(px, py, colour) {
            const threshold = departureDither(
              Math.floor(px),
              Math.floor(py)
            )

            if (threshold >= departureProgress) {
              target.set(px, py, colour)
            }
          }
        }
      : target

    blit(
 departureTarget,
 surfaceOtter ? display : action.sprite,
 x,
 y,
 f + (surfaceOtter ? 0 : action.rotation),
 {
      flip: surfaceOtter
   ? route.dir < 0
   : (route.dir < 0) !== action.flip
    })

    if (!departing && !surfaceOtter) paintActionEffects(B, behaviour,
      x,
      y,
      route.dir,
      {
        wet,
        surfaceY: cy - waterline * Math.cos(f)
      }
    )

    if (
 !departing &&
 !reduced &&
 !insect &&
 !surfaceOtter &&
 zone !== 'sky'
 ) {
      const contact = 0.8 * Math.sqrt(Math.max(0, 1 + height / 105))
      const elapsed = arrivalAge - contact
      if (elapsed >= 0 && elapsed < 0.25) {
        const sx = cx + waterline * Math.sin(f), sy = cy - waterline * Math.cos(f)
        for (let j = -2; j <= 2; j++) {
          B.set(sx + j * elapsed * 25, sy - 2 - Math.abs(j) * 2, wet ? N.oL : N.skin)
        }
      }
    }
  }
}


// Expose the existing animal artwork for the wildlife catalogue.
// Preview rendering does not create or modify planet residents.
export function animalPreviewSprite(
  name,
  seconds = 0,
  reduced = false,
  swimming = false
) {
  const row = names.get(name)

  if (!row) return null

  const zone = row[1]

  const t = reduced
    ? 0
    : Math.max(0, seconds)

  const coastal = [
    'otter',
    'penguin',
    'sea turtle'
  ].includes(name)

  const wet =
    zone === 'water' ||
    (zone === 'shore' && swimming)

  const phase = Math.floor(t * 5) % 2

  const animationPhase = Math.floor(
    t * (wet ? 7 : 4)
  )

  const extendedNames = [
    'fennec fox',
    'armadillo',
    'alpine ibex',
    'snow leopard',
    'pigeon',
    'phoenix'
  ]

  const extendedFrame = Math.floor(
    t * (zone === 'sky' ? 8 : 5)
  ) % (name === 'armadillo' ? 12 : 4)

  if (name === 'octopus') {
    return animatedOctopus(animationPhase % 8)
  }

  if (coastal) {
    return wet
      ? coastalSwimmingSprite(name, animationPhase)
      : coastalWalkingSprite(name, animationPhase)
  }

  if (extendedNames.includes(name)) {
    return art(name, zone, extendedFrame)
  }

  return art(
    name,
    zone,
    name === 'dragon'
      ? Math.floor(t * 7) % 4
      : phase
  )
}
