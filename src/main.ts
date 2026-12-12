import './style.css'
import { catalogue, resolveAnimal, arrivalAngle, type Resident } from './planet-art/wildlife.js'
import { frame, deg, W, H } from './planet-art/scene.js'
import { PAL } from './planet-art/engine.js'

const canvas = document.querySelector<HTMLCanvasElement>('#planet')!
const region = document.querySelector<HTMLParagraphElement>('#region')!
const ctx = canvas.getContext('2d')
if (!ctx) throw new Error('Canvas is unavailable')

canvas.width = W
canvas.height = H
const image = ctx.createImageData(W, H)
const regions = ['City · About', 'Alps · Certifications', 'Ocean · Projects', 'Desert · Blog']
let angle = 31

let swimHeadLeft = false

const residentsKey = 'planet:residents:v2'
const welcomeKey = 'planet:welcomed:v2'
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const form = document.querySelector<HTMLFormElement>('#animal-form')!
const input = document.querySelector<HTMLInputElement>('#animal-name')!
const status = document.querySelector<HTMLParagraphElement>('#animal-status')!
const list = document.querySelector<HTMLDataListElement>('#animal-list')!
const openAnimal = document.querySelector<HTMLButtonElement>('#open-animal')!
function readLocal(key: string) { try { return localStorage.getItem(key) } catch { return null } }
function saveLocal(key: string, value: string) { try { localStorage.setItem(key, value) } catch { /* Session still works. */ } }
function loadResidents(): Resident[] {
  try {
    const data: unknown = JSON.parse(readLocal(residentsKey) ?? '[]')
    if (!Array.isArray(data)) return []

    return data.filter((r): r is Resident =>
      r &&
      typeof r.name === 'string' &&
      Number.isFinite(r.id) &&
      Number.isFinite(r.angle) &&
      Number.isFinite(r.born) &&
      resolveAnimal(r.name)?.[0] === r.name
    ).slice(-50)
  } catch {
    return []
  }
}

const residents = loadResidents()

let lastDraw = 0

function draw() {
  lastDraw = performance.now()
  const pixels = frame(deg(angle), { t: angle / 24, swimHeadLeft, residents, now: Date.now(), reduced }).d
  for (let i = 0; i < pixels.length; i++) {
    const colour = PAL[pixels[i]!] ?? PAL[0]!
    const offset = i * 4
    image.data[offset] = colour[0]!
    image.data[offset + 1] = colour[1]!
    image.data[offset + 2] = colour[2]!
    image.data[offset + 3] = 255
  }
  ctx!.putImageData(image, 0, 0)
  const label = regions[Math.floor(angle / 90)]!
  if (region.textContent !== label) region.textContent = label
}

function go(next: number, direction = 0) {
  if (direction !== 0) swimHeadLeft = direction  < 0
  angle = ((next % 360) + 360) % 360
  draw()
}

const leftKeys = ['ArrowLeft', 'KeyA']
const rightKeys = ['ArrowRight', 'KeyD']
const movementKeys = new Set([...leftKeys, ...rightKeys])
const held = new Set<string>()
let animation = 0
let previous = 0

function move(now: number) {
  animation = 0
  if (!held.size) return

  const seconds = previous ? Math.min((now - previous) / 1000, 0.08) : 1 / 60
  previous = now
  const left = leftKeys.some((key) => held.has(key))
  const right = rightKeys.some((key) => held.has(key))
  const direction = Number(right) - Number(left)

  if (direction) go(angle + direction * 65 * seconds, direction)
  animation = requestAnimationFrame(move)
}

function stopMoving() {
  held.clear()
  cancelAnimationFrame(animation)
  animation = 0
  previous = 0
}

window.addEventListener('keydown', (event) => {
  if (!movementKeys.has(event.code) || event.isComposing) return
  if (event.altKey || event.ctrlKey || event.metaKey) return
  if (event.target instanceof HTMLElement &&
      (event.target.isContentEditable || event.target.closest('input, textarea, select'))) return

  event.preventDefault()
  held.add(event.code)
  if (!animation) animation = requestAnimationFrame(move)
})

window.addEventListener('keyup', (event) => {
  if (!movementKeys.has(event.code)) return
  held.delete(event.code)
  if (!held.size) stopMoving()
})

window.addEventListener('blur', stopMoving)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopMoving()
})

document.querySelector('#left')!.addEventListener('click', () => go(angle - 3, -1))
document.querySelector('#right')!.addEventListener('click', () => go(angle + 3, 1))
document.querySelectorAll<HTMLButtonElement>('[data-angle]').forEach((button) => {
  button.addEventListener('click', () => go(Number(button.dataset.angle)))
})
draw()

for (const [name] of catalogue) {
  const option = document.createElement('option')
  option.value = name
  list.append(option)
}
form.hidden = readLocal(welcomeKey) === '1'
function closeAnimalPrompt() {
  form.hidden = true
  saveLocal(welcomeKey, '1')
  openAnimal.focus()
}
openAnimal.addEventListener('click', () => { form.hidden = false; input.focus() })
document.querySelector('#skip-animal')!.addEventListener('click', closeAnimalPrompt)
form.addEventListener('submit', (event) => {
  event.preventDefault()
  const row = resolveAnimal(input.value)
  if (!row) { status.textContent = 'Choose a creature from the suggestions.'; return }
  const id = (residents[residents.length - 1]?.id ?? 0) + 1
  const target = arrivalAngle(row, angle)
  residents.push({ name: row[0], id, angle: target, born: Date.now() })
  if (residents.length > 50) residents.shift()
  saveLocal(residentsKey, JSON.stringify(residents))
  input.value = ''
  closeAnimalPrompt()
  status.textContent = `Your ${row[0]} joined the planet. ${residents.length} of 50 residents.`
  go(target)
})
if (!reduced) window.setInterval(() => {
  if (residents.length && !document.hidden && performance.now() - lastDraw >= 100) draw()
}, 125)

status.textContent = `${residents.length} of 50 residents.`
