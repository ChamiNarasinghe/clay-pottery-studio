import { Vector2 } from 'three'

import type { PotteryDimensions, PotteryShape } from '../types/pottery'

function getRadius(t: number, shape: PotteryShape, dimensions: PotteryDimensions): number {
  const { width, neck, base, curvature } = dimensions

  const linear = base + (neck - base) * t

  let radius: number

  switch (shape) {
    case 'vase': {
      const bulge = Math.pow(Math.sin(Math.PI * t), 1.6)

      radius = linear + (width - linear) * bulge * curvature
      break
    }

    case 'bowl': {
      const curve = Math.pow(t, 0.35 + curvature * 0.65)

      radius = base + (neck - base) * curve
      radius += (width - neck) * Math.sin(Math.PI * t) * curvature
      break
    }

    case 'cup': {
      radius = linear + (width - linear) * Math.sin(Math.PI * t) * curvature
      break
    }

    case 'bottle': {
      const body = 1 - Math.pow(Math.abs(2 * t - 1), 4)
      const shoulder = 1 - Math.pow(t, 4)

      radius = linear + (width - linear) * body * shoulder * curvature
      break
    }

    case 'planter': {
      radius = linear + (width - linear) * Math.sin(Math.PI * t) * curvature
      break
    }
  }

  return Math.max(0.12, radius)
}

export function createPotteryProfile(
  shape: PotteryShape,
  dimensions: PotteryDimensions,
  segments = 80,
): Vector2[] {
  const { height } = dimensions

  const wallThickness = 0.075
  const bottomThickness = 0.09

  const points: Vector2[] = []

  // Close the underside of the vessel.
  points.push(new Vector2(0, 0))

  // Exterior wall, from bottom to rim.
  for (let index = 0; index <= segments; index++) {
    const t = index / segments

    points.push(new Vector2(getRadius(t, shape, dimensions), t * height))
  }

  // Interior wall, from rim to interior floor.
  for (let index = segments; index >= 0; index--) {
    const t = index / segments

    const y = bottomThickness + t * (height - bottomThickness)

    const radius = Math.max(0.04, getRadius(y / height, shape, dimensions) - wallThickness)

    points.push(new Vector2(radius, y))
  }

  // Close the interior floor.
  points.push(new Vector2(0, bottomThickness))

  return points
}
