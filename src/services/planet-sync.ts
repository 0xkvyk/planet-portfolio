import { requireSupabase } from './supabase'

import {
  fetchPlanetResidents,
  fetchPlanetStatistics
} from './planet-residents'

import type {
  PlanetResident,
  PlanetStatistics
} from './planet-residents'

interface PlanetSnapshot {
  residents: PlanetResident[]
  statistics: PlanetStatistics
}

export function startPlanetSync(
  onUpdate: (snapshot: PlanetSnapshot) => void,
  onError: (error: unknown) => void
) {
  const client = requireSupabase()

  let stopped = false
  let refreshing = false
  let pending = false

  async function refresh() {
    if (stopped) return

    if (refreshing) {
      pending = true
      return
    }

    refreshing = true

    try {
      const [residents, statistics] = await Promise.all([
        fetchPlanetResidents(),
        fetchPlanetStatistics()
      ])

      if (!stopped) {
        onUpdate({ residents, statistics })
      }
    } catch (error) {
      if (!stopped) onError(error)
    } finally {
      refreshing = false

      if (pending && !stopped) {
        pending = false
        void refresh()
      }
    }
  }

  const channel = client
    .channel('shared-planet-population')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'planet_residents'
      },
      () => {
        void refresh()
      }
    )
    .subscribe(status => {
      if (status === 'SUBSCRIBED') {
        void refresh()
      }

      if (
        status === 'CHANNEL_ERROR' ||
        status === 'TIMED_OUT'
      ) {
        onError(new Error(
          'Population live connection interrupted.'
        ))
      }
    })

  // Retrieve the initial shared population.
  void refresh()

  // Recover missed updates if Realtime disconnects.
  const fallbackTimer = window.setInterval(() => {
    if (!document.hidden) {
      void refresh()
    }
  }, 30000)

  function resume() {
    if (!document.hidden) {
      void refresh()
    }
  }

  document.addEventListener(
    'visibilitychange',
    resume
  )

  return {
    refresh,

    stop() {
      stopped = true

      window.clearInterval(fallbackTimer)

      document.removeEventListener(
        'visibilitychange',
        resume
      )

      void client.removeChannel(channel)
    }
  }
}
