import { useEffect, useMemo } from 'react'

import { createPotteryGeometry } from '../engine/create-pottery-geometry'
import { ceramicMaterials } from '../engine/materials'
import { usePotteryStore } from '../store/use-pottery-store'

export function PotteryMesh() {
  const shape = usePotteryStore((state) => state.design.shape)
  const dimensions = usePotteryStore((state) => state.design.dimensions)
  const color = usePotteryStore((state) => state.design.color)
  const material = usePotteryStore((state) => state.design.material)

  const geometry = useMemo(() => createPotteryGeometry({ shape, dimensions }), [shape, dimensions])

  useEffect(() => {
    return () => geometry.dispose()
  }, [geometry])

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshPhysicalMaterial color={color} {...ceramicMaterials[material]} />
    </mesh>
  )
}
