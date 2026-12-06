import { describe, expect, it } from 'vitest'

import { createExportFilename } from './create-export-filename'
import { usePotteryStore } from '../store/use-pottery-store'

const design = usePotteryStore.getState().design

describe('createExportFilename', () => {
  it('generates the default pottery filename', () => {
    expect(
      createExportFilename({
        ...design,
        shape: 'vase',
        color: '#A66B50',
        material: 'matte',
      }),
    ).toBe('clay-vase-terracotta-matte.png')
  })

  it('includes the selected shape and material', () => {
    expect(
      createExportFilename({
        ...design,
        shape: 'bowl',
        color: '#F3EEE6',
        material: 'glazed',
      }),
    ).toBe('clay-bowl-ivory-glazed.png')
  })

  it('handles multi-word colour names', () => {
    expect(
      createExportFilename({
        ...design,
        shape: 'cup',
        color: '#C28F85',
        material: 'natural',
      }),
    ).toBe('clay-cup-rose-clay-natural.png')
  })

  it('matches colours regardless of letter case', () => {
    expect(
      createExportFilename({
        ...design,
        shape: 'vase',
        color: '#a66b50',
        material: 'matte',
      }),
    ).toBe('clay-vase-terracotta-matte.png')
  })

  it('supports custom colours', () => {
    expect(
      createExportFilename({
        ...design,
        shape: 'planter',
        color: '#ABCDEF',
        material: 'matte',
      }),
    ).toBe('clay-planter-abcdef-matte.png')
  })

  it('handles empty colour values', () => {
    expect(
      createExportFilename({
        ...design,
        shape: 'bottle',
        color: '',
        material: 'natural',
      }),
    ).toBe('clay-bottle-custom-natural.png')
  })
})
