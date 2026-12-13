# Planet Portfolio

**TypeScript | JavaScript | Canvas API | Vite | Node.js**

**4 interactive biomes | 27 animal types | Custom pixel-art engine**

An interactive, handcrafted pixel-art planet that transforms a traditional
professional portfolio into an explorable miniature world.

Instead of navigating conventional web pages, visitors control an explorer
and travel between four distinct environments. Each environment contains
an interactive landmark that reveals a different section of the portfolio.

The project combines custom graphics programming, procedural rendering,
character animation, environmental simulation, interactive storytelling
and maintainable portfolio content.

All major environmental artwork and character animations are created
programmatically using a custom pixel-art rendering engine.

---

<!-- GALLERY-START -->

## Gameplay Gallery

### Planet Overview

<img src="docs/screenshots/planet-overview.png" alt="Planet Overview" width="800">

### Modern City

<img src="docs/screenshots/modern-city.png" alt="Modern City" width="800">

### Technical Ice Climbing

<img src="docs/screenshots/ice-climbing.png" alt="Technical Ice Climbing" width="800">

### Milky Way Above Everest

<img src="docs/screenshots/milky-way.png" alt="Milky Way Above Everest" width="800">

### Paragliding Descent

<img src="docs/screenshots/paragliding.png" alt="Paragliding Descent" width="800">

### Rope Ladder Boarding

<img src="docs/screenshots/boat-boarding.png" alt="Rope Ladder Boarding" width="800">

### Jumping Overboard

<img src="docs/screenshots/ocean-splash.png" alt="Jumping Overboard" width="800">

### Underground Amber Chamber

<img src="docs/screenshots/amber-chamber.png" alt="Underground Amber Chamber" width="800">

<!-- GALLERY-END -->



---

## Table of Contents

- #gameplay-gallery
- #visual-architecture
- #1-project-overview
- #2-features
- #3-controls
- #4-modern-city
- #5-mountain-expedition
- #6-ocean-expedition
- #7-desert-and-underground-exploration
- #8-wildlife-system
- #interactive-wildlife-field-guide
- #9-character-animation-system
- #10-custom-pixel-art-rendering-engine
- #11-camera-system
- #12-environmental-effects
- #13-interaction-architecture
- #intelligent-destination-navigation
- #visitor-interface-and-navigation
- #14-content-management
- #15-technology-stack
- #16-project-structure
- #17-installation-and-development
- #18-automated-testing
- #19-engineering-challenges-and-solutions
- #20-design-principles
- #21-development-status
- #22-future-improvements
- #production-hosting-and-cicd
- #shared-wildlife-ecosystem
- #author

---

## Visual Architecture

### Application Architecture

```mermaid
flowchart TD
    A["Visitor input"] --> B["TypeScript application controller"]
    B --> C["Movement and interaction states"]
    B --> D["Portfolio dialogs"]

    C --> E["Scene renderer"]
    F["Pixel art engine"] --> E
    G["Wildlife behaviour system"] --> E
    H["Environmental animations"] --> E
    I["Landmark artwork"] --> E

    E --> J["Indexed colour pixel buffer"]
    J --> K["Camera sampling and RGB conversion"]
    L["Procedural Alpine sky"] --> K
    K --> M["HTML Canvas"]

    N["Portfolio content modules"] --> D
```

### Rendering Pipeline

```mermaid
flowchart LR
    A["Sky"] --> B["Planet terrain"]
    B --> C["Environmental artwork"]
    C --> D["Landmark composition"]
    D --> E["Wildlife and character"]
    E --> F["Temporary effects"]
    F --> G["Camera sampling"]
    G --> H["Canvas output"]
```

### Planet Navigation

```mermaid
flowchart LR
    A["Modern City"] <--> B["Mountain Expedition"]
    B <--> C["Ocean Expedition"]
    C <--> D["Desert Expedition"]
    D <--> A

    A --- E["About Me"]
    B --- F["Certifications"]
    C --- G["Projects"]
    D --- H["Articles"]
```

### Camera System

```mermaid
flowchart TD
    A["Surface camera"] --> B{"Active landmark"}

    B -->|Mountain ascent| C["Upward camera"]
    C --> D["Extended Milky Way"]
    D --> E["Paragliding descent"]
    E --> A

    B -->|Underground descent| F["Downward camera"]
    F --> G["Extended geological viewport"]
    G --> H["Rope ascent"]
    H --> A

    B -->|City or Ocean| I["Surface-level interaction"]
    I --> A
```

---

## 1. Project Overview

Planet Portfolio presents professional information through an interactive
world consisting of four interconnected biomes.

| Environment | Landmark | Portfolio Section |
|---|---|---|
| Modern City | Contemporary private residence | About Me |
| Mountains | Everest-inspired mountain | Certifications |
| Ocean | Wooden expedition vessel | Projects |
| Desert | Buried fossil and underground amber chamber | Articles and Learning Journey |

Each landmark has a dedicated entry animation, interaction sequence
and exit animation.

The planet rotates beneath the explorer as the visitor moves between
environments, creating a continuous world rather than separate levels.

The project is designed around four forms of exploration:

- Walking across the surface.
- Climbing towards the sky.
- Swimming through the ocean.
- Discovering environments beneath the surface.

---

## 2. Features

### Interactive World

- Continuous curved planetary landscape.
- Four individually designed environmental biomes.
- Keyboard-based exploration.
- Context-sensitive landmark prompts.
- Animated walking and swimming.
- Automatic transitions between land and water.
- Dedicated interaction sequences for every portfolio destination.
- Independent environmental and wildlife animations.
- Cinematic vertical camera movement.
- Reduced-motion support within the rendering system.

### Handcrafted Artwork

- Programmatically drawn pixel-art sprites.
- Custom architectural designs.
- Mountain silhouettes, glaciers and geological textures.
- Detailed wooden expedition vessel.
- Underground dinosaur fossil.
- Excavation tools and falling sediment.
- Underground crystal cavern.
- Amber specimen containing a stylized prehistoric insect.
- Procedural Milky Way.
- Shooting stars and summit snow.
- Animated wildlife.

### Portfolio Integration

- About Me dialog.
- Certifications dialog.
- Projects expedition log.
- Articles and Learning Journey journal.
- Separate TypeScript content modules.
- Support for external credential and project links.
- Support for article images and written content.

---

## 3. Controls

| Control | Action |
|---|---|
| A / Left Arrow | Move left |
| D / Right Arrow | Move right |
| W / Up Arrow | Enter the house, climb the mountain or board the boat |
| S / Down Arrow | Leave the house, paraglide or leave the boat |
| S / Down Arrow in Desert | Begin fossil excavation |
| W / Up Arrow underground | Close the journal and return to the surface |

Contextual buttons also provide access to landmark interactions.

The Desert uses reversed entry and exit controls because its expedition
travels down into the planet instead of upwards.

Movement is restricted during scripted landmark interactions to prevent
interference with character positioning and animation sequences.

---

## 4. Modern City

The City is designed as a spacious contemporary metropolitan district.

Earlier versions experimented with a dense New York skyline and
multiple background buildings. The design was subsequently simplified
to prioritize architectural quality, visibility and deliberate spacing.

### Architecture

The current City includes:

- Modern residential tower.
- Contemporary private residence.
- Signature glass skyscraper.
- Commercial office building and cafe.
- Low-rise residential architecture.
- Landscaped public garden.
- Ornamental trees.
- Timber benches.
- Concrete planters.
- Architectural bollard lights.
- Animated water fountain.
- Curved pedestrian pavement.
- Downtown roadway.
- Road markings and pedestrian crossings.

### Modern Residence

The interactive About Me landmark is a contemporary architectural home
featuring:

- Asymmetric flat roofs.
- Cantilevered upper floor.
- Panoramic glass windows.
- Dark timber cladding.
- Warm interior lighting.
- Glass balcony.
- Rooftop plants.
- Recessed entrance.
- Landscaped ground-level planter.

### How the House Interaction Works

When the explorer approaches the doorway, a contextual entry prompt
becomes available.

Pressing W or Up Arrow initiates the following sequence:

1. The character aligns with the doorway.
2. The wooden door opens.
3. The character adopts a rear-facing entrance pose.
4. The character moves into the doorway.
5. Architectural clipping conceals the character behind the doorway.
6. The door closes.
7. The About Me dialog appears.

Pressing S or Down Arrow initiates the reverse sequence.

The house artwork and doorway animation share local pixel coordinates.
The entrance renderer uses foreground architectural elements to conceal
the character instead of relying exclusively on vertical movement.

### Garden Animation

The fountain uses mathematically calculated water particle trajectories.
Small particles rise and fall into the basin while surface highlights
simulate ripples.

Ornamental foliage uses subtle frame-based pixel variations.

The garden remains a pedestrian area, separated from the downtown
roadway.

### Urban Surface Rendering

Pavement and road markings are calculated using radial coordinates.

This allows urban infrastructure to follow the curvature of the planet
without changing the character's normal walking height.

Roadway rendering is restricted to the downtown section.

---

## 5. Mountain Expedition

The mountain biome contains handcrafted formations inspired by three
recognizable mountains:

| Mountain | Design |
|---|---|
| Matterhorn | Sharp asymmetric summit and exposed rock faces |
| Everest | Dominant massif, snow fields, glaciers and rugged ridges |
| Kilimanjaro | Broad volcanic slopes and relatively flat summit |

These are stylized artistic interpretations rather than geographically
accurate topographic models.

### Mountain Artwork

The artwork includes:

- Individually designed mountain silhouettes.
- Irregular snow distribution.
- Moonlit ridges.
- Shadowed rock faces.
- Blue-grey glaciers.
- Glacier crevasses.
- Exposed geological strata.
- Procedural surface texture.
- Curvature-aware mountain foundations.

Mountain foundations extend towards the curved planetary surface to
reduce visible gaps beneath the wider mountain sprites.

### Technical Ice Climbing

Everest is the interactive Certifications landmark.

Pressing W or Up Arrow near the mountain starts a dedicated technical
ice-climbing sequence.

The character uses:

- Two ice axes.
- Climbing harness.
- Safety rope.
- Backpack.
- Climbing boots.
- Crampons.
- Metallic equipment details.

### How the Climbing Animation Works

The climbing route consists of predefined mountain-local coordinates.

The character progresses between these coordinates using interpolated
movement divided into climbing cycles.

Each cycle includes:

1. Changing hand position.
2. Raising an ice axe.
3. Establishing a new grip.
4. Repositioning a boot.
5. Pulling the body upwards.

