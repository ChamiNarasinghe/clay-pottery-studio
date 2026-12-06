import { usePotteryStore } from '../store/use-pottery-store'

const lightingPresets = {
  studio: {
    ambient: 0.7,
    key: 2.4,
    fill: 1.1,
    rim: 0.8,
    color: '#FFF4E5',
  },
  warm: {
    ambient: 0.6,
    key: 2.8,
    fill: 0.8,
    rim: 0.6,
    color: '#FFD1A0',
  },
  soft: {
    ambient: 1.0,
    key: 1.6,
    fill: 1.4,
    rim: 0.7,
    color: '#FFF9F0',
  },
}

export function StudioLighting() {
  const lighting = usePotteryStore((state) => state.design.lighting)

  const preset = lightingPresets[lighting]

  return (
    <>
      <ambientLight intensity={preset.ambient} />

      <hemisphereLight args={['#FFF8EE', '#B5A18A', 0.6]} />

      <directionalLight position={[4, 7, 5]} intensity={preset.key} color={preset.color} />

      <directionalLight position={[-5, 3, 4]} intensity={preset.fill} color="#FFF9F2" />

      <directionalLight position={[0, 5, -5]} intensity={preset.rim} color="#FFFFFF" />
    </>
  )
}
