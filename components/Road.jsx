'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

export default function Road({ length = 50, width = 4 }) {
  // Road material
  const roadMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#333333',
        roughness: 0.8,
        metalness: 0.1,
      }),
    [],
  );

  // Road line material
  const lineMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffff00',
        emissive: '#ffff00',
        emissiveIntensity: 0.5,
      }),
    [],
  );

  // Grass material
  const grassMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2d5016',
        roughness: 1,
      }),
    [],
  );

  return (
    <group>
      {/* Grass on left side */}
      <mesh position={[-width / 2 - 2, 0, 0]} material={grassMaterial}>
        <boxGeometry args={[4, 0.1, length]} />
      </mesh>

      {/* Grass on right side */}
      <mesh position={[width / 2 + 2, 0, 0]} material={grassMaterial}>
        <boxGeometry args={[4, 0.1, length]} />
      </mesh>

      {/* Road surface */}
      <mesh position={[0, 0.05, 0]} material={roadMaterial}>
        <boxGeometry args={[width, 0.1, length]} />
      </mesh>

      {/* Center line - dashed */}
      {Array.from({ length: Math.floor(length / 2) }).map((_, i) => (
        <mesh key={i} position={[0, 0.06, -length / 2 + i * 2 + 1]} material={lineMaterial}>
          <boxGeometry args={[0.2, 0.02, 1]} />
        </mesh>
      ))}

      {/* Left edge line */}
      <mesh position={[-width / 2, 0.06, 0]} material={lineMaterial}>
        <boxGeometry args={[0.1, 0.02, length]} />
      </mesh>

      {/* Right edge line */}
      <mesh position={[width / 2, 0.06, 0]} material={lineMaterial}>
        <boxGeometry args={[0.1, 0.02, length]} />
      </mesh>
    </group>
  );
}