Movement is concentrated during the pulling phase rather than
continuously translating the character.

Eight dedicated climbing poses provide alternating arm and leg
movements.

The route is designed to progress monotonically upwards, preventing
the earlier problem of overshooting the summit and coming back down.

At the destination, the climbing pose transitions into a summit pose
and the Certifications dialog opens.

### Alpine Camera

During the ascent, the camera gradually pans upwards.

The world does not enlarge or stretch. Instead, the camera changes
the vertical sampling position of the rendered world.

This reveals an extended sky above the normal viewport.

The camera remains elevated at the summit and returns towards its
original position during the paragliding sequence.

### Procedural Milky Way

The expanded night sky is generated mathematically.

The generator combines:

- Deterministic hashing.
- Multi-octave fractal noise.
- Gaussian galactic density profiles.
- Distorted galactic coordinates.
- Fine stellar dust.
- Continuous dark dust filaments.
- Varying star densities.
- Warm and cool stellar colours.
- Brighter galactic core regions.
- Sparse bright foreground stars.
- Small optical halos.

The generated RGB sky is cached so it does not need to be regenerated
during every rendered frame.

The Milky Way is an artistic procedural visualization, not a
scientifically accurate star catalogue.

### Alpine Atmospheric Effects

- Wind-driven summit snow.
- Restrained atmospheric cloud fragments.
- Occasional shooting stars.
- Deterministic meteor trajectories.
- Tapered meteor trails.
- Reduced-motion handling.

Summit snow uses the mountain's actual placement transformation so
particles follow the mountain as the planet rotates.

### Paragliding

Pressing S or Down Arrow closes Certifications and begins the
paragliding descent.

The sequence includes:

1. Canopy deployment.
2. Departure from the summit.
3. Outward flight along a curved trajectory.
4. Gentle suspended character movement.
5. Return towards the mountain base.
6. Landing.
7. Canopy detachment.
8. Resumption of ordinary walking.

The paraglider contains:

- Amber and cream fabric cells.
- Suspension lines.
- Brake toggles.
- Harness.
- Backpack.
- Dedicated flying posture.
- Extended landing posture.

The paraglider is rendered separately from the mountain sprite to
allow it to travel outside the mountain's boundaries.

### Detached Canopy

After landing, the collapsed canopy remains at a world location
rather than following the character.

The fabric has:

- Overlapping amber folds.
- Cream fabric panels.
- Loose suspension lines.
- Harness details.
- A short settling animation.

The configured canopy lifetime is three seconds.

This creates environmental continuity between the flying animation
and ordinary exploration.

---

## 6. Ocean Expedition

The Ocean contains an interactive wooden expedition vessel that
provides access to the Projects section.

### Expedition Vessel

The vessel includes:

- Layered wooden hull.
- Individual wooden plank details.
- Captain's cabin.
- Illuminated cabin windows.
- Animated sail.
- Fluttering pennant.
- Mast and rigging.
- Boarding railing.
- Cargo crates.
- Coiled rope.
- Lifebuoy.
- Boarding lantern.
- Retractable rope ladder.
- Animated waterline foam.
- Gentle vertical bobbing.

### How the Boat Floats

The vessel is positioned using the planet's radial placement system.

Its vertical placement is adjusted relative to the ocean surface.

A small periodic displacement simulates gentle bobbing.

The hull, ladder, cabin and attached character share the same
boat-local coordinate system.

### Boarding the Boat

Pressing W or Up Arrow near the boarding location begins the
following sequence:

1. The swimmer aligns with the ladder.
2. The rope ladder unfolds towards the water.
3. Wooden rungs become progressively visible.
4. The character switches to a climbing pose.
5. Alternating hand and leg movements animate the climb.
6. The character reaches deck level.
7. Water droplets fall from the character.
8. The character adopts a standing posture.
9. The character walks towards the cabin.

Dedicated climbing poses are used instead of ordinary walking sprites.

The boarding route uses interpolated movement with brief pauses
between pulling movements.

### Boat Rendering Buffers

The vessel uses additional transparent buffer space below the hull
to accommodate the ladder and submerged character.

An explicit rendering anchor preserves the vessel's position when
its buffer dimensions change.

Cached boat artwork is copied before dynamic character artwork is
added, preventing animation frames from permanently contaminating
the original sprite.

### Captain's Cabin

The character walks across the deck and approaches the cabin.

The door opens and reveals a warm interior.

The character enters using a short doorway movement and architectural
clipping. The door then closes and the Projects dialog appears.

The Projects panel is presented as an expedition log.

### Jumping Overboard

Pressing S or Down Arrow initiates the departure sequence.

1. The Projects dialog closes.
2. The character leaves the cabin.
3. The character walks towards the edge of the deck.
4. A dedicated jumping pose appears.
5. The character follows a curved outward trajectory.
6. The character enters the water.
7. Water droplets and surface ripples appear.
8. The character briefly submerges.
9. Normal swimming resumes.
10. The rope ladder retracts.

The jumping trajectory is mathematically interpolated to maintain
continuity between preparation, flight and water entry.

Additional transparent rendering space allows the character and
splash effects to extend beyond the vessel's original boundaries.

### Water Effects

The splash renderer includes:

- Outward-moving water droplets.
- White foam highlights.
- Expanding surface ripples.
- Underwater bubbles.
- Brief submersion and resurfacing.

---

## 7. Desert and Underground Exploration

The Desert contains an ancient dinosaur fossil embedded beneath the
planet's surface.

Unlike the other landmarks, the expedition travels downwards into
the planet.

The experience combines archaeology, underground exploration,
mineral discovery and documentation.

### Buried Dinosaur Fossil

The handcrafted fossil includes:

- Large tyrannosaur-inspired skull.
- Recessed eye sockets.
- Individual teeth.
- Lower jaw.
- Spinal vertebrae.
- Curved rib cage.
- Pelvis.
- Forelimbs.
- Hind-leg bones.
- Long skeletal tail.
- Scattered bone fragments.
- Irregular sediment coverage.

The fossil remains underground rather than appearing as a skeleton
standing on the desert surface.

### Excavation

Pressing S or Down Arrow initiates the archaeological expedition.

The character approaches the excavation point, kneels and retrieves
a shovel.

Dedicated pixel-art poses animate:

- Shovel lifting.
- Scooping.
- Sand displacement.
- Tool handling.
- Archaeological brushing.

The character switches from a shovel to a smaller brush as the
excavation progresses.

Sediment coverage decreases progressively, revealing additional
fossil details.

### Excavation Terrain

The excavation renderer creates a curved recess within the visible
terrain.

Its geometry uses:

- Progressive excavation depth.
- An irregular curved profile.
- Exposed sediment colours.
- Small embedded stones.
- An accumulating mound of displaced sand.

The excavation is a scripted visual effect implemented through
pixel replacement. It is not a general-purpose terrain physics or
destruction simulation.

### Underground Entrance

After discovering the buried fossil, the character reveals a hidden
cavern entrance.

The sequence includes:

- Loose sediment collapsing.
- Small falling rock fragments.
- Exposure of a dark shaft.
- Sandstone anchor artwork.
- Progressive rope deployment.

The cavern remains hidden during ordinary exploration.

### Rope Descent

The character descends using dedicated rope-climbing poses.

The animation includes:

- Alternating hand grips.
- Bent knees.
- Climbing boots.
- Backpack.
- Harness.
- Headlamp.

Descent is divided into controlled lowering cycles with brief
pauses between movements.

The rope and character use a shared entrance position.

The shaft and descent coordinates are designed around the character's
dimensions and cavern floor position.

### Underground Camera

The camera pans down during rope descent.

The rendered world includes additional vertical coverage beneath
the normal viewport to accommodate underground exploration.

The visible canvas dimensions remain unchanged.

The underground camera is independent of the Alpine camera.

### The Amber Chamber

The hidden cavern includes:

- Irregular sandstone boundaries.
- Textured rock surfaces.
- Hanging stalactites.
- Mineral formations.
- Blue and turquoise crystals.
- Uneven cavern floor.
- Shallow underground pool.
- Animated water ripples.
- Falling water droplets.
- A large amber specimen.
- A stylized prehistoric insect preserved inside the amber.

The chamber uses a transparent irregular boundary to integrate with
the existing planetary crust.

### Amber Examination

After reaching the cavern floor:

1. The character releases the rope.
2. The character walks towards the amber specimen.
3. The character kneels.
4. A magnifying glass appears.
5. The character examines the preserved insect.
6. Highlights animate across the amber surface.
7. The character retrieves a field notebook.
8. The character records the discovery.
9. The Articles and Learning Journey dialog opens.

The magnifying glass and notebook have dedicated handcrafted artwork.

The examination coordinates are derived from the chamber geometry.

### Return to the Surface

Pressing W or Up Arrow closes the research journal.

The character:

1. Walks back towards the rope.
2. Climbs towards the surface.
3. Returns to the original camera position.
4. Retrieves the rope.
5. Begins restoring the excavation.

The interaction waits for the visitor to leave the journal rather
than automatically returning immediately after the discovery.

### Excavation Restoration

The return sequence combines manual backfilling with natural
sediment settling.

The implemented restoration includes:

- Independent rope retraction.
- Four progressive backfilling cycles.
- Forward-moving sand particles.
- Closing excavation entrance.
- Falling sediment.
- Progressive concealment of the cavern.
- A surface levelling stage.
- Temporary disturbed sand artwork.
- Wind-driven weathering.

The remaining surface marks have a configured five-second lifetime.

Some restoration stages reuse the existing excavation poses.
A fully simulated soil system is not required for the current
scripted interaction.

The original dinosaur fossil remains the permanent environmental
landmark.

---

## 8. Wildlife System

The planet supports 27 unique animal types.

Animals are assigned to environmental categories and have individual
behaviour configurations.

The wildlife system includes:

- Handcrafted animal sprites.
- Frame-based movement animations.
- Habitat-specific behaviour.
- Land and water movement restrictions.
- Flying animals.
- Independent resident movement.
- Special animal actions.
- Reduced-motion handling.
- Resident catalogue.
- Saved resident data handling.

Examples of animal artwork include:

- Alpine ibex.
- Snow leopard.
- Fennec fox.
- Armadillo.
- Pigeon.
- Phoenix.

The scarlet macaw was replaced with a grey urban pigeon.

The pigeon contains separate flight and ground-walking sprite frames,
including articulated wings, head movement and alternating feet.

Dedicated rooftop landing and urban pecking behaviour remain potential
future improvements.

### How Animal Behaviours Work

