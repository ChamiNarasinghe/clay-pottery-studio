import { LatheGeometry } from 'three'

import type { PotteryDesign } from '../types/pottery'
import { createPotteryProfile } from './create-pottery-profile'

export function createPotteryGeometry(
  design: Pick<PotteryDesign, 'shape' | 'dimensions'>,
): LatheGeometry {
  const profile = createPotteryProfile(design.shape, design.dimensions)

  const geometry = new LatheGeometry(profile, 96)

  geometry.computeBoundingBox()
  geometry.computeBoundingSphere()

  return geometry
}
