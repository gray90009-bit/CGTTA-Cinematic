'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import { useRef, Suspense } from 'react';
import * as THREE from 'three';

function Ball() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.3;
      meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.5) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshPhysicalMaterial
          color="#F5F1E8"
          roughness={0.4}
          metalness={0.1}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
          emissive="#FF4D14"
          emissiveIntensity={0.05}
        />
      </mesh>
    </Float>
  );
}

export default function FloatingBall3D() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} color="#FF4D14" />
          <directionalLight position={[-5, -5, 3]} intensity={0.6} color="#FFB800" />
          <Ball />
          <Environment preset="warehouse" />
        </Suspense>
      </Canvas>
    </div>
  );
}
