'use client';

import dynamic from 'next/dynamic';
import CarControlsUI from '../../components/CarControlsUI';

// Disable SSR for 3D
const Scene = dynamic(() => import('../../components/Scene'), {
  ssr: false,
});

export default function Home() {
  return (
    <main style={{ height: '100vh', position: 'relative' }}>
      <Scene />
      <CarControlsUI />
    </main>
  );
}
