const MAX_TRANSITIONS = 20

export function departureDuration(habitat) {
  return habitat === 'water' || habitat === 'sky'
    ? 4000
    : 3000
}

export function createResidentTransitions(catalogue) {
  const habitats = new Map(catalogue)

  let initialized = false
  let previous = new Map()
  const departures = new Map()
  const arrivalTimes = new Map()

  function update(residents, now = Date.now()) {
    const incoming = new Map(
      residents.map(resident => [resident.id, resident])
    )

    const arrivals = []

    if (initialized) {
      for (const [id, resident] of previous) {
        if (!incoming.has(id)) {
          arrivalTimes.delete(id)
          const habitat = habitats.get(resident.name)

          departures.set(id, {
            ...resident,
            departingAt: now,
            departureDuration: departureDuration(habitat)
          })
        }
      }

      for (const [id, resident] of incoming) {
        if (!previous.has(id)) {
          arrivals.push(resident)
          arrivalTimes.set(id, now)
        }

        // Prevent a resident from appearing twice.
        departures.delete(id)
      }
    }

    previous = incoming
    initialized = true

    prune(now)

    // Bound temporary visual effects independently
    // of the authoritative database population.
    while (departures.size > MAX_TRANSITIONS) {
      departures.delete(departures.keys().next().value)
    }

    return arrivals
  }

  function prune(now = Date.now()) {
    for (const [id, started] of arrivalTimes) {
      if (now - started >= 800) {
        arrivalTimes.delete(id)
      }
    }

    for (const [id, resident] of departures) {
      if (
        now - resident.departingAt >=
        resident.departureDuration
      ) {
        departures.delete(id)
      }
    }
  }

  function getDepartures(now = Date.now(), reduced = false) {
    prune(now)

    if (reduced) {
      departures.clear()
      return []
    }

    return Array.from(departures.values())
  }

  function getRenderableResidents(
    residents,
    now = Date.now(),
    reduced = false
  ) {
    prune(now)

    if (reduced) {
      arrivalTimes.clear()
    }

    const active = residents.map(resident => ({
      ...resident,
      arrivingAt: arrivalTimes.get(resident.id) ?? null
    }))

    return [
      ...active,
      ...getDepartures(now, reduced)
    ]
  }

  return {
    update,
    getRenderableResidents,
    getDepartures
  }
}
