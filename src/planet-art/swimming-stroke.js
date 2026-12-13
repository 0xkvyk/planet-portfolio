function smooth(value) {
  const t = Math.max(0, Math.min(1, value))
  return t * t * (3 - 2 * t)
}

function pulse(phase, start, peak, end) {
  if (phase <= start || phase >= end) return 0

  return phase < peak
    ? smooth((phase - start) / (peak - start))
    : 1 - smooth((phase - peak) / (end - peak))
}

// Anatomy and propulsion use the same swimming cycle.
export function swimmingStroke(phase) {
  const cycle = ((phase % 1) + 1) % 1

  const armPull = pulse(cycle, 0.12, 0.36, 0.78)
  const legBend = pulse(cycle, 0.12, 0.32, 0.48)
  const legKick = pulse(cycle, 0.32, 0.48, 0.67)

  const propulsion =
    pulse(cycle, 0.18, 0.36, 0.56) * 105 +
    legKick * 85

  let stage = 'glide'

  if (cycle < 0.12) {
    stage = 'reach'
  } else if (cycle < 0.24) {
    stage = 'catch'
  } else if (cycle < 0.42) {
    stage = 'pull'
  } else if (cycle < 0.62) {
    stage = 'kick'
  } else if (cycle < 0.78) {
    stage = 'recovery'
  }

  return {
    cycle,
    stage,
    armPull,
    legBend,
    legKick,
    propulsion
  }
}
