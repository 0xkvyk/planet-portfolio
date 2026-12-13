export const W: number
export const H: number
export function deg(degrees: number): number
import type { Resident } from './wildlife.js'
export function frame(angle: number, options?: { t?: number; swimHeadLeft?: boolean; characterMoving?: boolean; characterFrame?: number; houseDoor?: number; characterInside?: boolean; houseEntryOffset?: number; houseEntryProgress?: number; mountainActive?: boolean; mountainProgress?: number; boatLadder?: number; boatBoarding?: boolean; boatOnDeck?: boolean; boatProgress?: number; boatCabinState?: string; boatCabinProgress?: number; boatJumping?: boolean; boatJumpProgress?: number; fossilActive?: boolean; fossilProgress?: number; fossilExcavation?: number; fossilState?: string; chamberOpening?: number; chamberRope?: number; chamberDescent?: number
    ; restorationProgress?: number
    ; restoredSand?: {
        angle: number
        born: number
      } | null;
    landedCanopy?: {
      angle: number;
      born: number
    } | null; mountainDescending?: boolean; mountainAtSummit?: boolean; houseTransition?: boolean; houseExiting?: boolean; houseReaching?: boolean; residents?: Resident[]; now?: number; reduced?: boolean }): { d: Uint8Array }
