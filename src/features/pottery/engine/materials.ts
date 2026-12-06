import type { MeshPhysicalMaterialParameters } from 'three'

import type { PotteryMaterial } from '../types/pottery'

export const ceramicMaterials: Record<PotteryMaterial, MeshPhysicalMaterialParameters> = {
  matte: {
    roughness: 0.78,
    metalness: 0,
    clearcoat: 0.05,
    clearcoatRoughness: 0.8,
  },

  glazed: {
    roughness: 0.18,
    metalness: 0,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  },

  natural: {
    roughness: 0.98,
    metalness: 0,
    clearcoat: 0,
    clearcoatRoughness: 1,
  },
}
