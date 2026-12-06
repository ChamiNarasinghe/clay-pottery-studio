import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'

import { createStudioImage } from '../export/export-pottery-image'
import { usePotteryExport } from '../export/use-pottery-export'

export function ExportBridge() {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)
  const camera = useThree((state) => state.camera)

  const setCapture = usePotteryExport((state) => state.setCapture)

  useEffect(() => {
    setCapture(() => {
      if (gl.getContext().isContextLost()) {
        throw new Error('The 3D studio is unavailable.')
      }

      gl.render(scene, camera)

      return createStudioImage(gl.domElement)
    })

    return () => {
      setCapture(null)
    }
  }, [gl, scene, camera, setCapture])

  return null
}
