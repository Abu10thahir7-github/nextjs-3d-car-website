'use client';

export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} castShadow />
      <directionalLight position={[-5, 5, -5]} intensity={0.3} />
      <fog attach="fog" args={['#87ceeb', 30, 50]} />
    </>
  );
}