Animal behaviour configurations determine how individual residents
move and perform their special actions over time.

The animation renderer selects artwork based on the resident's
movement and behaviour state.

Environmental restrictions prevent water-only or land-only actions
from being used in incompatible environments.

The wildlife system operates independently of the four primary
portfolio landmark sequences.

---

<!-- WILDLIFE-DOCS-START -->

### Complete Animal Catalogue

The planet currently supports 27 unique animal types.

The following table is generated from the actual animal catalogue
and signature-action configurations.

| Animal | Habitat | Signature behaviour | Action identifier | Base interval | Duration | Action restriction |
|---|---|---|---|---:|---:|---|
| Cat | city | Grooming | `groom` | 19s | 4s | Land |
| Dog | city | Scratching the ear | `scratch-ear` | 17s | 3s | Land |
| Rabbit | city | Binky jump | `binky` | 12s | 2s | Land |
| Guinea Pig | city | Popcorn jump | `popcorn` | 14s | 2s | Land |
| Fox | alps | Snow pounce | `snow-pounce` | 21s | 3s | Land |
| Panda | alps | Eating bamboo | `eat-bamboo` | 24s | 5s | Land |
| Tiger | alps | Stretching | `stretch` | 25s | 4s | Land |
| Leopard | alps | Pouncing | `pounce` | 22s | 3s | Land |
| Camel | desert | Kneeling | `kneel` | 30s | 5s | Land |
| Kangaroo | desert | Showing joey | `show-joey` | 24s | 4s | Land |
| Blue Whale | water | Blowhole spray | `blow` | 28s | 6s | Water |
| Orca | water | Breaching | `breach` | 23s | 4s | Water |
| Octopus | water | Ink release | `ink` | 25s | 3s | Water |
| Clownfish | water | Darting | `dart` | 14s | 2s | Water |
| Sea Turtle | shore | Resting | `rest` | 28s | 5s | Water |
| Otter | shore | Floating | `float` | 20s | 4s | Water |
| Penguin | shore | Belly sliding | `belly-slide` | 18s | 3s | Land |
| Walrus | shore | Splashing | `splash` | 25s | 3s | Water |
| Butterfly | sky | Resting on flowers | `flower-rest` | 16s | 4s | No wet/dry action restriction |
| Bee | sky | Pollen activity | `pollen` | 18s | 3s | No wet/dry action restriction |
| Dragon | sky | Fire breathing | `fire` | 24s | 3s | No wet/dry action restriction |
| Fennec Fox | desert | Digging | `dig` | 18s | 3s | Land |
| Armadillo | desert | Rolling | `roll` | 20s | 3s | Land |
| Alpine Ibex | alps | Mountain hop | `mountain-hop` | 16s | 2s | Land |
| Snow Leopard | alps | Wrapping tail around body | `tail-blanket` | 28s | 5s | Land |
| Pigeon | sky | Barrel roll | `barrel-roll` | 22s | 3s | No wet/dry action restriction |
| Phoenix | sky | Flare | `flare` | 30s | 4s | No wet/dry action restriction |

The base interval is not an exact repetition period.
Each resident receives an individual deterministic timing offset.

Action restrictions describe wet/dry behaviour checks,
not the complete movement or habitat rules.

<!-- WILDLIFE-DOCS-END -->


### Wildlife Behaviour Scheduling

Every animal has a dedicated behaviour configuration containing:

- A unique signature-action identifier.
- A base waiting interval measured in seconds.
- An active action duration measured in seconds.

The implementation is located in:

`src/planet-art/animal-behaviour.js`

The behaviour system evaluates each resident independently.

#### Deterministic Timing

A numeric resident identifier is converted into a deterministic seed:

```javascript
const seed =
  ((id * 2654435761) >>> 0) / 4294967296
```

The seed introduces an individual variation of up to eight seconds
into the configured waiting interval:

```javascript
const interval = config.interval + seed * 8
const cycle = interval + config.duration

const time =
  (age - 3 + seed * interval) % cycle
```

The complete cycle consists of a waiting period followed by the
configured active-action duration.

Residents therefore do not all perform their signature actions
simultaneously.

For example, the cat has a base waiting interval of 19 seconds
and an action duration of four seconds.

Its individual waiting interval can range from 19 seconds to
almost 27 seconds, depending on its identifier.

The corresponding complete behaviour cycle ranges from 23 seconds
to almost 31 seconds.

#### Initial Settling Period

Special actions are disabled during the first three seconds
of a resident's lifetime.

Ordinary roaming is returned during this initial period.

#### Normalized Action Progress

When an action becomes active, its progress is calculated as:

```javascript
const progress =
  (time - interval) / config.duration
```

The result represents normalized action progress from zero
towards one.

A sinusoidal strength envelope is calculated using:

```javascript
const strength = Math.sin(progress * Math.PI)
```

This allows action intensity to increase gradually, peak near
the middle of the action and decrease towards completion.

#### Behaviour Selection

```mermaid
flowchart TD
    A["Resident name, ID and age"] --> B{"Behaviour configured?"}
    B -->|No| Z["Ordinary roaming"]
    B -->|Yes| C{"Reduced motion or younger than 3 seconds?"}
    C -->|Yes| Z
    C -->|No| D["Calculate individual timing seed"]
    D --> E["Calculate interval and cycle progress"]
    E --> F{"Action window reached?"}
    F -->|No| Z
    F -->|Yes| G{"Environment permits action?"}
    G -->|No| Z
    G -->|Yes| H["Calculate normalized progress"]
    H --> I["Calculate sinusoidal action strength"]
    I --> J["Return active signature behaviour"]
```

### Environmental Restrictions

Signature actions are classified using land-only and water-only
action sets.

Land actions are suppressed when a resident is wet.

Water actions are suppressed when a resident is not wet.

Examples include:

- Orca breaching is suppressed outside water.
- Octopus ink release is suppressed outside water.
- Penguin belly sliding is suppressed while wet.
- Fennec fox digging is suppressed while wet.

Actions outside these two sets are not restricted by this particular
wet/dry classifier.

Other habitat and movement rules are handled by the wildlife system.

### Radial Wildlife Placement

Animals are positioned using the curved planetary coordinate system.

The world radius incorporates the environmental surface, movement
height, falling displacement and action-specific lift:

```javascript
const r =
  waterline + height + fall + action.lift
```

The resident's screen position is calculated using:

```javascript
const x =
  cx + r * Math.sin(f) + action.horizontal

const y =
  cy - r * Math.cos(f)
```

The renderer uses the resident's direction, action-specific rotation
and sprite orientation when drawing the animal.

```javascript
blit(target, action.sprite, x, y,
  f + action.rotation, {
    flip: (route.dir < 0) !== action.flip
  }
)
```

This permits action-specific motion while preserving placement
relative to the planet.

### Coastal Clipping

Water-based residents near the coastline receive a specialized
pixel-rendering target.

The target converts individual destination pixels back into
world angular coordinates.

Only pixels inside the ocean quadrant, from 180 degrees
inclusive to 270 degrees exclusive, are accepted.

This prevents portions of marine animal sprites from extending
onto neighbouring land during the applicable coastal rendering path.

### Environmental Contact Effects

Animal actions can produce supplementary visual effects based on:

- Active behaviour.
- Position.
- Movement direction.
- Wet or dry environment.
- Local environmental surface height.

Additional short-lived contact particles are rendered for eligible
non-insect, non-sky residents during initial surface contact.

These effects are suppressed when reduced motion is enabled.

### Pigeon Artwork and Animation

The pigeon replaces the earlier scarlet macaw.

Its dedicated artwork is implemented in:

`src/planet-art/pigeon.js`

The sprite uses a fixed 23 by 19 pixel buffer.

Two animation modes are available:

- Flight.
- Ground walking.

Each mode uses six selectable frame phases.

#### Flight Artwork

- Articulated near and far wings.
- Layered primary feathers.
- Dark wing bands.
- Tapered tail.
- Grey-blue body.
- Iridescent neck highlights.
- Small amber eye.
- Tucked feet.

#### Ground Artwork

- Folded wings.
- Rounded breast.
- Head-bobbing animation.
- Alternating feet.
- Compact standing proportions.

Sprites are cached using a key containing the movement mode
and frame phase.

The current signature-action configuration remains a barrel roll.

Ground-walking artwork exists, but dedicated rooftop landing,
pavement pecking and urban ground-behaviour integration have not
been established by the supplied implementation.

### Extended Animal Artwork

The extended animal module contains dedicated sprite factories for:

- Fennec fox.
- Armadillo.
- Alpine ibex.
- Snow leopard.
- Phoenix.

The pigeon uses its own separate artwork module.

The extended catalogue and sprite factory mapping connect these
animal types to the wildlife renderer.

### Wildlife Rendering Architecture

```mermaid
flowchart TD
    A["Animal catalogue"] --> B["Resident"]
    B --> C["Habitat and movement route"]
    B --> D["Individual behaviour scheduler"]
    C --> E["Position and orientation"]
    D --> F["Action pose and displacement"]
    G["Handcrafted sprite factories"] --> F
    E --> H["Radial placement"]
    F --> H
    H --> I{"Coastal clipping required?"}
    I -->|Yes| J["Ocean pixel restriction"]
    I -->|No| K["Normal sprite rendering"]
    J --> L["Environmental action effects"]
    K --> L
    L --> M["Final planet frame"]
```

### Reduced-Motion Behaviour

The behaviour scheduler returns ordinary roaming when reduced
motion is enabled.

This disables signature actions in the behaviour-selection layer.

The wildlife renderer also suppresses eligible initial-contact
particle effects.

Reduced-motion support does not automatically establish that every
application animation has been independently accessibility-tested.

### Wildlife Regression Testing

The automated behaviour tests verify that:

1. Exactly 27 individual behaviour configurations exist.
2. Every registered animal has a corresponding configuration.
3. All 27 signature-action identifiers are unique.
4. Each animal can enter its configured active-action state.
5. Action progress remains within the normalized range.
6. Action strength remains finite.
7. Reduced motion disables special actions.
8. Selected land and water restrictions are enforced.

Additional artwork tests validate animal sprite dimensions,
palette values and frame variation.

The behaviour tests exercise the scheduler directly. They do not
independently prove that every special action is visually correct
during normal browser exploration.

---

<!-- WILDLIFE-PREVIEW-START -->

## Interactive Wildlife Field Guide

The wildlife collection provides animated previews of all 27
supported creatures using the same handcrafted pixel artwork
as the planetary environment.

