'use client';

import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef, Suspense, useMemo, useEffect } from 'react';
import { useBox, usePlane } from '@react-three/cannon';
import { ErrorBoundary } from './ErrorBoundary';
import { useCarControls } from './useCarControls';
import * as THREE from 'three';

function CarContent({ position = [0, 0, 0] }) {
  const ref = useRef();
  const { scene } = useGLTF('/models/car.glb');
  const controls = useCarControls();

  useFrame(() => {
    if (ref.current) {
      const speed = 0.05;
      const turnSpeed = 0.03;

      // Forward/Backward movement
      if (controls.forward) {
        ref.current.position.x += Math.sin(ref.current.rotation.y) * speed;
        ref.current.position.z += Math.cos(ref.current.rotation.y) * speed;
      }
      if (controls.backward) {
        ref.current.position.x -= Math.sin(ref.current.rotation.y) * speed;
        ref.current.position.z -= Math.cos(ref.current.rotation.y) * speed;
      }

      // Left/Right turning
      if (controls.left) {
        ref.current.rotation.y += turnSpeed;
      }
      if (controls.right) {
        ref.current.rotation.y -= turnSpeed;
      }
    }
  });

  return <primitive ref={ref} object={scene} scale={1} position={position} />;
}

function CarPlaceholder({ position = [0, 0, 0] }) {
  const [carBody, carApi] = useBox(() => ({
    mass: 1200, // Car weight in kg
    position: [position[0], position[1] + 0.5, position[2]], // Slightly higher to ensure it's on ground
    args: [1.5, 0.6, 3],
    material: {
      friction: 0.8,
      restitution: 0.1,
    },
    linearDamping: 0.3, // Damping for natural deceleration
    angularDamping: 0.3, // Rotational resistance
    allowSleep: false, // Prevent car from sleeping
    fixedRotation: false, // Allow rotation
  }));

  const carRef = useRef();
  const wheel1Ref = useRef();
  const wheel2Ref = useRef();
  const wheel3Ref = useRef();
  const wheel4Ref = useRef();
  const controls = useCarControls();
  const angularVelocityRef = useRef([0, 0, 0]);
  const velocityRef = useRef([0, 0, 0]);

  // Subscribe to velocity and angular velocity changes
  useEffect(() => {
    if (carApi) {
      const unsubscribeAngular = carApi.angularVelocity.subscribe(velocity => {
        angularVelocityRef.current = velocity;
      });
      const unsubscribeVelocity = carApi.velocity.subscribe(velocity => {
        velocityRef.current = velocity;
      });
      return () => {
        unsubscribeAngular();
        unsubscribeVelocity();
      };
    }
  }, [carApi]);

  // Sync visual with physics - this runs in a separate useFrame
  useFrame(() => {
    if (carBody.current && carRef.current) {
      carRef.current.position.copy(carBody.current.position);
      carRef.current.quaternion.copy(carBody.current.quaternion);
    }
  });

  // Car body material
  const carBodyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ff4444',
        roughness: 0.4,
        metalness: 0.8,
      }),
    [],
  );

  // Window material
  const windowMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1a2e',
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.3,
      }),
    [],
  );

  // Wheel material
  const wheelMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1a1a',
        roughness: 0.9,
        metalness: 0.1,
      }),
    [],
  );

  // Tire material
  const tireMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0a0a0a',
        roughness: 1,
      }),
    [],
  );

  useFrame(() => {
    if (!carApi || !carRef.current) return;

    const maxSpeed = 10; // Maximum velocity
    const turnSpeed = 3; // Angular velocity
    let wheelRotationSpeed = 0;

    // Get current rotation to calculate forward direction
    const rotation = carRef.current.rotation.y;
    const forwardX = Math.sin(rotation);
    const forwardZ = Math.cos(rotation);

    // Calculate target velocity based on controls
    if (controls.forward) {
      const targetVelocity = [forwardX * maxSpeed, 0, forwardZ * maxSpeed];
      wheelRotationSpeed = 0.3;
      carApi.velocity.set(targetVelocity[0], targetVelocity[1], targetVelocity[2]);
    } else if (controls.backward) {
      const targetVelocity = [-forwardX * maxSpeed, 0, -forwardZ * maxSpeed];
      wheelRotationSpeed = -0.3;
      carApi.velocity.set(targetVelocity[0], targetVelocity[1], targetVelocity[2]);
    } else {
      // When no input, gradually slow down horizontal movement but keep vertical (gravity)
      const currentVel = velocityRef.current;
      carApi.velocity.set(currentVel[0] * 0.85, currentVel[1], currentVel[2] * 0.85);
    }

    // Apply angular velocity for turning (only when moving)
    if ((controls.forward || controls.backward) && controls.left) {
      carApi.angularVelocity.set(0, turnSpeed, 0);
      // Steer front wheels
      if (wheel1Ref.current) wheel1Ref.current.rotation.z = Math.PI / 6;
      if (wheel2Ref.current) wheel2Ref.current.rotation.z = -Math.PI / 6;
    } else if ((controls.forward || controls.backward) && controls.right) {
      carApi.angularVelocity.set(0, -turnSpeed, 0);
      // Steer front wheels
      if (wheel1Ref.current) wheel1Ref.current.rotation.z = -Math.PI / 6;
      if (wheel2Ref.current) wheel2Ref.current.rotation.z = Math.PI / 6;
    } else {
      // Gradually reduce angular velocity
      const currentAngular = angularVelocityRef.current;
      carApi.angularVelocity.set(
        currentAngular[0] * 0.9,
        currentAngular[1] * 0.9,
        currentAngular[2] * 0.9,
      );
      if (wheel1Ref.current) wheel1Ref.current.rotation.z *= 0.9;
      if (wheel2Ref.current) wheel2Ref.current.rotation.z *= 0.9;
    }

    // Rotate wheels when moving
    if (wheelRotationSpeed !== 0) {
      if (wheel1Ref.current) wheel1Ref.current.rotation.x += wheelRotationSpeed;
      if (wheel2Ref.current) wheel2Ref.current.rotation.x += wheelRotationSpeed;
      if (wheel3Ref.current) wheel3Ref.current.rotation.x += wheelRotationSpeed;
      if (wheel4Ref.current) wheel4Ref.current.rotation.x += wheelRotationSpeed;
    }
  });

  return (
    <group ref={carRef}>
      <mesh ref={carBody} visible={false}>
        <boxGeometry args={[1.5, 0.6, 3]} />
      </mesh>
      {/* Car Body */}
      <mesh position={[0, 0.3, 0]} material={carBodyMaterial}>
        <boxGeometry args={[1.5, 0.6, 3]} />
      </mesh>

      {/* Car Roof */}
      <mesh position={[0, 0.7, -0.3]} material={carBodyMaterial}>
        <boxGeometry args={[1.2, 0.4, 1.5]} />
      </mesh>

      {/* Windshield */}
      <mesh position={[0, 0.65, 0.5]} rotation={[0.2, 0, 0]} material={windowMaterial}>
        <boxGeometry args={[1.1, 0.3, 0.1]} />
      </mesh>

      {/* Rear Window */}
      <mesh position={[0, 0.65, -1]} rotation={[-0.2, 0, 0]} material={windowMaterial}>
        <boxGeometry args={[1.1, 0.3, 0.1]} />
      </mesh>

      {/* Front Bumper */}
      <mesh position={[0, 0.2, 1.6]} material={carBodyMaterial}>
        <boxGeometry args={[1.4, 0.3, 0.2]} />
      </mesh>

      {/* Rear Bumper */}
      <mesh position={[0, 0.2, -1.6]} material={carBodyMaterial}>
        <boxGeometry args={[1.4, 0.3, 0.2]} />
      </mesh>

      {/* Front Left Wheel */}
      <group ref={wheel1Ref} position={[-0.8, 0, 0.8]}>
        <mesh position={[0, 0, 0]} material={tireMaterial}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={wheelMaterial}>
          <cylinderGeometry args={[0.25, 0.25, 0.22, 16]} />
        </mesh>
      </group>

      {/* Front Right Wheel */}
      <group ref={wheel2Ref} position={[0.8, 0, 0.8]}>
        <mesh position={[0, 0, 0]} material={tireMaterial}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={wheelMaterial}>
          <cylinderGeometry args={[0.25, 0.25, 0.22, 16]} />
        </mesh>
      </group>

      {/* Rear Left Wheel */}
      <group ref={wheel3Ref} position={[-0.8, 0, -0.8]}>
        <mesh position={[0, 0, 0]} material={tireMaterial}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={wheelMaterial}>
          <cylinderGeometry args={[0.25, 0.25, 0.22, 16]} />
        </mesh>
      </group>

      {/* Rear Right Wheel */}
      <group ref={wheel4Ref} position={[0.8, 0, -0.8]}>
        <mesh position={[0, 0, 0]} material={tireMaterial}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={wheelMaterial}>
          <cylinderGeometry args={[0.25, 0.25, 0.22, 16]} />
        </mesh>
      </group>
    </group>
  );
}

export default function Car({ position = [0, 0, 0] }) {
  // Use placeholder directly for now since it has physics
  return <CarPlaceholder position={position} />;

  // Uncomment below to use GLB model when available
  // return (
  //   <ErrorBoundary fallback={<CarPlaceholder position={position} />}>
  //     <Suspense fallback={<CarPlaceholder position={position} />}>
  //       <CarContent position={position} />
  //     </Suspense>
  //   </ErrorBoundary>
  // );
}
