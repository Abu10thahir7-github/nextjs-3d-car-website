'use client';

import { Physics } from '@react-three/cannon';

export default function PhysicsWorld({ children }) {
  return (
    <Physics
      gravity={[0, -9.81, 0]}
      defaultContactMaterial={{
        friction: 0.4,
        restitution: 0.3,
      }}
    >
      {children}
    </Physics>
  );
}