The catalogue functions as an interactive field guide rather
than a conventional static animal selector.

### Collection Features

- Browse all 27 animal types.
- Filter animals across six habitat categories.
- Search by animal name.
- View animated pixel-art previews.
- View individual signature behaviours.
- Trigger signature actions on demand.
- View the number of existing residents.
- Contribute one animal per visitor identity.
- Maintain a maximum population of 50.
- Preserve resident information across browser sessions.

Adding wildlife does not change the explorer's position.

### Shared Artwork Architecture

The preview interface reuses the existing animal artwork
instead of maintaining separate catalogue images.

The animalPreviewSprite() function exposes the existing
sprite selection logic from wildlife.js.

It supports:

- Ordinary land animal artwork.
- Specialized coastal walking and swimming artwork.
- Eight-phase octopus animation.
- Dragon flight animation.
- Extended animal sprite factories.
- Twelve selectable armadillo animation phases.
- Pigeon and phoenix flight artwork.

The original wildlife renderer and the catalogue therefore
share the same underlying artistic assets.

### Individual Locomotion

Some animal factories return identical artwork across
multiple animation phases.

The planetary renderer supplements these sprites with
position changes, rotation and action-specific displacement.

The catalogue reproduces this approach through a dedicated
miniature preview scene.

| Locomotion category | Preview movement |
|---|---|
| Ordinary land animals | Horizontal movement and subtle body displacement |
| Hopping animals | Repeated airborne trajectories and landing phases |
| Heavy animals | Slower horizontal movement and restrained body motion |
| Aquatic animals | Swimming trajectories and gentle body rotation |
| Flying creatures | Horizontal flight and vertical altitude variation |
| Insects | Faster aerial movement and existing wing animation |

The movement categories use different mathematical parameters.

This avoids applying an identical bouncing animation
to every creature.

### Movement Calculations

Ordinary movement uses periodic mathematical functions
to produce continuous trajectories.

For example, horizontal movement can be calculated as:

```javascript
x = Math.sin(time * speed) * distance
```

Flying and aquatic creatures additionally use vertical
displacement and small rotational changes.

Hopping animals use a positive sinusoidal arc to represent
repeated airborne movement.

Direction is determined from the corresponding movement
phase, allowing the sprite to face its direction of travel.

These are scripted artistic trajectories rather than
biological or physical simulations.

### Automatic Signature Actions

Every animal has an individual signature-action configuration.

The catalogue uses a shorter demonstration cycle than the
ordinary planetary wildlife system.

Each preview cycle contains:

1. An ordinary movement period of 3.5 seconds.
2. The animal's configured signature-action duration.
3. A recovery period of 0.8 seconds.

Preview scheduling does not modify the original behaviour
intervals of animals roaming the planet.

Normalized action progress is calculated as:

```javascript
const progress = elapsed / actionDuration
const strength = Math.sin(progress * Math.PI)
```

The strength envelope gradually increases and decreases
the intensity of the action.

Ordinary displacement is reduced during active signature
actions to emphasize the dedicated behaviour.

### On-Demand Behaviour Demonstrations

Each wildlife card includes a Preview behaviour button.

Selecting the button starts a dedicated demonstration
using the animal's existing signature-action implementation.

Examples include:

| Animal | Signature demonstration |
|---|---|
| Cat | Grooming |
| Dog | Scratching its ear |
| Rabbit | Binky jump |
| Guinea pig | Popcorn jump |
| Panda | Eating bamboo |
| Snow leopard | Tail blanket |
| Fennec fox | Digging |
| Armadillo | Rolling |
| Blue whale | Blowhole spray |
| Orca | Breaching |
| Octopus | Ink release |
| Penguin | Belly sliding |
| Pigeon | Barrel roll |
| Dragon | Fire breathing |
| Phoenix | Flare |

The complete 27-animal behaviour catalogue is documented
in the Wildlife System section.

### Shared Action Engine

The preview scene integrates the existing applyAnimalAction()
and paintActionEffects() functions.

These functions provide:

- Dedicated action poses.
- Sprite transformations.
- Horizontal displacement.
- Vertical lift.
- Rotation.
- Direction changes.
- Action-specific environmental effects.

Depending on the animal and action, visual effects may include:

- Digging sediment.
- Snow particles.
- Blowhole water spray.
- Breaching splashes.
- Expanding ink clouds.
- Flower and pollen artwork.
- Dragon fire.
- Phoenix flare particles.

The catalogue uses an independent rendering buffer.

Previewing an animal does not create a real resident or
modify the existing resident population.

### Preview Rendering Pipeline

The preview renderer uses a 224 by 144 pixel working buffer
and a 112 by 72 pixel display canvas.

The larger working buffer provides space for movement,
sprite transformations and environmental effects.

The rendering pipeline:

1. Resolves the selected animal and habitat.
2. Selects the existing sprite animation phase.
3. Calculates ordinary movement.
4. Evaluates the preview behaviour cycle.
5. Applies the animal's signature-action transformation.
6. Composes the sprite into an independent scene buffer.
7. Draws environmental action effects.
8. Converts indexed palette values into RGB pixels.
9. Preserves transparent pixels.
10. Copies the framed scene into the display canvas.

Canvas image smoothing is disabled to retain the
characteristic pixel-art appearance.

### Wildlife Preview Architecture

```mermaid
flowchart TD
    A["Wildlife collection"] --> B["Animal catalogue"]
    B --> C["Existing sprite factory"]
    B --> D["Habitat and locomotion"]
    B --> E["Signature behaviour configuration"]
    E --> F["Preview action scheduler"]
    C --> G["Animal action engine"]
    F --> G
    D --> H["Miniature preview scene"]
    G --> H
    H --> I["Environmental action effects"]
    I --> J["Indexed pixel buffer"]
    J --> K["Palette to RGB conversion"]
    K --> L["Wildlife card canvas"]
```

### Animation Lifecycle

Wildlife previews share a single animation timer.

The configured update interval is 80 milliseconds,
equivalent to approximately 12.5 preview updates per second.

The actual update frequency depends on browser scheduling.

The renderer:

- Updates previews while the wildlife dialog is open.
- Skips cards outside the visible dialog viewport.
- Skips animation work when the document is hidden.
- Skips catalogue rendering when the resident tab is active.
- Stops the timer when the wildlife dialog closes.

This avoids creating independent continuous animation
loops for every animal card.

### Reduced-Motion Support

The preview scene respects the browser's reduced-motion
preference.

When reduced motion is enabled:

- The base animation time remains stationary.
- Ordinary locomotion is suppressed.
- Signature-action animation is disabled.
- Moving environmental action particles are suppressed.

Reduced-motion support within the preview system does not
represent a complete application accessibility audit.

### Preview Source Files

| File | Responsibility |
|---|---|
| src/planet-art/wildlife.js | Existing animal artwork and preview sprite selection |
| src/planet-art/wildlife.d.ts | Preview artwork type declarations |
| src/planet-art/animal-behaviour.js | Individual signature-action configurations |
| src/planet-art/animal-actions.js | Action transformations and environmental effects |
| src/planet-art/animal-preview-scene.js | Miniature movement and action composition |
| src/planet-art/animal-preview-scene.d.ts | Preview scene type declarations |
| src/wildlife-preview.ts | Canvas rendering and animation lifecycle |
| src/main.ts | Wildlife collection and resident management |
| src/style.css | Wildlife card presentation |
| tests/wildlife-preview.test.mjs | Sprite preview regression tests |
| tests/animal-preview-scene.test.mjs | Complete preview scene regression tests |

### Automated Preview Testing

The wildlife preview tests cover:

- Valid artwork for all 27 animals.
- Valid sprite dimensions.
- Valid palette values.
- Transparent pixel handling.
- Unknown animal handling.
- Distinct rendered movement frames.
- Changing frames during signature-action demonstrations.
- Reduced-motion consistency.

The frame comparison tests validate visible pixel changes.

They do not independently establish the biological accuracy
or visual quality of every individual animal action.

Browser verification remains an important part of visual
acceptance testing.

<!-- WILDLIFE-PREVIEW-END -->

---

## 9. Character Animation System

The explorer uses multiple dedicated sprite collections rather than
one generic animation for every interaction.

| Animation | Purpose |
|---|---|
| Walking | Ordinary land exploration |
| Swimming | Ocean exploration |
| Front-facing poses | Emerging from entrances |
| Rear-facing poses | Entering buildings |
| Door-reaching poses | Operating doors |
| Ice-climbing poses | Scaling Everest |
| Paragliding poses | Flying and landing |
| Boarding poses | Climbing the boat ladder |
| Jumping poses | Leaving the vessel |
| Excavation poses | Shovelling and brushing sediment |
| Rope-climbing poses | Descending and ascending the cavern |
| Examination poses | Using a magnifying glass |
| Notebook poses | Recording discoveries |

Character artwork is drawn using custom pixel primitives.

Dedicated equipment and limb positions are incorporated into the
corresponding animation frames.

Character movement is interpolated separately from sprite animation,
allowing movements to be synchronized with actions such as pulling,
stepping, gripping or jumping.

The design aims to preserve consistent body proportions throughout
all interactions.

---

## 10. Custom Pixel-Art Rendering Engine

The project uses a custom JavaScript pixel-art engine instead of a
general-purpose 3D game engine.

### Pixel Buffers

Artwork is represented using indexed-colour pixel buffers.

Each buffer contains:

- Width.
- Height.
- Pixel data.
- Transparent pixel values.

Sprites are constructed using drawing operations including:

- Individual pixels.
- Rectangles.
- Lines.
- Ellipses.
- Polygons.

These primitives are combined to create buildings, characters,
animals, machinery, terrain and environmental effects.

### Palette-Based Rendering

Most artwork uses a shared indexed-colour palette.

Palette indices are converted into RGB values for Canvas rendering.

The procedural Alpine sky additionally uses a cached RGB buffer
to accommodate more detailed astronomical colour variation.

### Radial Object Placement

Environmental objects are positioned by their angular location
around the planet.

The general placement calculation is:

    x = centreX + radius * sin(relativeAngle)
    y = centreY - radius * cos(relativeAngle)

The relative angle is calculated from the object's world position
and the current viewing angle.

Object rotation follows the local planetary orientation.

This enables buildings, trees, mountains, boats and other landmarks
to remain attached to the curved planetary environment.

### Rendering Anchors

Each sprite can use a specific horizontal and vertical anchor.

Anchors allow objects to retain their position when transparent
rendering space is added to their buffers.

They are particularly important for:

