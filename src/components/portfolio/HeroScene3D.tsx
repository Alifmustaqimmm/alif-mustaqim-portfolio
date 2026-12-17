'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function GeometricCore({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const pointerX = state.pointer.x * 0.25;
    const pointerY = state.pointer.y * 0.25;

    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.18;
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        pointerY,
        0.04
      );
      outerRef.current.rotation.z = THREE.MathUtils.lerp(
        outerRef.current.rotation.z,
        -pointerX,
        0.04
      );
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.28;
      innerRef.current.rotation.x += delta * 0.12;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.14;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.3}
        floatIntensity={reducedMotion ? 0 : 0.5}
      >
        {/* Outer wireframe crystal */}
        <mesh ref={outerRef} scale={2.15}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#A855F7"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Inner faceted core */}
        <mesh ref={innerRef} scale={1.15}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#18181B"
            emissive="#8B5CF6"
            emissiveIntensity={0.35}
            roughness={0.25}
            metalness={0.85}
          />
        </mesh>

        {/* Orbital ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]} scale={2.85}>
          <torusGeometry args={[1, 0.012, 16, 120]} />
          <meshBasicMaterial color="#C4B5FD" transparent opacity={0.32} />
        </mesh>
      </Float>

      {!reducedMotion && (
        <Sparkles
          count={75}
          scale={9}
          size={1.6}
          speed={0.3}
          opacity={0.55}
          color="#C4B5FD"
        />
      )}
    </group>
  );
}

export function HeroScene3D({ reducedMotion }: { reducedMotion: boolean }) {
  const dpr = useMemo<[number, number]>(() => [1, 1.75], []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
      aria-hidden="true"
    >
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 5, 5]} intensity={1.8} color="#A855F7" />
        <pointLight position={[-5, -4, 3]} intensity={1.2} color="#8B5CF6" />
        <GeometricCore reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
