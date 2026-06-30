'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Car from './Car';
import Road from './Road';
import Village from './Village';
import Lights from './Lights';
import PhysicsWorld from './PhysicsWorld';
import PhysicsGround from './PhysicsGround';

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 5, 12], fov: 60 }} style={{ height: '100vh' }}>
      <Lights />
      <PhysicsWorld>
        <PhysicsGround position={[0, 0, 0]} />
        <Road length={50} width={4} />
        <Village />
        <Car position={[0, 0.3, -10]} />
      </PhysicsWorld>
      <OrbitControls enableZoom={true} minDistance={2} maxDistance={120} zoomSpeed={1.6} />
    </Canvas>
  );
}
