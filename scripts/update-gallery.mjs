import {
  existsSync,
  readFileSync,
  writeFileSync
} from 'node:fs'

const root = new URL('../', import.meta.url)

const screenshots = [
  ['planet-overview.png', 'Planet Overview'],
  ['modern-city.png', 'Modern City'],
  ['modern-house.png', 'Contemporary Residence'],
  ['mountain-range.png', 'Iconic Mountain Range'],
  ['ice-climbing.png', 'Technical Ice Climbing'],
  ['milky-way.png', 'Milky Way Above Everest'],
  ['paragliding.png', 'Paragliding Descent'],
  ['expedition-boat.png', 'Ocean Expedition Vessel'],
  ['boat-boarding.png', 'Rope Ladder Boarding'],
  ['ocean-splash.png', 'Jumping Overboard'],
  ['buried-fossil.png', 'Buried Dinosaur Fossil'],
  ['excavation.png', 'Archaeological Excavation'],
  ['amber-chamber.png', 'Underground Amber Chamber'],
  ['amber-discovery.png', 'Amber Examination'],
  ['restoration.png', 'Natural Excavation Restoration'],
  ['wildlife.png', 'Planet Wildlife']
]

const demos = [
  ['planet-exploration.gif', 'Planet Exploration'],
  ['house-entry.gif', 'Residence Interaction'],
  ['everest-expedition.gif', 'Everest Expedition'],
  ['ocean-expedition.gif', 'Ocean Expedition'],
  ['underground-expedition.gif', 'Underground Expedition'],
  ['wildlife-behaviours.gif', 'Individual Animal Behaviours']
]

function available(items, directory) {
  return items.filter(([filename]) =>
    existsSync(
      new URL(`${directory}/${filename}`, root)
    )
  )
}

const images = available(
  screenshots,
  'docs/screenshots'
)

const animations = available(
  demos,
  'docs/demos'
)

const lines = [
  '<!-- GALLERY-START -->',
  '',
  '## Gameplay Gallery',
  ''
]

if (images.length === 0 && animations.length === 0) {
  lines.push(
    'Gameplay screenshots and animation demonstrations will be added here.',
    ''
  )
}

for (const [filename, title] of images) {
  lines.push(
    `### ${title}`,
    '',
    `<img src="docs/screenshots/${filename}" alt="${title}" width="800">`,
    ''
  )
}

if (animations.length > 0) {
  lines.push('## Animated Demonstrations', '')

  for (const [filename, title] of animations) {
    lines.push(
      `### ${title}`,
      '',
      `<img src="docs/demos/${filename}" alt="${title}" width="800">`,
      ''
    )
  }
}

lines.push('<!-- GALLERY-END -->', '')

const file = new URL('README.md', root)
let readme = readFileSync(file, 'utf8')

const existing =
  /<!-- GALLERY-START -->[\s\S]*?<!-- GALLERY-END -->/

if (existing.test(readme)) {
  readme = readme.replace(
    existing,
    () => lines.join('\n')
  )
} else {
  const marker = '## Table of Contents'
  const position = readme.indexOf(marker)

  if (position < 0) {
    throw new Error('Table of contents not found')
  }

  readme =
    readme.slice(0, position) +
    lines.join('\n') +
    '\n---\n\n' +
    readme.slice(position)
}

writeFileSync(file, readme)

console.log(`Screenshots included: ${images.length}`)
console.log(`Animated demonstrations included: ${animations.length}`)
console.log('Gameplay gallery updated.')
