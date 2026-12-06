export type PotteryShape = 'vase' | 'bowl' | 'cup' | 'bottle' | 'planter'

export type PotteryMaterial = 'matte' | 'glazed' | 'natural'

export type LightingPreset = 'studio' | 'warm' | 'soft'

export interface PotteryDimensions {
  height: number
  width: number
  neck: number
  base: number
  curvature: number
}

export interface PotteryDesign {
  shape: PotteryShape
  dimensions: PotteryDimensions
  color: string
  material: PotteryMaterial
  lighting: LightingPreset
}

export interface ShapePreset {
  id: PotteryShape
  name: string
  description: string
  dimensions: PotteryDimensions
}
