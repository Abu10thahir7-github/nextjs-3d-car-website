'use client';

import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef, Suspense, useMemo } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import * as THREE from 'three';

function HandContent({ position = [0, 0, 0] }) {
  const ref = useRef();
  const { scene } = useGLTF('/models/hand.glb');

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.004;
    }
  });

  return <primitive ref={ref} object={scene} scale={1} position={position} />;
}

function RealisticHandPlaceholder({ position = [0, 0, 0] }) {
  const ref = useRef();
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.004;
    }
  });

  // Skin-like material
  const skinMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#fdbcb4',
        roughness: 0.8,
        metalness: 0.1,
      }),
    [],
  );

  // Nail material
  const nailMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#fff5f0',
        roughness: 0.3,
        metalness: 0.05,
      }),
    [],
  );

  return (
    <group ref={groupRef} position={position} scale={0.5}>
      {/* Palm */}
      <mesh position={[0, 0, 0]} material={skinMaterial}>
        <boxGeometry args={[1.2, 0.3, 0.8]} />
      </mesh>

      {/* Thumb */}
      <group position={[-0.5, 0.1, 0.3]}>
        {/* Thumb base */}
        <mesh position={[0, 0, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.12, 0.15, 0.4, 8]} />
        </mesh>
        {/* Thumb middle */}
        <mesh position={[0, 0.25, 0]} rotation={[0, 0, -0.3]} material={skinMaterial}>
          <cylinderGeometry args={[0.1, 0.12, 0.35, 8]} />
        </mesh>
        {/* Thumb tip */}
        <mesh position={[0, 0.5, 0]} rotation={[0, 0, -0.2]} material={skinMaterial}>
          <cylinderGeometry args={[0.08, 0.1, 0.25, 8]} />
        </mesh>
        {/* Thumb nail */}
        <mesh position={[0.05, 0.65, 0]} rotation={[0, 0, -0.2]} material={nailMaterial}>
          <boxGeometry args={[0.1, 0.08, 0.05]} />
        </mesh>
      </group>

      {/* Index Finger */}
      <group position={[0.3, 0.2, 0.25]}>
        <mesh position={[0, 0, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.08, 0.1, 0.5, 8]} />
        </mesh>
        <mesh position={[0, 0.3, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.07, 0.08, 0.4, 8]} />
        </mesh>
        <mesh position={[0, 0.55, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.06, 0.07, 0.3, 8]} />
        </mesh>
        <mesh position={[0.04, 0.75, 0]} material={nailMaterial}>
          <boxGeometry args={[0.08, 0.06, 0.04]} />
        </mesh>
      </group>

      {/* Middle Finger */}
      <group position={[0, 0.2, 0.3]}>
        <mesh position={[0, 0, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.09, 0.11, 0.55, 8]} />
        </mesh>
        <mesh position={[0, 0.35, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.08, 0.09, 0.45, 8]} />
        </mesh>
        <mesh position={[0, 0.65, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.07, 0.08, 0.35, 8]} />
        </mesh>
        <mesh position={[0.04, 0.87, 0]} material={nailMaterial}>
          <boxGeometry args={[0.09, 0.07, 0.04]} />
        </mesh>
      </group>

      {/* Ring Finger */}
      <group position={[-0.3, 0.2, 0.25]}>
        <mesh position={[0, 0, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.08, 0.1, 0.5, 8]} />
        </mesh>
        <mesh position={[0, 0.3, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.07, 0.08, 0.4, 8]} />
        </mesh>
        <mesh position={[0, 0.55, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.06, 0.07, 0.3, 8]} />
        </mesh>
        <mesh position={[0.04, 0.75, 0]} material={nailMaterial}>
          <boxGeometry args={[0.08, 0.06, 0.04]} />
        </mesh>
      </group>

      {/* Pinky Finger */}
      <group position={[-0.5, 0.15, 0.2]}>
        <mesh position={[0, 0, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.06, 0.08, 0.4, 8]} />
        </mesh>
        <mesh position={[0, 0.25, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.05, 0.06, 0.3, 8]} />
        </mesh>
        <mesh position={[0, 0.45, 0]} material={skinMaterial}>
          <cylinderGeometry args={[0.04, 0.05, 0.25, 8]} />
        </mesh>
        <mesh position={[0.03, 0.62, 0]} material={nailMaterial}>
          <boxGeometry args={[0.06, 0.05, 0.03]} />
        </mesh>
      </group>

      {/* Wrist */}
      <mesh position={[0, -0.3, 0]} material={skinMaterial}>
        <cylinderGeometry args={[0.35, 0.4, 0.3, 8]} />
      </mesh>
    </group>
  );
}

export default function Hand({ position = [0, 0, 0] }) {
  return (
    <ErrorBoundary fallback={<RealisticHandPlaceholder position={position} />}>
      <Suspense fallback={<RealisticHandPlaceholder position={position} />}>
        <HandContent position={position} />
      </Suspense>
    </ErrorBoundary>
  );
}
