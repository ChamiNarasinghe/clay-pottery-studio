import { usePotteryStore } from '../store/use-pottery-store'

const lightingPresets = {
  studio: {
    ambient: 0.65,
    key: 2.8,
    fill: 0.8,
    color: '#FFF4E5',
  },
  warm: {
    ambient: 0.45,
    key: 3.2,
    fill: 0.5,
    color: '#FFD1A0',
  },
  soft: {
    ambient: 1.1,
    key: 1.5,
    fill: 1.2,
    color: '#FFF9F0',
  },
}

export function StudioLighting() {
  const lighting = usePotteryStore((state) => state.design.lighting)

  const preset = lightingPresets[lighting]

  return (
    <>
      <ambientLight intensity={preset.ambient} />

      <hemisphereLight args={['#FFF8EE', '#A58C76', 0.5]} />

      <directionalLight
        position={[4, 7, 5]}
        intensity={preset.key}
        color={preset.color}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-normalBias={0.025}
      />

      <directionalLight position={[-4, 3, -3]} intensity={preset.fill} color="#FFFFFF" />
    </>
  )
}
