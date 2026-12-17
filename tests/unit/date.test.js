import { describe, it, expect } from 'vitest'
import { getWeekBounds, toISODate } from '../../src/utils/date.js'

// new Date(année, mois 0-indexé, jour) : 10 = novembre, 11 = décembre
describe('getWeekBounds', () => {
  it('mercredi → lundi..dimanche de la sem', () => {
    expect(getWeekBounds(new Date(2026, 10, 18))).toEqual({ start: '2026-11-16', end: '2026-11-22' })
  })

  it('lundi → lui-même en start', () => {
    expect(getWeekBounds(new Date(2026, 10, 16))).toEqual({ start: '2026-11-16', end: '2026-11-22' })
  })

  // piège : getDay() = 0 le dimanche
  it('dimanche → reste dans la sem qui finit ce jour', () => {
    expect(getWeekBounds(new Date(2026, 10, 22))).toEqual({ start: '2026-11-16', end: '2026-11-22' })
  })

  it('sem à cheval sur 2 mois', () => {
    expect(getWeekBounds(new Date(2026, 11, 2))).toEqual({ start: '2026-11-30', end: '2026-12-06' })
  })

  it('sem à cheval sur 2 années', () => {
    expect(getWeekBounds(new Date(2026, 11, 31))).toEqual({ start: '2026-12-28', end: '2027-01-03' })
  })
})

describe('toISODate', () => {
  it('ajoute un 0 devant le mois et le jour', () => {
    expect(toISODate(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})