- Expanded boat buffers.
- Ladder-climbing animations.
- Jumping sequences.
- Mountain foundations.
- Doorway interactions.
- Underground chamber placement.

### Rendering Layers

The scene combines multiple rendering stages.

These include:

- Sky.
- Planet terrain.
- Urban infrastructure.
- Environmental objects.
- Landmark artwork.
- Lighting.
- Wildlife.
- Character animations.
- Temporary environmental effects.
- Camera sampling and final Canvas output.

Some landmark animations are composed inside their own local buffers
before being placed in the main world.

### Sprite Caching

Frequently reused artwork is cached to reduce repeated construction.

Cached sprites must be treated as original artwork.

When a dynamic animation modifies a sprite, an independent working
buffer is created where needed.

This prevents a previous frame's character, equipment or particles
from being permanently retained in subsequent frames.

---

## 11. Camera System

The camera supports three primary viewing modes.

### Surface Camera

The ordinary camera displays the explorer near the upper planetary
surface while the environment rotates.

### Alpine Camera

The Alpine camera pans upwards during climbing and reveals
additional sky above the original view.

The extended Milky Way buffer supplies the newly visible pixels.

The view returns downwards during paragliding.

### Underground Camera

The underground camera pans down during the cavern descent.

Additional rendering coverage allows lower geological regions and
the cavern floor to become visible.

The camera returns towards the surface during rope ascent.

### Pixel Preservation

Camera movement uses whole-pixel sampling positions.

This preserves sharp pixel-art rendering without stretching
individual sprites.

---

## 12. Environmental Effects

The project contains multiple handcrafted and procedural effects.

| Effect | Implementation |
|---|---|
| Fountain water | Animated particle trajectories |
| Foliage | Frame-based pixel variation |
| Boat sail | Changing fabric geometry |
| Boat flag | Repeated wind-driven poses |
| Cabin lantern | Alternating light colours |
| Waterline foam | Moving surface highlights |
| Ocean splash | Particle arcs, ripples and bubbles |
| Summit snow | Wind-driven particles |
| Mountain clouds | Sparse atmospheric fragments |
| Milky Way | Cached procedural RGB generation |
| Shooting stars | Time-based deterministic trajectories |
| Excavation sand | Tool-associated particle displacement |
| Rock debris | Falling sediment particles |
| Underground water | Animated droplets and ripples |
| Amber reflections | Localized animated highlights |
| Surface restoration | Progressive backfilling and weathering |

These effects are intended to complement the environment without
overwhelming the explorer or the portfolio content.

---

## 13. Interaction Architecture

Landmark interactions use explicit state variables and asynchronous
animation sequences.

A simplified interaction lifecycle is:

    Outside
       |
    Approach
       |
    Entry animation
       |
    Landmark discovery
       |
    Portfolio dialog
       |
    User chooses to leave
       |
    Exit animation
       |
    Restore ordinary controls

Individual interaction states determine:

- Character visibility.
- Sprite selection.
- Movement restrictions.
- Door openness.
- Ladder deployment.
- Climbing progress.
- Camera position.
- Particle effects.
- Dialog visibility.
- Environmental restoration.

The application uses a shared animation helper to interpolate
progress over specified durations.

The scene renderer receives interaction state through rendering
options rather than controlling portfolio dialog content directly.

This separates visual composition from interaction sequencing.

---


### Landmark Interaction Flowcharts

#### Modern City

```mermaid
flowchart TD
    A["Approach modern residence"] --> B["Press W or Up"]
    B --> C["Align with entrance"]
    C --> D["Open door"]
    D --> E["Enter using doorway poses"]
    E --> F["Close door"]
    F --> G["About Me dialog"]
    G --> H["Press S or Down"]
    H --> I["Exit residence"]
    I --> J["Resume walking"]
```

#### Mountain Expedition

```mermaid
flowchart TD
    A["Approach Everest"] --> B["Press W or Up"]
    B --> C["Technical ice climbing"]
    C --> D["Camera follows ascent"]
    D --> E["Reveal Milky Way"]
    E --> F["Reach summit"]
    F --> G["Certifications dialog"]
    G --> H["Press S or Down"]
    H --> I["Deploy paraglider"]
    I --> J["Glide towards surface"]
    J --> K["Land and detach canopy"]
    K --> L["Resume walking"]
    K --> M["Canopy disappears after 3 seconds"]
```

#### Ocean Expedition

```mermaid
flowchart TD
    A["Swim towards vessel"] --> B["Press W or Up"]
    B --> C["Deploy rope ladder"]
    C --> D["Climb aboard"]
    D --> E["Walk across deck"]
    E --> F["Enter captain cabin"]
    F --> G["Projects dialog"]
    G --> H["Press S or Down"]
    H --> I["Leave cabin"]
    I --> J["Jump overboard"]
    J --> K["Splash and submersion"]
    K --> L["Resume swimming"]
```

#### Underground Expedition

```mermaid
flowchart TD
    A["Approach buried fossil"] --> B["Press S or Down"]
    B --> C["Shovel and brush excavation"]
    C --> D["Reveal underground entrance"]
    D --> E["Deploy rope"]
    E --> F["Descend with headlamp"]
    F --> G["Camera pans underground"]
    G --> H["Explore amber chamber"]
    H --> I["Examine prehistoric insect"]
    I --> J["Write field notes"]
    J --> K["Articles and Learning Journey"]
    K --> L["Press W or Up"]
    L --> M["Return to rope"]
    M --> N["Climb to surface"]
    N --> O["Retrieve rope"]
    O --> P["Backfill excavation"]
    P --> Q["Natural sediment settling"]
    Q --> R["Resume walking"]
    R --> S["Surface weathering expires"]
```


## Intelligent Destination Navigation

The portfolio navigation uses content-oriented labels instead of
geographical biome names, making professional information easier
for visitors to discover.

| Navigation button | Environment | Destination |
|---|---|---|
| About | Modern City | Private residence entrance |
| Certifications | Mountains | Everest climbing entrance |
| Projects | Ocean | Expedition boat ladder |
| Blog | Desert | Fossil excavation site |

### Automatic Travel

Selecting a destination initiates continuous character movement
rather than instantly changing the planetary viewing angle.

The character walks across land and uses the existing swimming
animation when travelling through water.

Automatic navigation reuses the same movement controller as
manual keyboard navigation.

This preserves character orientation, movement speed, animation
progress and environmental transitions.

The destination coordinates correspond to the interactive
landmarks rather than the centres of their respective biomes.

### Shortest Circular Route

The navigation module calculates the shortest angular distance
between the current position and the requested destination.

```javascript
function normalizeAngle(angle) {
  return ((angle % 360) + 360) % 360
}

function shortestDelta(current, target) {
  return normalizeAngle(target - current + 180) - 180
}
```

The result determines whether the character should travel
clockwise or anticlockwise around the planet.

For example, travelling from 350 degrees to 10 degrees requires
only 20 degrees of movement instead of 340 degrees.

### Frame-Based Movement

Automatic travel advances through requestAnimationFrame.

The existing movement speed is 65 degrees per second.

Each movement increment is calculated using elapsed frame time
and the remaining angular distance.

The movement step is limited to the remaining distance,
preventing overshooting and unnecessary corrective movement.

### Destination Arrival

When the character reaches the selected landmark:

1. Automatic movement stops.
2. The travelling button highlight is removed.
3. The character returns to its stationary pose.
4. The contextual landmark interaction becomes available.

Arrival does not automatically open a portfolio dialog.

Visitors retain control over whether to initiate the landmark
interaction.

### Destination Switching and Cancellation

Visitors can select a different destination during automatic
surface travel.

The movement controller recalculates the shortest route from
the character's current position.

Manual directional movement and Escape can cancel automatic
navigation.

Automatic movement also stops when the browser loses focus
or the document becomes hidden.

### Queued Landmark Departure

The landmark departure controller is designed to reuse existing
exit animations before initiating travel to another destination.

| Current landmark | Departure sequence |
|---|---|
| Modern residence | Exit the house |
| Everest summit | Deploy paraglider and descend |
| Captain's cabin | Leave the cabin and return to ordinary movement |
| Amber Chamber | Ascend the rope and restore the excavation |

A queued destination is retained while the departure sequence
is running.

Ordinary surface navigation resumes only when the relevant
interaction states permit movement.

The latest accepted destination replaces the previous queued
destination.

Portfolio dialogs provide additional destination navigation
buttons so visitors can request another landmark directly.

Cross-landmark departure behaviour requires browser integration
verification, particularly the transition from the boat cabin
to ordinary swimming.

### Navigation Architecture

```mermaid
flowchart TD
    A["Select portfolio destination"] --> B{"Outside landmark?"}
    B -->|Yes| F["Resolve landmark coordinates"]
    B -->|No| C["Queue requested destination"]
    C --> D["Execute existing departure sequence"]
    D --> E{"Ordinary movement available?"}
    E -->|No| E
    E -->|Yes| F
    F --> G["Calculate shortest circular route"]
    G --> H["Advance using existing movement controller"]
    H --> I{"Destination reached?"}
    I -->|No| H
    I -->|Yes| J["Stop and display interaction prompt"]
```

### Navigation Source Files

| File | Responsibility |
|---|---|
| index.html | Destination navigation buttons |
| src/navigation.js | Circular route calculations |
| src/navigation.d.ts | TypeScript declarations |
| src/main.ts | Movement and landmark departure coordination |
| src/style.css | Destination highlights and dialog navigation |
| tests/navigation.test.mjs | Navigation mathematics regression tests |

### Automated Navigation Testing

Eight dedicated navigation tests verify:

- Angle normalization.
- Shortest clockwise routes.
- Shortest anticlockwise routes.
- Incremental movement.
- Arrival without overshooting.
- Continuous movement across the world boundary.
- Stationary arrival at the current destination.
- Route completion between all four representative destinations.

At commit dbdf3b1, the complete automated test suite contained
103 passing tests.

These tests validate navigation mathematics rather than complete
browser-based landmark departure sequences.

---

<!-- INTERFACE-DOCS-START -->

## Visitor Interface and Navigation

The visitor interface is designed independently of the pixel-art
world renderer. Camera movements affect the planetary scene without
changing the position of the primary navigation interface.

### Interface Layout

| Screen location | Component |
|---|---|
| Top left | Portfolio title and wildlife population |
| Top right | Current region indicator |
| Right side | Four portfolio destination cards |
| Bottom left | Wildlife collection and movement controls |
| Bottom centre | Contextual landmark interaction prompts |
| Centre | Interactive planetary environment |

