export function PotteryWheel() {
  return (
    <group>
      <mesh position={[0, -0.095, 0]} receiveShadow>
        <cylinderGeometry args={[2, 2.03, 0.19, 96]} />

        <meshStandardMaterial color="#D6C7B4" roughness={0.92} metalness={0} />
      </mesh>

      <mesh position={[0, -0.22, 0]} receiveShadow>
        <cylinderGeometry args={[1.85, 1.85, 0.06, 96]} />

        <meshStandardMaterial color="#BDAA94" roughness={0.95} metalness={0} />
      </mesh>
    </group>
  )
}
