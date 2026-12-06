import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { shapePresets } from '../presets/shapes'
import type {
  LightingPreset,
  PotteryDesign,
  PotteryDimensions,
  PotteryMaterial,
  PotteryShape,
} from '../types/pottery'

interface PotteryStore {
  design: PotteryDesign
  autoRotate: boolean

  setShape: (shape: PotteryShape) => void
  setDimension: (key: keyof PotteryDimensions, value: number) => void
  setColor: (color: string) => void
  setMaterial: (material: PotteryMaterial) => void
  setLighting: (lighting: LightingPreset) => void
  toggleAutoRotate: () => void
  resetDesign: () => void
}

const createDefaultDesign = (): PotteryDesign => ({
  shape: 'vase',
  dimensions: { ...shapePresets[0].dimensions },
  color: '#A66B50',
  material: 'matte',
  lighting: 'studio',
})

export const usePotteryStore = create<PotteryStore>()(
  persist(
    (set) => ({
      design: createDefaultDesign(),
      autoRotate: false,

      setShape: (shape) => {
        const preset = shapePresets.find((item) => item.id === shape)

        if (!preset) return

        set((state) => ({
          design: {
            ...state.design,
            shape,
            dimensions: { ...preset.dimensions },
          },
        }))
      },

      setDimension: (key, value) =>
        set((state) => ({
          design: {
            ...state.design,
            dimensions: {
              ...state.design.dimensions,
              [key]: value,
            },
          },
        })),

      setColor: (color) =>
        set((state) => ({
          design: { ...state.design, color },
        })),

      setMaterial: (material) =>
        set((state) => ({
          design: { ...state.design, material },
        })),

      setLighting: (lighting) =>
        set((state) => ({
          design: { ...state.design, lighting },
        })),

      toggleAutoRotate: () =>
        set((state) => ({
          autoRotate: !state.autoRotate,
        })),

      resetDesign: () =>
        set({
          design: createDefaultDesign(),
          autoRotate: false,
        }),
    }),
    {
      name: 'clay-pottery-design',
      version: 1,
      partialize: (state) => ({
        design: state.design,
      }),
    },
  ),
)