### Destination Cards

The original bottom navigation buttons have been replaced by four
vertically arranged destination cards.

| Card | Subtitle | Destination |
|---|---|---|
| About | Modern residence | House entrance |
| Certifications | Mountain expedition | Everest |
| Projects | Ocean expedition | Expedition vessel |
| Blog | Underground discovery | Fossil excavation |

Each card contains a numerical identifier, destination title,
environmental subtitle and location indicator.

The cards retain their data-angle attributes for compatibility
with the navigation controller.

These identifiers are mapped to actual landmark coordinates
rather than being used as immediate camera destinations.

### Location-Aware Highlighting

The navigation system distinguishes between:

- Inactive destinations.
- The character's current geographical region.
- The currently requested travel destination.
- Arrival at a landmark.

The current region is derived from the normalized planetary angle.

Each geographical region occupies a 90-degree quadrant.

The navigation controller also calculates the angular distance
between the character and each landmark.

This allows visual indicators to reflect actual character
position rather than simply the last button selected.

### Camera-Independent Interface

The destination cards use fixed CSS positioning.

They remain separate from the Canvas rendering pipeline during:

- Ordinary surface exploration.
- Mountain climbing.
- Upward camera movement.
- Paragliding.
- Fossil excavation.
- Underground rope descent.
- Underground camera movement.
- Rope ascent.
- Surface restoration.

Earlier cinematic visibility rules hid navigation controls
during mountain and underground exploration.

The destination cards now have explicit visibility rules
that keep them present throughout camera transitions.

Native modal dialogs still restrict interaction with background
interface elements while a dialog is open.

Each portfolio dialog therefore includes its own destination
navigation controls.

### Automatic Walking and Swimming

Selecting a destination initiates incremental movement through
the existing movement controller.

The application does not immediately assign the destination
angle to the current viewing angle.

Instead, the navigation module calculates the shortest
signed circular distance.

Movement advances through requestAnimationFrame using elapsed
frame time and the existing movement speed.

The existing character renderer selects walking or swimming
according to the environment.

The final movement increment is limited to the remaining
distance so that the character does not overshoot the destination.

### Destination Cancellation

Automatic surface travel can be cancelled by:

- Manual directional keyboard input.
- Manual movement buttons.
- Escape.
- Browser focus loss.
- Document visibility changes.

Selecting a different destination recalculates the route from
the character's current planetary position.

### Queued Landmark Departures

The destination controller coordinates travel with existing
landmark interactions.

When the character is inside a stable landmark interaction,
the requested destination can be queued.

The relevant departure animation executes before ordinary
surface travel resumes.

| Current landmark | Departure handler |
|---|---|
| Modern residence | exitHouse() |
| Everest summit | descendMountain() |
| Expedition vessel | deployBoatLadder() |
| Underground journal | closeArticlesJournal() |

The departure controller waits until the application state
allows ordinary movement.

A departure lock prevents duplicate departure sequences.

The latest accepted destination request replaces the previously
queued destination.

Destination requests during unsupported transitional states
may be rejected rather than interrupting an active animation.

### Boat Departure Correction

The original automatic departure implementation called
leaveBoatCabin() directly.

This returned the character to the deck but did not complete
the jump-overboard sequence.

The boatOnDeck state remained active, preventing automatic
navigation from continuing.

The corrected controller uses deployBoatLadder(), which
coordinates the complete boarding and departure lifecycle.

The departure sequence includes:

1. Closing the Projects dialog.
2. Leaving the captain's cabin when necessary.
3. Returning to the deck departure position.
4. Executing the jump-overboard animation.
5. Retracting the rope ladder.
6. Completing water entry.
7. Restoring ordinary swimming.
8. Continuing towards the queued destination.

The ladder proximity restriction applies to boarding rather
than preventing an already boarded character from leaving.

### Navigation Interaction Diagram

```mermaid
flowchart TD
    A["Select destination"] --> B{"Ordinary movement available?"}
    B -->|Yes| G["Calculate shortest route"]
    B -->|No| C{"Stable landmark state?"}
    C -->|Yes| D["Queue destination"]
    C -->|No| E["Respect animation lock"]
    D --> F["Execute complete departure"]
    F --> G
    G --> H["Walk or swim incrementally"]
    H --> I{"Arrived?"}
    I -->|No| H
    I -->|Yes| J["Stop at landmark"]
    J --> K["Display contextual interaction"]
```

### First-Visit Welcome Experience

The previous animal selection form opened automatically
for first-time visitors.

The revised introduction separates exploration from wildlife
management.

Visitors can:

- Start exploring immediately.
- Open the wildlife interface voluntarily.
- Dismiss the introduction through ordinary exploration.
- Select a destination directly.

The introduction dismissal preference is stored locally using
the planet-introduction-v1 storage key.

Returning visitors can therefore enter the world without
repeatedly dismissing the welcome interface.

Resetting the introduction preference does not require
removing the saved wildlife population.

### Wildlife Collection

The Wildlife interface provides access to the existing
27-animal catalogue.

The collection is organized into six habitat categories:

| Habitat | Animal types |
|---|---:|
| City | 4 |
| Mountains | 6 |
| Desert | 4 |
| Ocean | 4 |
| Coastline | 4 |
| Sky | 5 |
| Total | 27 |

The collection implementation supports:

- Searching by animal name.
- Filtering by habitat.
- Displaying configured signature actions.
- Viewing the resident population.
- Submitting one wildlife contribution per visitor identity.
- Automatic FIFO resident replacement.
- Maintaining a maximum population of 50.

Animal names and habitats are obtained from the existing
wildlife catalogue.

Signature-action descriptions are obtained from the
animal behaviour configuration.

### Resident Persistence

The shared wildlife population is stored in Supabase
PostgreSQL rather than browser local storage.

Resident records contain an identifier, animal name,
world angle and creation timestamp.

The database assigns appropriate habitat coordinates.
The frontend converts the database timestamp into
milliseconds for the existing pixel-art renderer.

All visitors retrieve the same authoritative population.

The maximum active population is 20 animals, with
automatic FIFO replacement and permanent contribution
history.

Browser local storage is used for preferences and
authentication session persistence, not as the
authoritative wildlife population.

### Contextual Landmark Prompts

The four landmark prompts share consistent presentation
at the bottom centre of the screen.

They use the existing interaction handlers and keyboard
controls.

| Landmark | Entry | Exit |
|---|---|---|
| Modern residence | W / Up | S / Down |
| Everest | W / Up | S / Down |
| Expedition vessel | W / Up | S / Down |
| Underground chamber | S / Down | W / Up |

The prompt styling uses consistent spacing, dark backgrounds,
restrained amber borders and visible keyboard focus indicators.

### Unified Portfolio Dialogs

The four portfolio dialogs share a common visual language.

| Dialog | Environmental accent |
|---|---|
| About | Soft emerald |
| Certifications | Glacier blue |
| Projects | Ocean teal |
| Blog | Antique amber |

CSS custom properties define the accent, surface, border,
primary text and secondary text colours.

Shared styling controls:

- Dialog dimensions.
- Content spacing.
- Typography.
- Navigation controls.
- Exit buttons.
- Keyboard focus indicators.
- Responsive layout.
- Modal backdrop.
- Subtle entrance animation.

The entrance animation respects the browser's reduced-motion
preference.

The underlying portfolio content and landmark interaction
sequences remain independent of this visual styling.

<!-- INTERFACE-DOCS-END -->

---

## 14. Content Management

Portfolio information is maintained separately from artwork and
animation logic.

The current content modules are:

    src/content/about.ts
    src/content/certifications.ts
    src/content/projects.ts
    src/content/articles.ts

| Module | Responsibility |
|---|---|
| about.ts | Personal and professional information |
| certifications.ts | Certification records and credential links |
| projects.ts | Project descriptions, technologies and repositories |
| articles.ts | Articles, learning notes and supporting images |

The content architecture allows portfolio information to be
updated without modifying the graphics engine.

A browser-based publishing interface has not yet been implemented.

Professional content population and presentation refinement remain
future development tasks.

---

## 15. Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Application state, interaction logic and content models |
| JavaScript | Pixel-art engine and procedural artwork |
| HTML | Canvas, controls and portfolio dialogs |
| CSS | Interface styling and presentation |
| Canvas API | Final pixel rendering |
| Vite | Development server and production bundling |
| Node.js | Development environment and automated tests |
| npm | Dependency management and build commands |
| Git | Version control |
| GitHub | Source repository |
| GitHub Codespaces | Browser-based development environment |

The world is not built using Three.js, Unity or Unreal Engine.

The visual system is based on custom pixel-art rendering and
mathematical transformations.

---

## 16. Project Structure

The following is an overview of the principal source modules.

    planet-portfolio/
    |
    |-- index.html
    |-- README.md
    |
    |-- src/
    |   |-- main.ts
    |   |-- style.css
    |   |
    |   |-- content/
    |   |   |-- about.ts
    |   |   |-- certifications.ts
    |   |   |-- projects.ts
    |   |   |-- articles.ts
    |   |
    |   |-- planet-art/
    |       |-- engine.js
    |       |-- scene.js
    |       |-- scene.d.ts
    |       |-- objects.js
    |       |
    |       |-- character.js
    |       |-- doorway-character.js
    |       |-- climbing-character.js
    |       |-- boarding-character.js
    |       |
    |       |-- modern-city.js
    |       |-- modern-house.js
    |       |-- modern-garden.js
    |       |-- modern-street.js
    |       |-- house-interaction.js
    |       |
    |       |-- iconic-mountains.js
    |       |-- mountain-interaction.js
    |       |-- paraglider.js
    |       |-- landed-canopy.js
    |       |-- alpine-sky.js
    |       |-- alpine-atmosphere.js
    |       |-- celestial-effects.js
    |       |
    |       |-- expedition-boat.js
    |       |-- boat-cabin.js
    |       |-- boat-jump.js
    |       |
    |       |-- dinosaur-fossil.js
    |       |-- excavation-character.js
    |       |-- excavation-terrain.js
    |       |-- amber-chamber.js
    |       |-- chamber-entrance.js
    |       |-- cavern-character.js
    |       |-- amber-examination.js
    |       |-- excavation-restoration.js
    |       |
    |       |-- wildlife.js
    |       |-- extended-animals.js
    |       |-- animal-behaviour.js
    |       |-- pigeon.js
    |
    |-- tests/

Additional supporting files, declaration files and retained earlier
artwork modules may also be present in the repository.

---

## 17. Installation and Development

### Requirements

