import { requireSupabase } from './supabase'

export const MAX_RESIDENTS = 20

export interface PlanetResident {
  id: number
  name: string
  angle: number
  born: number
}

export interface PlanetStatistics {
  population: number
  maximum_population: number
  total_contributions: number
  unique_species: number
  latest_arrival: string | null
}

export async function fetchPlanetResidents():
  Promise<PlanetResident[]> {

  const { data, error } = await requireSupabase()
    .from('planet_residents')
    .select('id,name,angle,born')
    .order('contribution_id', { ascending: true })

  if (error) throw error

  return (data ?? []).map(row => ({
    id: row.id,
    name: row.name,
    angle: row.angle,
    born: new Date(row.born).getTime()
  }))
}

export async function fetchPlanetStatistics():
  Promise<PlanetStatistics> {

  const { data, error } = await requireSupabase()
    .rpc('get_planet_statistics')

  if (error) throw error

  return data as PlanetStatistics
}
