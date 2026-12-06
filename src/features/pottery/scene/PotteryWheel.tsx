export function PotteryWheel() {
  return (
    <group>
      <mesh position={[0, -0.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2, 2, 0.24, 96]} />

        <meshStandardMaterial color="#C8B7A2" roughness={0.85} />
      </mesh>

      <mesh position={[0, -0.31, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.65, 1.75, 0.14, 96]} />

        <meshStandardMaterial color="#A9957E" roughness={0.9} />
      </mesh>
    </group>
  )
}
