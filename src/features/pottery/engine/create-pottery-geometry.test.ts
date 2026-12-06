import { describe, expect, it } from 'vitest'

import { shapePresets } from '../presets/shapes'
import { createPotteryGeometry } from './create-pottery-geometry'
import { createPotteryProfile } from './create-pottery-profile'

describe('pottery geometry', () => {
  it.each(shapePresets)('generates a valid $name mesh', (preset) => {
    const geometry = createPotteryGeometry({
      shape: preset.id,
      dimensions: preset.dimensions,
    })

    try {
      const positions = geometry.getAttribute('position')

      expect(positions.count).toBeGreaterThan(0)
      expect(geometry.index).not.toBeNull()

      expect(Array.from(positions.array).every(Number.isFinite)).toBe(true)

      expect(geometry.boundingBox?.max.y).toBeCloseTo(preset.dimensions.height)

      expect(geometry.boundingBox?.min.y).toBeCloseTo(0)
    } finally {
      geometry.dispose()
    }
  })

  it.each(shapePresets)('creates a hollow $name profile', (preset) => {
    const segments = 80

    const profile = createPotteryProfile(preset.id, preset.dimensions, segments)

    const outerRim = profile[segments + 1]
    const innerRim = profile[segments + 2]

    expect(outerRim.y).toBeCloseTo(preset.dimensions.height)

    expect(innerRim.y).toBeCloseTo(outerRim.y)
    expect(innerRim.x).toBeGreaterThan(0)
    expect(innerRim.x).toBeLessThan(outerRim.x)
  })

  it('changes geometry when height changes', () => {
    const preset = shapePresets[0]

    const geometry = createPotteryGeometry({
      shape: preset.id,
      dimensions: {
        ...preset.dimensions,
        height: 3.5,
      },
    })

    try {
      expect(geometry.boundingBox?.max.y).toBeCloseTo(3.5)
    } finally {
      geometry.dispose()
    }
  })

  it('closes the bottom and interior floor', () => {
    const preset = shapePresets[0]

    const profile = createPotteryProfile(preset.id, preset.dimensions)

    expect(profile[0].x).toBe(0)
    expect(profile[0].y).toBe(0)
    expect(profile.at(-1)?.x).toBe(0)
    expect(profile.at(-1)?.y).toBeCloseTo(0.09)
  })
})
