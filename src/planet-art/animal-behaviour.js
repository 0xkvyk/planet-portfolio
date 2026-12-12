// Each animal has its own signature action and timing.
// Timings are measured in seconds.

export const animalBehaviours = {
  'cat':           { action: 'groom',       interval: 19, duration: 4 },
  'dog':           { action: 'scratch-ear',  interval: 17, duration: 3 },
  'rabbit':        { action: 'binky',       interval: 12, duration: 2 },
  'guinea pig':    { action: 'popcorn',     interval: 14, duration: 2 },

  'fox':           { action: 'snow-pounce', interval: 21, duration: 3 },
  'panda':         { action: 'eat-bamboo',  interval: 24, duration: 5 },
  'tiger':         { action: 'stretch',     interval: 25, duration: 4 },
  'leopard':       { action: 'pounce',      interval: 22, duration: 3 },
  'alpine ibex':   { action: 'mountain-hop',interval: 16, duration: 2 },
  'snow leopard':  { action: 'tail-blanket',interval: 28, duration: 5 },

  'camel':         { action: 'kneel',       interval: 30, duration: 5 },
  'kangaroo':      { action: 'show-joey',   interval: 24, duration: 4 },
  'fennec fox':    { action: 'dig',         interval: 18, duration: 3 },
  'armadillo':     { action: 'roll',        interval: 20, duration: 3 },

  'blue whale':    { action: 'blow',        interval: 28, duration: 6 },
  'orca':          { action: 'breach',      interval: 23, duration: 4 },
  'octopus':       { action: 'ink',         interval: 25, duration: 3 },
  'clownfish':     { action: 'dart',        interval: 14, duration: 2 },

  'sea turtle':    { action: 'rest',        interval: 28, duration: 5 },
  'otter':         { action: 'float',       interval: 20, duration: 4 },
  'penguin':       { action: 'belly-slide', interval: 18, duration: 3 },
  'walrus':        { action: 'splash',      interval: 25, duration: 3 },

  'butterfly':     { action: 'flower-rest', interval: 16, duration: 4 },
  'bee':           { action: 'pollen',      interval: 18, duration: 3 },
  'dragon':        { action: 'fire',        interval: 24, duration: 3 },
  'scarlet macaw': { action: 'barrel-roll', interval: 22, duration: 3 },
  'phoenix':       { action: 'flare',       interval: 30, duration: 4 },
}

const landActions = new Set([
  'groom', 'scratch-ear', 'binky', 'popcorn',
  'snow-pounce', 'eat-bamboo', 'stretch', 'pounce',
  'mountain-hop', 'tail-blanket', 'kneel',
  'show-joey', 'dig', 'roll', 'belly-slide',
])

const waterActions = new Set([
  'blow', 'breach', 'ink', 'dart',
  'rest', 'float', 'splash',
])

export function getAnimalBehaviour(name, id, age, wet, reduced = false) {
  const config = animalBehaviours[name]

  const idle = {
    active: false,
    action: 'roam',
    progress: 0,
    strength: 0,
  }

  if (!config || reduced || age < 3) return idle

  // Different animals perform actions at different times.
  const seed = ((id * 2654435761) >>> 0) / 4294967296

  const interval = config.interval + seed * 8
  const cycle = interval + config.duration
  const time = (age - 3 + seed * interval) % cycle

  if (time < interval) return idle

  if (landActions.has(config.action) && wet) return idle
  if (waterActions.has(config.action) && !wet) return idle

  const progress = (time - interval) / config.duration

  return {
    active: true,
    action: config.action,
    progress,
    strength: Math.sin(progress * Math.PI),
  }
}
