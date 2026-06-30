'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

export default function Village() {
  // House material
  const houseMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#d4a574',
        roughness: 0.7,
        metalness: 0.1,
      }),
    [],
  );

  // Roof material
  const roofMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8b4513',
        roughness: 0.8,
      }),
    [],
  );

  // Window material (glowing)
  const windowMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffd700',
        emissive: '#ffd700',
        emissiveIntensity: 0.8,
      }),
    [],
  );

  // Door material
  const doorMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#654321',
        roughness: 0.9,
      }),
    [],
  );

  // Tree trunk material
  const trunkMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#5d4037',
        roughness: 1,
      }),
    [],
  );

  // Tree leaves material
  const leavesMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2e7d32',
        roughness: 0.8,
      }),
    [],
  );

  // Streetlight material
  const streetlightMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#424242',
        roughness: 0.3,
        metalness: 0.7,
      }),
    [],
  );

  // Light bulb material
  const bulbMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffffaa',
        emissive: '#ffffaa',
        emissiveIntensity: 1.5,
      }),
    [],
  );

  // Function to create a house
  const createHouse = (position, size = 1) => (
    <group key={`house-${position[0]}-${position[2]}`} position={position}>
      {/* House base */}
      <mesh position={[0, size * 0.5, 0]} material={houseMaterial}>
        <boxGeometry args={[size * 1.5, size, size * 1.2]} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, size * 1.2, 0]} rotation={[0, Math.PI / 4, 0]} material={roofMaterial}>
        <coneGeometry args={[size * 1.2, size * 0.6, 4]} />
      </mesh>

      {/* Windows */}
      <mesh position={[-size * 0.5, size * 0.6, size * 0.61]} material={windowMaterial}>
        <boxGeometry args={[size * 0.3, size * 0.3, 0.05]} />
      </mesh>
      <mesh position={[size * 0.5, size * 0.6, size * 0.61]} material={windowMaterial}>
        <boxGeometry args={[size * 0.3, size * 0.3, 0.05]} />
      </mesh>
      <mesh position={[0, size * 0.2, size * 0.61]} material={windowMaterial}>
        <boxGeometry args={[size * 0.3, size * 0.3, 0.05]} />
      </mesh>

      {/* Door */}
      <mesh position={[0, size * 0.2, size * 0.61]} material={doorMaterial}>
        <boxGeometry args={[size * 0.4, size * 0.6, 0.05]} />
      </mesh>
    </group>
  );

  // Function to create a tree
  const createTree = position => (
    <group key={`tree-${position[0]}-${position[2]}`} position={position}>
      {/* Trunk */}
      <mesh position={[0, 0.5, 0]} material={trunkMaterial}>
        <cylinderGeometry args={[0.2, 0.2, 1, 8]} />
      </mesh>
      {/* Leaves */}
      <mesh position={[0, 1.5, 0]} material={leavesMaterial}>
        <coneGeometry args={[0.8, 1.2, 8]} />
      </mesh>
      <mesh position={[0, 2, 0]} material={leavesMaterial}>
        <coneGeometry args={[0.6, 1, 8]} />
      </mesh>
    </group>
  );

  // Function to create a streetlight
  const createStreetlight = position => (
    <group key={`light-${position[0]}-${position[2]}`} position={position}>
      {/* Pole */}
      <mesh position={[0, 1.5, 0]} material={streetlightMaterial}>
        <cylinderGeometry args={[0.05, 0.05, 3, 8]} />
      </mesh>
      {/* Light fixture */}
      <mesh position={[0, 2.8, 0]} material={streetlightMaterial}>
        <boxGeometry args={[0.3, 0.2, 0.3]} />
      </mesh>
      {/* Bulb */}
      <mesh position={[0, 2.8, 0]} material={bulbMaterial}>
        <sphereGeometry args={[0.1, 8, 8]} />
      </mesh>
      {/* Point light */}
      <pointLight position={[0, 2.8, 0]} intensity={0.5} distance={5} color="#ffffaa" />
    </group>
  );

  return (
    <group>
      {/* Left side of road - houses */}
      {createHouse([-4, 0, -8], 0.8)}
      {createHouse([-4, 0, -4], 1)}
      {createHouse([-4, 0, 0], 0.9)}
      {createHouse([-4, 0, 4], 1.1)}
      {createHouse([-4, 0, 8], 0.85)}

      {/* Right side of road - houses */}
      {createHouse([4, 0, -8], 0.9)}
      {createHouse([4, 0, -4], 1.05)}
      {createHouse([4, 0, 0], 0.95)}
      {createHouse([4, 0, 4], 1)}
      {createHouse([4, 0, 8], 0.9)}

      {/* Trees on left side */}
      {createTree([-6, 0, -6])}
      {createTree([-6, 0, -2])}
      {createTree([-6, 0, 2])}
      {createTree([-6, 0, 6])}
      {createTree([-6, 0, 10])}

      {/* Trees on right side */}
      {createTree([6, 0, -6])}
      {createTree([6, 0, -2])}
      {createTree([6, 0, 2])}
      {createTree([6, 0, 6])}
      {createTree([6, 0, 10])}

      {/* Streetlights along the road */}
      {createStreetlight([-2, 0, -10])}
      {createStreetlight([2, 0, -10])}
      {createStreetlight([-2, 0, -5])}
      {createStreetlight([2, 0, -5])}
      {createStreetlight([-2, 0, 0])}
      {createStreetlight([2, 0, 0])}
      {createStreetlight([-2, 0, 5])}
      {createStreetlight([2, 0, 5])}
      {createStreetlight([-2, 0, 10])}
      {createStreetlight([2, 0, 10])}
    </group>
  );
}
