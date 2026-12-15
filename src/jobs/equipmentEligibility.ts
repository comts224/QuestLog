import { FREE_EQUIPMENT, SHOP_ITEMS, type EquipmentSlot } from '../shop/catalog'
import { STARTER_GEAR, isJobStarter, type JobId } from './starterEquipment'
import type { CharacterEquipment } from '../PixelCharacter'

/** Check both ownership and job restriction, not ownership alone. */
export function canEquipForJob(
  job: JobId | null,
  slot: EquipmentSlot,
  value: string,
  ownedIds: readonly string[],
): boolean {
  if (!job) return false
  if (isJobStarter(job, slot, value)) return true
  if (FREE_EQUIPMENT[slot].includes(value)) return true
  return SHOP_ITEMS.some(item =>
    item.id === value && item.slot === slot &&
    (item.job === null || item.job === job) && ownedIds.includes(item.id),
  )
}

/** Keep valid gear; replace stale cross-job gear with that job's own starter. */
export function gearForJob(
  job: JobId,
  current: Required<CharacterEquipment>,
  ownedIds: readonly string[],
): Required<CharacterEquipment> {
  return {
    hat: canEquipForJob(job, 'hat', current.hat, ownedIds) ? current.hat : STARTER_GEAR[job].hat,
    outfit: canEquipForJob(job, 'outfit', current.outfit, ownedIds) ? current.outfit : STARTER_GEAR[job].outfit,
    accessory: canEquipForJob(job, 'accessory', current.accessory, ownedIds) ? current.accessory : STARTER_GEAR[job].accessory,
  }
}
