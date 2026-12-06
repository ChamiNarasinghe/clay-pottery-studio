import type { MeshPhysicalMaterialParameters } from 'three'

import type { PotteryMaterial } from '../types/pottery'

export const ceramicMaterials: Record<PotteryMaterial, MeshPhysicalMaterialParameters> = {
  matte: {
    roughness: 0.72,
    metalness: 0,
    clearcoat: 0.08,
    clearcoatRoughness: 0.85,
    specularIntensity: 0.35,
  },

  glazed: {
    roughness: 0.23,
    metalness: 0,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
    specularIntensity: 0.85,
    ior: 1.46,
  },

  natural: {
    roughness: 0.96,
    metalness: 0,
    clearcoat: 0,
    clearcoatRoughness: 1,
    specularIntensity: 0.18,
  },
}
