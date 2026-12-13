import { Buf, N } from './engine.js'

export function modernHouse() {
  const b = new Buf(50, 56)

  // Main concrete structure.
  b.rect(4, 23, 42, 33, N.sil)
  b.rect(5, 24, 39, 32, N.rockL)

  // Recessed darker side elevation.
  b.rect(40, 24, 6, 32, N.rock)

  // Lower floor dark timber cladding.
  b.rect(6, 30, 38, 26, N.earth)

  for (let x = 7; x < 44; x += 3) {
    b.line(x, 31, x, 55, N.wSh)
  }

  // Upper cantilevered floor.
  b.rect(2, 11, 39, 19, N.sil)
  b.rect(3, 12, 37, 17, N.rockL)
  b.rect(34, 12, 6, 17, N.rock)

  // Flat architectural roof.
  b.rect(0, 9, 43, 3, N.cloud)
  b.rect(1, 12, 41, 1, N.sil)

  // Upper panoramic glass window.
  b.rect(6, 15, 25, 11, N.space)
  b.rect(7, 16, 23, 9, N.oD)

  // Subtle interior illumination.
  b.rect(8, 17, 7, 7, N.skin)
  b.rect(9, 18, 5, 5, N.flame)

  b.rect(17, 17, 12, 7, N.oM)

  // Vertical glass window frames.
  b.rect(15, 15, 1, 11, N.sil)
  b.rect(23, 15, 1, 11, N.sil)

  // Restrained glass reflections.
  b.line(18, 17, 21, 20, N.oL)
  b.line(25, 17, 28, 20, N.rockL)

  // Upper balcony platform.
  b.rect(1, 27, 42, 2, N.cloud)
  b.rect(2, 29, 40, 2, N.sil)

  // Transparent-looking glass railing.
  b.line(3, 22, 3, 27, N.rockL)
  b.line(3, 22, 33, 22, N.oM)
  b.line(33, 22, 33, 27, N.rockL)

  for (let x = 8; x < 33; x += 8) {
    b.line(x, 23, x, 27, N.rockL)
  }

  // Ground-floor panoramic living room window.
  b.rect(8, 34, 17, 17, N.space)
  b.rect(9, 35, 15, 15, N.earth)
  b.rect(10, 36, 13, 13, N.skin)

  // Warm interior ceiling light.
  b.rect(11, 36, 11, 2, N.flame)
  b.set(15, 36, N.core)

  // Small contemporary sofa.
  b.rect(11, 44, 11, 5, N.wSh)
  b.rect(12, 42, 9, 4, N.sil)
  b.rect(11, 44, 2, 5, N.rock)
  b.rect(20, 44, 2, 5, N.rock)

  // Window framing.
  b.rect(16, 34, 1, 17, N.earth)
  b.line(8, 50, 24, 50, N.rockL)

  // Recessed porch.
  b.rect(27, 31, 17, 25, N.sil)
  b.rect(28, 33, 15, 23, N.earth)

  // Preserve the interactive door location.
  // The existing house renderer controls this area.
  b.rect(28, 35, 15, 21, N.wSh)

  // Suspended entrance canopy.
  b.rect(25, 31, 21, 2, N.cloud)
  b.rect(26, 33, 19, 1, N.rock)

  // Entrance downlights.
  b.set(29, 34, N.flame)
  b.set(41, 34, N.flame)

  // Narrow exterior architectural light.
  b.rect(44, 37, 1, 9, N.dune)
  b.set(44, 39, N.flame)

  // Rooftop planter.
  b.rect(6, 5, 16, 4, N.earth)
  b.line(6, 5, 21, 5, N.skin)

  for (const x of [9, 14, 19]) {
    b.ell(x, 3, 3, 3, N.pD)
    b.set(x - 1, 2, N.pL)
  }

  // Ground-level landscaped planter.
  b.rect(0, 51, 8, 5, N.rock)
  b.rect(1, 51, 6, 2, N.earth)

  b.ell(3, 49, 3, 3, N.pD)
  b.ell(6, 48, 2, 3, N.pL)
  b.set(2, 47, N.pL)

  // Clean concrete foundation.
  b.line(8, 55, 45, 55, N.rockL)

  return b
}
