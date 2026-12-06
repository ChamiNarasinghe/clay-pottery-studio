import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'

import { usePotteryStore } from '../store/use-pottery-store'
import { PotteryMesh } from './PotteryMesh'
import { PotteryWheel } from './PotteryWheel'
import { StudioLighting } from './StudioLighting'
import { ExportBridge } from './ExportBridge'

export default function PotteryScene() {
  const autoRotate = usePotteryStore((state) => state.autoRotate)

  return (
    <Canvas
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
      fallback={
        <div className="flex h-full items-center justify-center p-6 text-center text-sm">
          Your browser does not support WebGL.
        </div>
      }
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
        makeDefault
        target={[0, 1.35, 0]}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={5}
        maxDistance={15}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI / 2 - 0.08}
        autoRotate={autoRotate}
        autoRotateSpeed={1.2}
      />

      <ExportBridge />
    </Canvas>
  )
}
