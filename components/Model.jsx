'use client';

import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef, Suspense } from 'react';
import { ErrorBoundary } from './ErrorBoundary';

function ModelContent() {
  const ref = useRef();
  const { scene } = useGLTF('/models/robot.glb');

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.004;
    }
  });

  return <primitive ref={ref} object={scene} scale={1.5} position={[0, -1, 0]} />;
}

function PlaceholderModel() {
  const ref = useRef();

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.004;
    }
  });

  return (
    <group ref={ref} position={[0, -1, 0]}>
      <mesh>
        <boxGeometry args={[1, 1.5, 1]} />
        <meshStandardMaterial color="#4a90e2" />
      </mesh>
      <mesh position={[0, 0.75, 0]}>
        <boxGeometry args={[28, 0.8, 0.8]} />
        <meshStandardMaterial color="#2c5aa0" />
      </mesh>
      <mesh position={[0, 2.75, 2]}>
        <boxGeometry args={[18, 0.8, 2.8]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
    </group>
  );
}

export default function Model() {
  return (
    <ErrorBoundary fallback={<PlaceholderModel />}>
      <Suspense fallback={<PlaceholderModel />}>
        <ModelContent />
      </Suspense>
    </ErrorBoundary>
  );
}
