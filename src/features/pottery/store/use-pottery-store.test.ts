import { beforeEach, describe, expect, it } from 'vitest'

import { shapePresets } from '../presets/shapes'
import { usePotteryStore } from './use-pottery-store'

describe('pottery store', () => {
  beforeEach(() => {
    localStorage.clear()
    usePotteryStore.getState().resetDesign()
  })

  it('initializes with the default vase design', () => {
    const { design } = usePotteryStore.getState()

    expect(design.shape).toBe('vase')
    expect(design.color).toBe('#A66B50')
    expect(design.material).toBe('matte')
    expect(design.lighting).toBe('studio')
  })

  it.each(shapePresets)('applies the $name shape preset', (preset) => {
    usePotteryStore.getState().setShape(preset.id)

    const { design } = usePotteryStore.getState()

    expect(design.shape).toBe(preset.id)
    expect(design.dimensions).toEqual(preset.dimensions)
  })

  it('updates individual dimensions', () => {
    usePotteryStore.getState().setDimension('height', 3.2)

    expect(usePotteryStore.getState().design.dimensions.height).toBe(3.2)
  })

  it('updates the ceramic colour', () => {
    usePotteryStore.getState().setColor('#858B74')

    expect(usePotteryStore.getState().design.color).toBe('#858B74')
  })

  it('updates the material finish', () => {
    usePotteryStore.getState().setMaterial('glazed')

    expect(usePotteryStore.getState().design.material).toBe('glazed')
  })

  it('updates studio lighting', () => {
    usePotteryStore.getState().setLighting('warm')

    expect(usePotteryStore.getState().design.lighting).toBe('warm')
  })

  it('toggles automatic rotation', () => {
    expect(usePotteryStore.getState().autoRotate).toBe(false)

    usePotteryStore.getState().toggleAutoRotate()

    expect(usePotteryStore.getState().autoRotate).toBe(true)

    usePotteryStore.getState().toggleAutoRotate()

    expect(usePotteryStore.getState().autoRotate).toBe(false)
  })

  it('preserves colour when changing shapes', () => {
    usePotteryStore.getState().setColor('#858B74')
    usePotteryStore.getState().setShape('bowl')

    expect(usePotteryStore.getState().design.color).toBe('#858B74')
  })

  it('persists the current design', () => {
    usePotteryStore.getState().setShape('bottle')

    const saved = localStorage.getItem('clay-pottery-design')

    expect(saved).not.toBeNull()
    expect(JSON.parse(saved!).state.design.shape).toBe('bottle')
  })

  it('restores the default design', () => {
    const store = usePotteryStore.getState()

    store.setShape('bowl')
    store.setColor('#858B74')
    store.setMaterial('glazed')
    store.toggleAutoRotate()
    store.resetDesign()

    const { design, autoRotate } = usePotteryStore.getState()

    expect(design.shape).toBe('vase')
    expect(design.color).toBe('#A66B50')
    expect(design.material).toBe('matte')
    expect(autoRotate).toBe(false)
  })
})
