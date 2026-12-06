import { useRef, useState } from 'react'
import type { ComponentRef, KeyboardEvent } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { Spherical, Vector3 } from 'three'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { usePotteryStore } from '../store/use-pottery-store'
import { StudioErrorFallback } from '../components/StudioErrorFallback'
import { PotteryMesh } from './PotteryMesh'
import { PotteryWheel } from './PotteryWheel'
import { StudioLighting } from './StudioLighting'
import { ExportBridge } from './ExportBridge'

const ROTATION_STEP = Math.PI / 12
const ZOOM_FACTOR = 0.9

export default function PotteryScene() {
  const autoRotate = usePotteryStore((state) => state.autoRotate)

  const prefersReducedMotion = useReducedMotion()

  const [attempt, setAttempt] = useState(0)

  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null)

  function handleCameraKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) {
      return
    }

    const controls = controlsRef.current

    if (!controls) {
      return
    }

    const camera = controls.object

    const offset = new Vector3().subVectors(camera.position, controls.target)

    const spherical = new Spherical().setFromVector3(offset)

    switch (event.key) {
      case 'ArrowLeft':
        spherical.theta -= ROTATION_STEP
        break

      case 'ArrowRight':
        spherical.theta += ROTATION_STEP
        break

      case 'ArrowUp':
        spherical.phi -= ROTATION_STEP
        break

      case 'ArrowDown':
        spherical.phi += ROTATION_STEP
        break

      case '+':
      case '=':
        spherical.radius *= ZOOM_FACTOR
        break

      case '-':
        spherical.radius /= ZOOM_FACTOR
        break

      case 'Home':
        event.preventDefault()
        controls.reset()
        return

      default:
        return
    }

    event.preventDefault()

    spherical.phi = Math.max(
      controls.minPolarAngle,
      Math.min(controls.maxPolarAngle, spherical.phi),
    )

    spherical.radius = Math.max(
      controls.minDistance,
      Math.min(controls.maxDistance, spherical.radius),
    )

    offset.setFromSpherical(spherical)

    camera.position.copy(controls.target).add(offset)

    controls.update()
  }

  return (
    <div
      role="group"
      aria-label="Interactive 3D pottery preview"
      aria-describedby="studio-keyboard-instructions"
      tabIndex={0}
      onKeyDown={handleCameraKeyDown}
      className="relative h-full w-full focus-visible:outline-offset-[-4px]"
    >
      <p id="studio-keyboard-instructions" className="sr-only">
        Use the arrow keys to rotate your creation. Press plus to zoom in, minus to zoom out, or
        Home to reset the camera. Press Tab to leave the preview.
      </p>

      <Canvas
        key={attempt}
        dpr={[1, 1.5]}
        camera={{
          position: [5.5, 4.5, 8],
          fov: 35,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: true,
        }}
        fallback={<StudioErrorFallback onRetry={() => setAttempt((previous) => previous + 1)} />}
      >
        <StudioLighting />

        <PotteryMesh />

        <PotteryWheel />

        <ContactShadows
          position={[0, -0.255, 0]}
          opacity={0.35}
          scale={9}
          blur={3}
          far={4.5}
          resolution={256}
          color="#69513E"
        />

        <OrbitControls
          ref={controlsRef}
          makeDefault
          target={[0, 1.35, 0]}
          enablePan={false}
          enableDamping={!prefersReducedMotion}
          dampingFactor={0.08}
          minDistance={5}
          maxDistance={15}
          minPolarAngle={0.25}
          maxPolarAngle={Math.PI / 2 - 0.08}
          autoRotate={autoRotate && !prefersReducedMotion}
          autoRotateSpeed={1.2}
        />

        <ExportBridge />
      </Canvas>
    </div>
  )
}
