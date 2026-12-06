import type { ShapePreset } from '../types/pottery'

export const shapePresets: ShapePreset[] = [
  {
    id: 'vase',
    name: 'Vase',
    description: 'Elegant and timeless',
    dimensions: {
      height: 2.6,
      width: 1.15,
      neck: 0.45,
      base: 0.65,
      curvature: 0.8,
    },
  },
  {
    id: 'bowl',
    name: 'Bowl',
    description: 'Open and organic',
    dimensions: {
      height: 0.95,
      width: 1.45,
      neck: 1.35,
      base: 0.55,
      curvature: 0.65,
    },
  },
  {
    id: 'cup',
    name: 'Cup',
    description: 'Simple everyday form',
    dimensions: {
      height: 1.4,
      width: 0.85,
      neck: 0.8,
      base: 0.65,
      curvature: 0.25,
    },
  },
  {
    id: 'bottle',
    name: 'Bottle',
    description: 'Tall and sculptural',
    dimensions: {
      height: 3,
      width: 0.95,
      neck: 0.28,
      base: 0.65,
      curvature: 0.7,
    },
  },
  {
    id: 'planter',
    name: 'Planter',
    description: 'Grounded and natural',
    dimensions: {
      height: 1.65,
      width: 1.2,
      neck: 1.1,
      base: 0.85,
      curvature: 0.35,
    },
  },
]
