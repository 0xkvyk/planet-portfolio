import type {
  Animal,
  Resident
} from './wildlife.js'

export interface DepartingResident extends Resident {
  departingAt: number
  departureDuration: number
}

export function departureDuration(
  habitat?: string
): number

export function createResidentTransitions(
  catalogue: readonly Animal[]
): {
  update(
    residents: readonly Resident[],
    now?: number
  ): Resident[]

  getDepartures(
    now?: number,
    reduced?: boolean
  ): DepartingResident[]
}
