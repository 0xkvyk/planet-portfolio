import { requireSupabase } from './supabase'

export interface ContributionResult {
  success: boolean
  reason?: string
  resident_id?: number
  animal_name?: string
  population?: number
  maximum_population?: number
  replaced_resident_id?: number | null
  replaced_animal_name?: string | null
}

export async function contributeAnimal(
  name: string,
  angle: number
): Promise<ContributionResult> {

  if (!name.trim()) {
    throw new Error('Choose an animal before contributing.')
  }

  if (!Number.isFinite(angle) || angle < 0 || angle >= 360) {
    throw new Error('Invalid animal arrival position.')
  }

  const { data, error } = await requireSupabase()
    .rpc('contribute_animal', {
      p_animal: name,
      p_angle: angle
    })

  if (error) throw error

  if (!data || typeof data.success !== 'boolean') {
    throw new Error('Invalid contribution response.')
  }

  return data as ContributionResult
}
