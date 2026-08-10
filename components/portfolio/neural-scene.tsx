'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, OrbitControls, Points, PointMaterial } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function Network() {
  const group = useRef<THREE.Group>(null)
  const nodes = useMemo(() => Array.from({ length: 34 }, (_, i) => {
    const a = (i / 34) * Math.PI * 2
    const r = 1.4 + (i % 5) * .34
    return new THREE.Vector3(Math.cos(a) * r, (i % 7 - 3) * .28, Math.sin(a) * r)
  }), [])
  const links = useMemo(() => nodes.slice(0, 16).map((n, i) => [n, nodes[(i * 3 + 7) % nodes.length]] as [THREE.Vector3, THREE.Vector3]), [nodes])
  useFrame((state, delta) => { if (group.current) { group.current.rotation.y += delta * .045; group.current.rotation.x = Math.sin(state.clock.elapsedTime * .15) * .08 } })
  return <group ref={group}>
    <mesh><icosahedronGeometry args={[1.12, 2]} /><meshBasicMaterial color="#a88bff" wireframe transparent opacity={.32} /></mesh>
    {links.map((points, i) => <Line key={i} points={points} color={i % 3 ? '#52e6ff' : '#a88bff'} transparent opacity={.34} lineWidth={.6} />)}
    <Points positions={Float32Array.from(nodes.flatMap(n => n.toArray()))} stride={3}><PointMaterial transparent color="#52e6ff" size={.065} sizeAttenuation depthWrite={false} /></Points>
  </group>
}

function Dust() {
  const positions = useMemo(() => Float32Array.from({ length: 900 }, () => (Math.random() - .5) * 12), [])
  return <Points positions={positions} stride={3}><PointMaterial transparent color="#52e6ff" size={.018} sizeAttenuation depthWrite={false} opacity={.55} /></Points>
}

export function NeuralScene() { return <div aria-hidden="true" className="absolute inset-0"><Canvas camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.5]}><color attach="background" args={['#070b16']} /><ambientLight intensity={.5} /><Float speed={.7} rotationIntensity={.12} floatIntensity={.25}><Network /></Float><Dust /><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={.18} /></Canvas></div> }
