import { describe, it, expect } from 'vitest'
import { parseMeasure } from '../../src/utils/measure.js'

describe('parseMeasure', () => {
  // it.each : 1 test par ligne [entrée, résultat attendu]
  it.each([
    ['200g', { quantity: 200, unit: 'g' }],
    ['1 1/2 cups', { quantity: 1.5, unit: 'cups' }], // entier + fraction additionnés
    ['½ tsp', { quantity: 0.5, unit: 'tsp' }], // fraction unicode
    ['2,5 kg', { quantity: 2.5, unit: 'kg' }], // virgule → point
    ['Pinch', { quantity: null, unit: 'Pinch' }], // pas de qté chiffrée
    ['', { quantity: null, unit: '' }],
  ])('%s', (input, expected) => {
    // toEqual : compare le contenu de l'objet (pas la référence)
    expect(parseMeasure(input)).toEqual(expected)
  })

  it('arrondit à 2 décimales', () => {
    expect(parseMeasure('1/3 cup').quantity).toBe(0.33)
  })

  it('division par 0 → garde le numérateur', () => {
    expect(parseMeasure('1/0').quantity).toBe(1)
  })

  it('sans argument → valeur par défaut', () => {
    expect(parseMeasure()).toEqual({ quantity: null, unit: '' })
  })
})
