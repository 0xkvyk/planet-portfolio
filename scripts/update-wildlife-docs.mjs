import { readFileSync, writeFileSync } from 'node:fs'

import {
  catalogue
} from '../src/planet-art/wildlife.js'

import {
  animalBehaviours
} from '../src/planet-art/animal-behaviour.js'

const landActions = new Set([
  'groom', 'scratch-ear', 'binky', 'popcorn',
  'snow-pounce', 'eat-bamboo', 'stretch', 'pounce',
  'mountain-hop', 'tail-blanket', 'kneel',
  'show-joey', 'dig', 'roll', 'belly-slide'
])

const waterActions = new Set([
  'blow', 'breach', 'ink', 'dart',
  'rest', 'float', 'splash'
])

function restriction(action) {
  if (landActions.has(action)) return 'Land'
  if (waterActions.has(action)) return 'Water'
  return 'No wet/dry action restriction'
}

function titleCase(name) {
  return name.replace(/\b\w/g, letter =>
    letter.toUpperCase()
  )
}

function formatHabitat(habitat) {
  if (Array.isArray(habitat)) {
    return habitat.join(', ')
  }

  if (habitat && typeof habitat === 'object') {
    return JSON.stringify(habitat)
  }

  return String(habitat ?? 'Not specified')
}

const descriptions = {
  groom: 'Grooming',
  'scratch-ear': 'Scratching the ear',
  binky: 'Binky jump',
  popcorn: 'Popcorn jump',
  'snow-pounce': 'Snow pounce',
  'eat-bamboo': 'Eating bamboo',
  stretch: 'Stretching',
  pounce: 'Pouncing',
  'mountain-hop': 'Mountain hop',
  'tail-blanket': 'Wrapping tail around body',
  kneel: 'Kneeling',
  'show-joey': 'Showing joey',
  dig: 'Digging',
  roll: 'Rolling',
  blow: 'Blowhole spray',
  breach: 'Breaching',
  ink: 'Ink release',
  dart: 'Darting',
  rest: 'Resting',
  float: 'Floating',
  'belly-slide': 'Belly sliding',
  splash: 'Splashing',
  'flower-rest': 'Resting on flowers',
  pollen: 'Pollen activity',
  fire: 'Fire breathing',
  'barrel-roll': 'Barrel roll',
  flare: 'Flare'
}

if (catalogue.length !== 27) {
  throw new Error(
    `Expected 27 animals, found ${catalogue.length}`
  )
}

const rows = catalogue.map(([name, habitat]) => {
  const config = animalBehaviours[name]

  if (!config) {
    throw new Error(`Missing behaviour for ${name}`)
  }

  return [
    titleCase(name),
    formatHabitat(habitat),
    descriptions[config.action] ?? config.action,
    `\`${config.action}\``,
    `${config.interval}s`,
    `${config.duration}s`,
    restriction(config.action)
  ].join(' | ')
})

const section = [
  '<!-- WILDLIFE-DOCS-START -->',
  '',
  '### Complete Animal Catalogue',
  '',
  `The planet currently supports ${catalogue.length} unique animal types.`,
  '',
  'The following table is generated from the actual animal catalogue',
  'and signature-action configurations.',
  '',
  '| Animal | Habitat | Signature behaviour | Action identifier | Base interval | Duration | Action restriction |',
  '|---|---|---|---|---:|---:|---|',
  ...rows.map(row => `| ${row} |`),
  '',
  'The base interval is not an exact repetition period.',
  'Each resident receives an individual deterministic timing offset.',
  '',
  'Action restrictions describe wet/dry behaviour checks,',
  'not the complete movement or habitat rules.',
  '',
  '<!-- WILDLIFE-DOCS-END -->'
].join('\n')

const file = new URL('../README.md', import.meta.url)
let readme = readFileSync(file, 'utf8')

const generated =
  /<!-- WILDLIFE-DOCS-START -->[\s\S]*?<!-- WILDLIFE-DOCS-END -->/

if (generated.test(readme)) {
  readme = readme.replace(generated, () => section)
} else {
  const start = readme.indexOf('## 8. Wildlife System')
  const end = readme.indexOf(
    '## 9. Character Animation System',
    start
  )

  if (start < 0 || end < 0) {
    throw new Error('Wildlife documentation section not found')
  }

  readme =
    readme.slice(0, end) +
    section + '\n\n' +
    readme.slice(end)
}

writeFileSync(file, readme)

console.log(`Documented ${catalogue.length} animal types.`)
console.log('Updated README.md from source configurations.')
