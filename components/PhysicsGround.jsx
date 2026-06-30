'use client';

import { usePlane } from '@react-three/cannon';

export default function PhysicsGround({ position = [0, 0, 0], rotation = [-Math.PI / 2, 0, 0] }) {
  const [ref] = usePlane(() => ({
    position: [position[0], position[1], position[2]], // At ground level
    rotation,
    material: {
      friction: 0.8,
      restitution: 0.1,
    },
    type: 'Static', // Ground doesn't move
  }));

  return (
    <mesh ref={ref} visible={false}>
      <planeGeometry args={[100, 100]} />
    </mesh>
  );
}
