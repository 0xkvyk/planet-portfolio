# Planet Portfolio

A personal portfolio set on a small pixel-art planet. Visitors walk around it, and each of four regions holds a part of the portfolio:

| Region | Holds |
|---|---|
| City | About me and the résumé |
| Alps | Certifications |
| Ocean | Projects |
| Desert | Blog posts |

Visitors can also type a favourite animal and it moves onto the planet. The planet keeps the 50 newest animals, and older ones become stars.

## Status

Work in progress. Not yet deployed.

## How it's built

- Vite and TypeScript, with no UI framework.
- One canvas, drawn by a small pixel engine written for this project.
- A fixed 24-colour palette. Every sprite is drawn in code, not loaded from image files.
- Portfolio content lives in plain files, so adding a certificate or post doesn't touch the art.

## Run it

    npm install
    npm run dev

<!-- ANIMAL_ECOSYSTEM_START -->

## Animal Ecosystem

The planet is inhabited by animals introduced by visitors. Each animal
has its own pixel-art appearance, habitat, movement pattern and
animation behaviour.

Visitors can choose their favourite animal when entering the portfolio.
The animal arrives in its assigned habitat and becomes part of the
living world.

### Ecosystem Overview

- 27 available animal types, including real and mythical creatures.
- A maximum of 50 active animals.
- The oldest resident is replaced when the population reaches capacity
  and a new animal arrives.
- Hand-coded pixel artwork using a shared colour palette.
- Habitat-specific movement and animation.
- Browser-based persistence across page refreshes.
- No external animal image assets or runtime AI generation.
- Shared global persistence and a permanent historical archive are
  planned for a future release.

### City Animals

City animals roam the city quadrant and turn back near its boundaries.

| Animal | Artwork | Movement and actions |
|---|---|---|
| Cat | Rounded feline body, pointed ears and curled tail | Walks across the city with a gentle bob |
| Dog | Floppy ears, warm fur and distinct muzzle | Roams the city streets |
| Rabbit | Long ears, compact body and short tail | Moves across the city with a gentle bob |
| Guinea pig | Rounded body, cream markings and tiny paws | Roams close to the ground |

### Alpine Animals

Alpine animals explore the mountain quadrant, reversing direction
near its boundaries.

| Animal | Artwork | Movement and actions |
|---|---|---|
| Fox | Orange coat and bushy cream-tipped tail | Roams the alpine terrain |
| Panda | Black-and-white coat and rounded ears | Roams the alpine terrain |
| Tiger | Orange coat, dark stripes and muscular body | Alternating walking frames |
| Leopard | Lean body, rosettes and curved tail | Alternating walking frames |
| Alpine ibex | Curved horns, beard, layered fur and hooves | Animated walking strides |
| Snow leopard | Pale coat, dark rosettes and thick curved tail | Animated walking strides and tail sway |

### Desert Animals

Desert animals travel across the sandy quadrant without entering
the neighbouring ocean.

| Animal | Artwork | Movement and actions |
|---|---|---|
| Camel | Two humps, long neck and sandy coat | Roams across the desert |
| Kangaroo | Strong hind legs, small forearms and thick tail | Hopping movement |
| Fennec fox | Oversized ears, cream fur and fluffy tail | Alternating footsteps, ear movement and tail sway |
| Armadillo | Segmented armour, pointed muzzle and small claws | Walking frames and periodic curled poses |

### Marine Animals

Marine animals travel across nearly the entire ocean quadrant,
between 183 and 267 degrees around the planet.

They change swimming depth, reverse direction near the coast and
remain within the ocean boundaries.

| Animal | Artwork | Movement and actions |
|---|---|---|
| Blue whale | Large streamlined marine body | Coast-to-coast swimming and changing depth |
| Orca | Distinct black-and-white markings | Coast-to-coast swimming and changing depth |
| Octopus | Rounded shaded mantle, eight arms and suction-cup details | Animated arms, swimming and changing depth |
| Clownfish | Orange body and contrasting pale bands | Coast-to-coast swimming and changing depth |

### Coastal Animals

Coastal animals can travel between the adjoining land and ocean.
Their routes extend from 150 to 265 degrees around the planet.

The renderer distinguishes between land and water based on each
animal's position.

| Animal | On land | In water |
|---|---|---|
| Otter | Low walking posture and alternating paws | Horizontal swimming pose with paddling movements |
| Penguin | Upright body and stepping animation | Streamlined horizontal pose with moving flippers |
| Sea turtle | Low crawling posture | Swimming pose with animated flippers |
| Walrus | Existing approved artwork moves across land | Existing artwork moves underwater |

The walrus retains its original artwork. Dedicated walrus animation
frames and more natural shoreline transitions are future improvements.

### Flying Animals

Large flying creatures travel around the planet through the sky.
Smaller insects are assigned to the city airspace.

| Animal | Artwork | Movement and actions |
|---|---|---|
| Butterfly | Patterned orange wings and thin body | Wing animation while flying above the city |
| Bee | Golden striped abdomen, antennae and pale wings | Wing animation while flying above the city |
| Dragon | Horned mythical creature with wings and a tail | Circles the planet with four wing poses |
| Scarlet macaw | Scarlet body, golden shoulders and blue feathers | Circles the planet with four wingbeat poses |
| Phoenix | Golden wings, feather crest and flowing tail | Circles the planet with animated wings, tail feathers and embers |

### Rendering and Animation

Animal artwork is drawn directly in code using pixel buffers,
polygons, ellipses, lines and individual pixel placement.

The rendering system includes:

- A shared 24-colour palette.
- Native-resolution pixel drawing.
- Nearest-neighbour sprite resizing.
- Cached sprite frames where supported.
- An animal display scale of approximately 85 percent.
- Direction-aware sprite flipping.
- Time-based habitat movement.
- Environment-specific animation poses for coastal animals.
- Reduced-motion support.

### Source Files

| File | Responsibility |
|---|---|
| `src/planet-art/engine.js` | Pixel drawing, buffers and sprite composition |
| `src/planet-art/scene.js` | Planet terrain, biomes, scenery and character |
| `src/planet-art/animals.js` | Original animal sprites |
| `src/planet-art/wildlife.js` | Animal catalogue, spawning, routes and behaviour |
| `src/planet-art/extended-animals.js` | Six additional handcrafted animated animals |
| `src/main.ts` | Visitor input, movement controls and browser persistence |
| `tests/planet-renderer.test.mjs` | Four-biome rendering checks |
| `tests/extended-animals.test.mjs` | Additional animal sprite and animation checks |

### Future Ecosystem Improvements

- Persistent shared population across all visitors.
- Permanent historical animal archive.
- More natural shoreline transitions and splashes.
- Species-specific travel speeds and resting behaviour.
- Improved walking and swimming animation for existing animals.
- Additional handcrafted animals following visual quality checks.
- AI-assisted generation for creatures outside the built-in catalogue.

<!-- ANIMAL_ECOSYSTEM_END -->
