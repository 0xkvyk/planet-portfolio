import {
  CAT_STRETCH_DURATION
} from './cat-stretch.js'

export function catStretchClock(id, age, reduced = false) {
  const seconds = Number.isFinite(age)
    ? Math.max(0, age)
    : 0

  const duration = CAT_STRETCH_DURATION / 1000

  const seed = Math.abs(
    Math.trunc(Number(id) || 0)
  )

  const firstStretch = 25 + seed % 21
  const walkingDuration = 35 + seed % 21

  const idle = {
    active: false,
    elapsed: 0,
    travelTime: seconds
  }

  if (reduced || seconds < firstStretch) {
    return idle
  }

  const cycleDuration = walkingDuration + duration

  const elapsed = seconds - firstStretch

  const completedCycles = Math.floor(
    elapsed / cycleDuration
  )

  const cycleTime =
    elapsed - completedCycles * cycleDuration

  const stretching = cycleTime < duration

  // Remove time spent stretching from the movement clock.
  // The animal therefore resumes from its previous location.
  const pausedTime =
    completedCycles * duration +
    Math.min(cycleTime, duration)

  return {
    active: stretching,
    elapsed: stretching ? cycleTime * 1000 : 0,
    travelTime: seconds - pausedTime
  }
}
