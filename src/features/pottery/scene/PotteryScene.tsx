import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

import { usePotteryStore } from '../store/use-pottery-store'
import { PotteryMesh } from './PotteryMesh'
import { PotteryWheel } from './PotteryWheel'
import { StudioLighting } from './StudioLighting'

export default function PotteryScene() {
  const autoRotate = usePotteryStore((state) => state.autoRotate)

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [5, 3.8, 7],
        fov: 38,
        near: 0.1,
        far: 100,
      }}
      gl={{
        antialias: true,
        alpha: false,
      }}
      fallback={
        <div className="flex h-full items-center justify-center p-6 text-center text-sm">
          Your browser does not support WebGL.
        </div>
      }
    >
      <color attach="background" args={['#E5DBCD']} />

      <StudioLighting />

      <PotteryMesh />

      <PotteryWheel />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />

        <meshStandardMaterial color="#E5DBCD" roughness={1} />
      </mesh>

      <OrbitControls
        makeDefault
        target={[0, 1.2, 0]}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={4}
        maxDistance={14}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2 - 0.03}
        autoRotate={autoRotate}
        autoRotateSpeed={1.5}
      />
    </Canvas>
  )
}
