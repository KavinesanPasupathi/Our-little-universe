import * as THREE from 'three';
// Procedural low-poly rose: stem, leaves, three nested petal bowls and a bud.
export default function Rose({ color = '#c8102e', scale = 1, ...props }) {
  return (
    <group scale={scale} {...props}>
      <mesh position={[0, -0.5, 0]}><cylinderGeometry args={[0.025, 0.03, 1, 5]} /><meshStandardMaterial color="#1f6b3a" /></mesh>
      <mesh position={[0.1, -0.4, 0]} rotation={[0, 0, -0.9]} scale={[1, 0.35, 1]}><sphereGeometry args={[0.13, 6, 4]} /><meshStandardMaterial color="#2c8a4e" /></mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.01 + i * 0.025, 0]} rotation={[0.1, i * 1.1, 0]} scale={1 - i * 0.27}>
          <sphereGeometry args={[0.17, 9, 5, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58]} />
          <meshStandardMaterial color={color} side={THREE.DoubleSide} flatShading emissive={color} emissiveIntensity={0.18} />
        </mesh>
      ))}
      <mesh position={[0, 0.08, 0]}><sphereGeometry args={[0.06, 6, 5]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} /></mesh>
    </group>
  );
}
