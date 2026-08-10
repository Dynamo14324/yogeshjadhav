'use client';

import { Environment, Float, Line, PointMaterial, Points } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';

function createNeuralPositions(count: number) {
  return new Float32Array(
    Array.from({ length: count }, (_, index) => {
      const goldenAngle = index * 2.399963;
      const band = Math.sin(index * 0.17) * 0.55;
      const radius = 1.15 + (index % 29) / 34 + Math.sin(index * 0.07) * 0.28;
      const x = Math.cos(goldenAngle) * radius;
      const y = Math.sin(goldenAngle) * radius * 0.72 + band;
      const z = ((index % 83) - 41) / 22;
      return [x, y, z];
    }).flat(),
  );
}

function NeuralCore() {
  const group = useRef<THREE.Group>(null);
  const particles = useMemo(() => createNeuralPositions(620), []);
  const links = useMemo(
    () =>
      [
        [[-1.9, -0.1, 0], [1.85, 0.18, 0.38]],
        [[-1.1, 1.1, -0.42], [1.24, -1.05, 0.36]],
        [[-0.18, -1.45, 0.22], [0.92, 1.4, -0.18]],
        [[-1.55, -0.72, 0.5], [1.2, 0.92, -0.52]],
      ] as [number, number, number][][],
    [],
  );

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.075 + pointer.x * 0.18;
    group.current.rotation.x = pointer.y * 0.08;
    group.current.position.y = Math.sin(clock.elapsedTime * 0.55) * 0.04;
  });

  return (
    <group ref={group}>
      <Points positions={particles} stride={3} frustumCulled>
        <PointMaterial transparent color="#8ee6d1" size={0.021} sizeAttenuation depthWrite={false} opacity={0.76} />
      </Points>
      {links.map((points, index) => (
        <Line key={index} points={points} color={index % 2 ? '#8ee6d1' : '#e7b869'} transparent opacity={0.34} lineWidth={1} />
      ))}
      <Float speed={1.2} rotationIntensity={0.32} floatIntensity={0.42}>
        <mesh>
          <icosahedronGeometry args={[0.76, 3]} />
          <meshStandardMaterial color="#dbe9ea" roughness={0.19} metalness={0.75} transparent opacity={0.2} wireframe />
        </mesh>
      </Float>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.75, -0.35]}>
        <torusGeometry args={[1.75, 0.004, 8, 160]} />
        <meshBasicMaterial color="#8ee6d1" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

export default function ExperienceCanvas() {
  return (
    <div className="absolute inset-0 -z-10 opacity-95" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={[1, 1.55]}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      >
        <color attach="background" args={["#05070a"]} />
        <fog attach="fog" args={["#05070a", 4.8, 9]} />
        <ambientLight intensity={0.38} />
        <directionalLight position={[4, 4, 5]} intensity={1.55} />
        <pointLight position={[-3, -1, 2]} color="#8ee6d1" intensity={2.2} distance={6} />
        <Suspense fallback={null}>
          <NeuralCore />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
