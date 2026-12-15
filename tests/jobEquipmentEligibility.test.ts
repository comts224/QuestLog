import { describe, expect, it } from 'vitest'
import { canEquipForJob, gearForJob } from '../src/jobs/equipmentEligibility'

describe('job-specific equipment', () => {
  it('does not allow a free mage hat on a knight', () => {
    expect(canEquipForJob('knight', 'hat', 'wizard', [])).toBe(false)
    expect(canEquipForJob('mage', 'hat', 'wizard', [])).toBe(true)
  })
  it('does not allow another job paid equipment even when owned', () => {
    expect(canEquipForJob('knight', 'hat', 'arcaneHat', ['arcaneHat'])).toBe(false)
    expect(canEquipForJob('mage', 'hat', 'arcaneHat', ['arcaneHat'])).toBe(true)
  })
  it('allows common equipment after buying and free common equipment', () => {
    expect(canEquipForJob('knight', 'hat', 'crown', ['crown'])).toBe(true)
    expect(canEquipForJob('knight', 'hat', 'crown', [])).toBe(false)
    expect(canEquipForJob('knight', 'outfit', 'cape', [])).toBe(true)
  })
  it('replaces invalid saved mage hat with knight helmet without resetting valid items', () => {
    expect(gearForJob('knight', {hat:'wizard',outfit:'cape',accessory:'star'}, []))
      .toEqual({hat:'helmet',outfit:'cape',accessory:'star'})
  })
})