- Node.js
- npm
- Git
- A modern web browser

### Clone the Repository

    git clone https://github.com/0xkvyk/planet-portfolio.git
    cd planet-portfolio

### Install Dependencies

    npm install

### Start the Development Server

    npm run dev -- --host 0.0.0.0

The Vite development server normally uses port 5173.

When using GitHub Codespaces, open the forwarded development port
through the Ports panel.

### Production Build

    npm run build

The production output is generated in the dist directory.

### Preview the Production Build

    npm run preview -- --host 0.0.0.0

---

## 18. Automated Testing

The project uses the built-in Node.js test runner.

Run all tests using:

    node --test tests/*.test.mjs

Run TypeScript compilation and production bundling using:

    npm run build

### Test Coverage Areas

- Animal catalogue uniqueness.
- Individual wildlife behaviour configurations.
- Habitat restrictions.
- Reduced-motion behaviour.
- Walking and swimming animation frames.
- Climbing pose variations.
- Boat geometry.
- Rope ladder deployment.
- Boarding route continuity.
- Jump trajectory continuity.
- Mountain artwork.
- Independent mountain rendering buffers.
- Paragliding coordinates.
- Canopy deployment and detachment.
- Excavation depth and boundaries.
- Cavern artwork.
- Rope descent geometry.
- Amber examination.
- Backfilling progression.
- Environment-specific artwork.
- Modern garden animation.
- Urban roadway boundaries.
- Palette validity.
- Procedural sky generation.
- Deterministic shooting-star behaviour.
- Distinct rendering across all four biomes.

### Verified Development Checkpoint

The following results were recorded at commit 6a3c058:

| Metric | Result |
|---|---|
| Automated tests | 109 passed |
| Failed tests | 0 |
| Production build | Successful |
| Reported Vite build duration | 137 ms |
| JavaScript bundle | 113.04 KB |
| Gzipped JavaScript bundle | 39.31 KB |
| Animal catalogue | 27 unique animal types |

These are recorded development results, not continuously updated
production metrics.

The earlier New York skyline artwork and its associated tests
were retired during repository cleanup.

Automated artwork and geometry tests do not replace full browser
interaction testing or visual verification.

---

## 19. Engineering Challenges and Solutions

### Character Levitation During Entrances

Early doorway animations relied too heavily on vertical screen-space
movement.

The implementation evolved towards dedicated entrance poses,
local doorway coordinates and architectural clipping.

### Mountain Climbing Overshoot

An earlier climbing route contained a waypoint above the final
destination.

The route was corrected to use progressively ascending coordinates.

This prevents unintended downward correction near the summit.

### Cached Artwork Contamination

Rendering animated characters onto a cached mountain sprite caused
previous animation frames to accumulate.

Independent rendering buffers were introduced to protect cached
mountain artwork.

Regression tests verify that subsequent mountain sprites are not
contaminated by modifications to earlier frames.

### Floating Mountain Foundations

Wide mountain sprites originally used flat bases above a curved
planetary surface.

Curvature-aware foundation extensions were introduced while
preserving the original mountain anchors.

### Boat and Ladder Alignment

Additional transparent sprite space was introduced to accommodate
the ladder and submerged swimmer.

Explicit anchors prevent the vessel from moving unexpectedly as
its rendering buffer changes dimensions.

### Camera Boundary Clipping

Vertical camera movement originally exposed areas outside the
existing render buffer.

Additional underground rendering coverage and a separately generated
extended Alpine sky were introduced to improve camera coverage.

### Environmental Continuity

Temporary objects such as the detached paraglider canopy and
restored excavation marks use independent lifetime information.

This allows environmental details to remain temporarily visible
after the character resumes exploration.

### Visual Composition

Earlier City designs contained too many overlapping buildings.

The architecture was simplified into a modern residential area,
open landscaped spaces and grouped downtown towers.

This established a design principle of quality over quantity.

---

## 20. Design Principles

- Handcrafted pixel artwork.
- Creative interaction with practical purpose.
- Consistent character proportions.
- Distinct identities for each environment.
- Natural environmental integration.
- Restrained visual effects.
- Maintainable portfolio content.
- Independent animation states.
- Reusable rendering primitives.
- Deterministic procedural generation where appropriate.
- Automated regression testing.
- Incremental version control.

The interactive world is intended to encourage exploration without
making professional information unnecessarily difficult to access.

---

## 21. Development Status

### Implemented

- Custom planetary rendering engine.
- Four environmental biomes.
- Walking and swimming.
- Wildlife catalogue and behaviour system.
- Modern City architecture.
- Interactive modern residence.
- Landscaped garden and fountain.
- Curved pavement and downtown roadway.
- Iconic mountain artwork.
- Technical Everest climbing.
- Certifications popup.
- Paragliding and detachable canopy.
- Upward camera and procedural Milky Way.
- Summit atmospheric effects.
- Shooting-star animation.
- Detailed expedition vessel.
- Rope ladder boarding.
- Captain's cabin interaction.
- Projects popup.
- Jumping overboard and water effects.
- Underground dinosaur fossil.
- Archaeological excavation.
- Hidden amber chamber.
- Rope descent and ascent.
- Underground camera.
- Amber examination and research notebook.
- Articles and Learning Journey popup.
- Excavation restoration.
- Separate portfolio content modules.
- Automated tests.

### Deferred or Pending

- Performance profiling and optimization.
- Completed professional portfolio content.
- Populated certification collection.
- Detailed project case studies.
- Published articles and learning milestones.
- Browser-based content editor.
- Animated downtown traffic.
- Additional pigeon ground behaviours.
- Comprehensive mobile controls and responsive testing.
- Full accessibility review.
- Complete browser-based regression testing.
- Removal of remaining obsolete artwork modules.
- Production deployment and final presentation.

---

## 22. Future Improvements

Future development will prioritize the quality and usability of
existing features rather than adding unnecessary environmental
complexity.

Planned areas include:

- Professional content presentation.
- Easier content maintenance.
- Mobile-friendly navigation.
- Direct access to portfolio information.
- Accessibility enhancements.
- Performance profiling.
- Rendering efficiency.
- Animation consistency.
- State-transition reliability.
- Comprehensive integration testing.
- Production deployment.

---

<!-- DEPLOYMENT-DOCS-START -->

## Production Hosting and CI/CD

### Live Website

https://0xkvyk.github.io/planet-portfolio/

The application is hosted through GitHub Pages.

The frontend is hosted statically on GitHub Pages and uses Supabase as its managed backend and PostgreSQL database.

### Production Asset Configuration

Vite uses the repository-specific production base path:

```typescript
base: command === 'build'
  ? '/planet-portfolio/'
  : '/'
```

This allows production assets to resolve correctly under
the GitHub Pages repository path while preserving the
ordinary development server configuration.

### Automated Deployment

The GitHub Actions workflow is located at:

`.github/workflows/deploy.yml`

The workflow executes when changes are pushed to main
and also supports manual workflow dispatch.

The pipeline performs:

1. Repository checkout.
2. Node.js 24 environment setup.
3. Dependency installation using npm ci.
4. Automated regression testing.
5. TypeScript compilation.
6. Vite production bundling.
7. GitHub Pages configuration.
8. Production artifact upload.
9. Website deployment.

The deployment job depends on successful completion of
the build job.

Failed tests or compilation errors prevent the deployment
job from proceeding.

### Deployment Architecture

```mermaid
flowchart TD
    A["Developer commits changes"] --> B["Push to main"]
    B --> C["GitHub Actions"]
    C --> D["Install dependencies"]
    D --> E["Run regression tests"]
    E --> F{"Tests passed?"}
    F -->|No| X["Deployment blocked"]
    F -->|Yes| G["Compile TypeScript"]
    G --> H["Build Vite application"]
    H --> I["Upload dist artifact"]
    I --> J["Deploy to GitHub Pages"]
    J --> K["Public portfolio website"]
```

### Development Checkpoint

The following results were recorded during the interface
refinement work:

| Metric | Recorded result |
|---|---|
| Automated tests | 103 passed |
| Failed tests | 0 |
| Production build | Successful |
| Vite build duration | 168 ms |
| JavaScript bundle | 122.44 KB |
| Gzipped JavaScript bundle | 42.35 KB |
| CSS bundle | 18.88 KB |
| Gzipped CSS bundle | 4.28 KB |
| Supported environments | 4 |
| Animal catalogue | 27 types |
| Resident population limit | 50 |
| Development checkpoint | 4f3474d |

These figures represent recorded development results.
They are not live runtime performance measurements.

The automated test suite covers artwork, geometry,
animation, behaviour scheduling and navigation mathematics.

Full browser interaction testing remains a separate
verification activity.

### Development and Release Status

The website is publicly hosted and receives automatic
updates through GitHub Actions.

The project remains under active development.

A formal versioned release has intentionally not been created.

The following work remains deferred or pending:

- Professional portfolio content population.
- Browser-based content editing.
- Comprehensive mobile interaction testing.
- Full accessibility review.
- Performance profiling and optimization.
- Formal release preparation.

<!-- DEPLOYMENT-DOCS-END -->

---

<!-- SHARED-ECOSYSTEM-START -->

## Shared Wildlife Ecosystem

> **Leave a little life behind.**
>
> Choose one creature to become part of this shared world.

Planet Portfolio is a persistent, interactive world shaped
by its visitors. Every successful wildlife contribution
becomes part of a globally shared ecosystem.

Unlike the original browser-local implementation, the
current architecture maintains a single authoritative
population in PostgreSQL.

### Ecosystem Rules

| Requirement | Implementation |
|---|---|
| Shared planets | One global planet |
| Maximum active residents | 20 |
| Discoverable animal types | 27 |
| Contribution allowance | One per anonymous visitor identity |
| Population replacement | First In, First Out |
| Historical contributions | Retained |
| Duplicate species | Permitted |
| Ordinary visitor removal | Prohibited |
| Population persistence | PostgreSQL |
| Synchronization | Supabase Realtime |
| Bot protection | Cloudflare Turnstile |

### Visitor Experience

Visitors can explore the planet, browse the wildlife
collection and preview individual animal behaviours
without creating an account.

When a visitor chooses to contribute, the application
presents a confirmation panel explaining the one-time
contribution rule and rolling population limit.

New contributors complete security verification before
establishing an anonymous authenticated identity.

After a successful contribution:

> **Your snow leopard has joined the planet.**
>
> Every visitor can now discover it.

Returning contributors receive:

> **You've already left a little life behind.**
>
> Thank you for being part of this world.

The original contribution remains recorded even after
the animal leaves the active population.

### System Architecture

```mermaid
flowchart TD
    A["Visitor"] --> B["GitHub Pages frontend"]
    B --> C["Interactive pixel art renderer"]
    B --> D["Wildlife field guide"]
    D --> E["Contribution confirmation"]
    E --> F["Cloudflare Turnstile"]
    F --> G["Supabase Anonymous Authentication"]
    G --> H["Protected PostgreSQL function"]
    H --> I["Contribution history"]
    H --> J["Global population: maximum 20"]
    J --> K["Supabase Realtime"]
    K --> B
    J --> L["Global ecosystem statistics"]
    L --> B
```

### Technology Stack

| Layer | Technology |
|---|---|
| Frontend | TypeScript and Vite |
| Rendering | Custom Canvas pixel-art engine |
| Hosting | GitHub Pages |
| Backend | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Anonymous Authentication |
| Bot protection | Cloudflare Turnstile |
| Synchronization | Supabase Realtime |
| Automated testing | Node.js test runner |
| CI/CD | GitHub Actions |
| Database version control | SQL baseline migrations |

### Database Architecture

Three tables separate supported animal types,
active residents and permanent contribution history.

```mermaid
erDiagram
    ANIMAL_CATALOGUE ||--o{ VISITOR_CONTRIBUTIONS : supports
    ANIMAL_CATALOGUE ||--o{ PLANET_RESIDENTS : defines
    VISITOR_CONTRIBUTIONS ||--o| PLANET_RESIDENTS : creates

    ANIMAL_CATALOGUE {
        text name PK
        text habitat
    }

    VISITOR_CONTRIBUTIONS {
        uuid visitor_id PK
        bigint contribution_id UK
        text animal_name FK
        timestamptz contributed_at
    }

    PLANET_RESIDENTS {
        bigint id PK
        bigint contribution_id FK
        text name FK
        double angle
        timestamptz born
        smallint population_slot UK
    }
```

#### Animal Catalogue

Contains the 27 supported animal types and their
associated habitat categories.

#### Visitor Contributions

Maintains the permanent contribution history.

The visitor identity is the primary key, preventing
the same identity from creating multiple contributions.

#### Planet Residents

Contains the current active global population.

Population slots are unique and restricted to integers
between 1 and 20.

This provides database-level enforcement of the
maximum population.

### Transactional Contribution Processing

The protected contribute_animal function:

1. Retrieves the authenticated visitor identity.
2. Validates the requested animal.
3. Validates the requested arrival angle.
4. Acquires a transaction-level advisory lock.
5. Checks historical contribution eligibility.
6. Records the new contribution.
7. Determines current population capacity.
8. Replaces the oldest resident if necessary.
9. Inserts the new active resident.
10. Applies server-side habitat enforcement.
11. Returns the resulting population statistics.

All population-changing operations occur within
a database transaction.

A failed transaction does not permanently remove
an existing resident.

```mermaid
flowchart TD
    A["Contribution request"] --> B["Validate identity and animal"]
    B --> C["Acquire transaction lock"]
    C --> D{"Previously contributed?"}
    D -->|Yes| E["Reject duplicate contribution"]
    D -->|No| F["Record contribution history"]
    F --> G{"Population at capacity?"}
    G -->|Yes| H["Remove oldest resident"]
    G -->|No| I["Find available slot"]
    H --> J["Reuse population slot"]
    I --> K["Insert new resident"]
    J --> K
    K --> L["Enforce habitat coordinates"]
    L --> M["Commit transaction"]
    M --> N["Return contribution result"]
    N --> O["Synchronize connected visitors"]
```

### Rolling Population Strategy

The planet retains up to 20 active animals.

| Contribution | Active population | Historical contributions |
|---|---:|---:|
| Visitor 1 | 1 | 1 |
| Visitor 19 | 19 | 19 |
| Visitor 20 | 20 | 20 |
| Visitor 21 | 20 | 21 |
| Visitor 22 | 20 | 22 |

At capacity, the oldest active contribution is replaced.

The original contribution history is retained, ensuring
that visitors cannot contribute again simply because
their original animal has departed.

### Server-Side Habitat Enforcement

The database assigns arrival coordinates consistent
with the existing planetary rendering engine.

| Habitat | Arrival angle |
|---|---:|
| City | 38 degrees |
| Mountains | 145 degrees |
| Desert | 313 degrees |
| Ocean | 219 degrees |
| Coastline | 180 degrees |
| Sky | Valid requested angle |
| Bees and butterflies | 57 degrees |

A database trigger applies these rules before resident
insertions and relevant updates.

### Anonymous Visitor Authentication

Authentication is initiated only when needed for
a wildlife contribution.

The application restores an existing anonymous session
where available and checks the contribution history
through a protected database function.

Anonymous authentication does not guarantee one
contribution per human across different devices,
browsers or cleared browser storage.

The enforced restriction is one contribution per
persistent authenticated visitor identity.

### Cloudflare Turnstile

Turnstile reduces automated anonymous identity creation.

The frontend loads the verification widget on demand.

The verification token is submitted to Supabase when
establishing an anonymous identity.

The contribution interface handles:

- Verification failures.
- Expired verification tokens.
- Verification retries.
- Temporary connectivity failures.
- Duplicate contribution responses.
- Uncertain submission outcomes.
- Repeated submission clicks.

The application displays a successful contribution
message only after receiving confirmation from
the backend.

### Database Security

| Security control | Responsibility |
|---|---|
| Row Level Security | Restrict table access |
| Table permissions | Prevent direct visitor modifications |
| Function permissions | Restrict contribution requests |
| Unique visitor identity | Prevent repeated contributions |
| Population slot constraint | Enforce maximum 20 residents |
| Advisory transaction lock | Serialize contribution operations |
| Animal catalogue validation | Reject unsupported animals |
| Habitat trigger | Enforce arrival coordinates |
| Empty function search path | Reduce object resolution risks |
| Cloudflare Turnstile | Reduce automated registration abuse |

Public visitors can retrieve the animal catalogue,
active population and aggregate statistics.

Private contribution history is not publicly readable.

Ordinary visitors cannot directly insert, update,
delete or truncate resident records.

### Global Synchronization

The frontend retrieves the authoritative resident
population from PostgreSQL.

Supabase Realtime notifications trigger additional
population retrieval rather than directly modifying
local resident records.

The synchronization service includes:

- Initial population retrieval.
- Realtime population change notifications.
- Serialized refresh operations.
- Queued refreshes when updates overlap.
- A 30-second fallback refresh interval.
- Refreshing when the browser tab becomes visible.
- Retention of the last successful population during
  temporary connection failures.

Independent browser-local wildlife populations are
no longer used.

### Natural Arrival and Departure Animations

The population transition controller compares successive
authoritative population snapshots.

New residents receive temporary visual arrival timestamps.

Removed residents enter a bounded visual departure
collection without remaining active database residents.

| Habitat | Departure effect | Duration |
|---|---|---:|
| City | Movement and pixel dissolution | 3 seconds |
| Mountains | Movement and pixel dissolution | 3 seconds |
| Desert | Movement and pixel dissolution | 3 seconds |
| Coastline | Movement and pixel dissolution | 3 seconds |
| Ocean | Underwater descent and dissolution | 4 seconds |
| Sky | Upward flight and dissolution | 4 seconds |

The renderer uses ordered Bayer dithering to preserve
the indexed-colour pixel-art aesthetic.

The database creation timestamp remains unchanged.

Temporary visual effects do not influence population
capacity, historical contribution records or eligibility.

Reduced-motion preferences suppress elaborate transitions.

### Global Ecosystem Statistics

The Wildlife interface displays:

- Active residents out of 20.
- Lifetime contributions.
- Currently represented species.
- All 27 discoverable animal types.
- Latest arrival.
- Population synchronization status.

Statistics are supplied by the protected database
statistics function.

Lifetime contributions continue increasing after
the active population reaches capacity.

### Backend Integration Modules

| File | Responsibility |
|---|---|
| src/services/supabase.ts | Supabase client configuration |
| src/services/planet-residents.ts | Population and statistics retrieval |
| src/services/planet-sync.ts | Shared population synchronization |
| src/services/visitor-identity.ts | Anonymous authentication and eligibility |
| src/services/turnstile.ts | Security verification lifecycle |
| src/services/planet-contributions.ts | Protected contribution requests |
| src/planet-art/resident-transitions.js | Arrival and departure tracking |
| src/planet-art/resident-transitions.d.ts | Transition type declarations |
| src/planet-art/wildlife.js | Resident artwork and transition rendering |

### Database Migrations

The database implementation is preserved in
the supabase/migrations directory.

| Migration | Purpose |
|---|---|
| 001_wildlife_schema.sql | Tables and constraints |
| 002_contribution_functions.sql | Contribution functions |
| 003_database_security.sql | RLS and permissions |
| 004_realtime_population.sql | Population publication |
| 005_habitat_enforcement.sql | Server-side arrival placement |

See supabase/README.md
for configuration and migration details.

These are baseline migrations for a new database.
They must not be reapplied blindly to the existing
production database.

### Environment Configuration

The frontend requires three public configuration values:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_TURNSTILE_SITE_KEY=
```

Local configuration belongs in .env.local.

Privileged Supabase keys, database passwords and
Turnstile secret keys must remain outside the frontend
and version control.

### Recorded Verification

| Verification | Result |
|---|---|
| Habitat configuration | 31/31 checks passed |
| Database security audit | 15/15 checks passed |
| Sequential population limit | Tested |
| Sequential FIFO replacement | Tested |
| Duplicate contribution rejection | Tested |
| Historical contribution preservation | Tested |
| Concurrent advisory locking | Verified |
| Concurrent rollback contribution test | Verified |
| Turnstile browser verification | Verified |
| Anonymous visitor authentication | Verified |
| First permanent contribution | Verified |
| Returning contributor recognition | User verified |
| Independent browser population retrieval | User verified |
| Persistence after browser refresh | User verified |

Fresh database migration replay and concurrent
committed contributions at full capacity remain
outstanding verification activities.

### Development Status

The shared wildlife implementation has been developed
on the feature/shared-wildlife branch.

Production deployment requires the GitHub Actions
environment configuration and final deployment checks.

Mobile refinement, professional portfolio content,
performance optimization and formal versioned release
remain separate development milestones.

<!-- SHARED-ECOSYSTEM-END -->

---

## Author

Kevin Law

GitHub: https://github.com/0xkvyk

Repository: https://github.com/0xkvyk/planet-portfolio
