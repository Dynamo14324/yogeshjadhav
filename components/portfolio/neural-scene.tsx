'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, Line, OrbitControls, Points, PointMaterial, Sparkles } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const sectors = [
  { id: 'data', label: 'DATA', position: [-2.45, 0.75, 0.2] as [number, number, number], color: '#52e6ff' },
  { id: 'intelligence', label: 'INTELLIGENCE', position: [0.15, 1.6, -0.4] as [number, number, number], color: '#b39aff' },
  { id: 'ai', label: 'AI / ML', position: [2.5, 0.6, 0.1] as [number, number, number], color: '#52e6ff' },
  { id: 'engineering', label: 'ENGINEERING', position: [-1.8, -1.45, -0.2] as [number, number, number], color: '#b39aff' },
  { id: 'automation', label: 'AUTOMATION', position: [1.85, -1.45, 0.2] as [number, number, number], color: '#52e6ff' },
]

function Core() {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.12
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.28) * 0.12
  })
  return <group ref={ref}>
    <mesh><icosahedronGeometry args={[0.72, 2]} /><meshBasicMaterial color="#b39aff" wireframe transparent opacity={0.7} /></mesh>
    <mesh scale={0.58}><icosahedronGeometry args={[0.72, 2]} /><meshBasicMaterial color="#52e6ff" transparent opacity={0.12} /></mesh>
    <pointLight color="#52e6ff" intensity={4} distance={5} />
    <Html center distanceFactor={6}><div className="core-label">INTELLIGENCE CORE<span>ACTIVE / 06.24</span></div></Html>
  </group>
}

function SectorNode({ sector, index }: { sector: typeof sectors[number]; index: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { if (ref.current) ref.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 1.4 + index) * 0.08) })
  return <group position={sector.position}>
    <mesh ref={ref}><sphereGeometry args={[0.11, 16, 16]} /><meshBasicMaterial color={sector.color} /></mesh>
    <mesh scale={1.8}><ringGeometry args={[0.09, 0.11, 32]} /><meshBasicMaterial color={sector.color} transparent opacity={0.42} side={THREE.DoubleSide} /></mesh>
    <Html position={[0.18, 0.08, 0]} distanceFactor={6}><div className="sector-label" style={{ '--sector-color': sector.color } as React.CSSProperties}><i />{sector.label}</div></Html>
  </group>
}

function Scene() {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()
  const dust = useMemo(() => Float32Array.from({ length: 3300 }, () => (Math.random() - 0.5) * 12), [])
  const links = useMemo(() => sectors.map((sector) => [new THREE.Vector3(...sector.position), new THREE.Vector3(0, 0, 0)] as [THREE.Vector3, THREE.Vector3]), [])
  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.08 + Math.sin(clock.elapsedTime * 0.12) * 0.08, 0.035)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.04, 0.035)
  })
  return <group ref={group}>
    <Core />
    {links.map((points, i) => <Line key={i} points={points} color={sectors[i].color} transparent opacity={0.38} lineWidth={0.6} dashed dashSize={0.08} gapSize={0.12} />)}
    {sectors.map((sector, i) => <SectorNode key={sector.id} sector={sector} index={i} />)}
    <Points positions={dust} stride={3}><PointMaterial transparent color="#52e6ff" size={0.018} sizeAttenuation depthWrite={false} opacity={0.55} /></Points>
    <Sparkles count={80} scale={[8, 5, 5]} size={1.5} speed={0.2} color="#b39aff" opacity={0.35} />
  </group>
}

export function NeuralScene() {
  return <div aria-hidden="true" className="scene-shell"><Canvas camera={{ position: [0, 0, 6.5], fov: 38 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}><color attach="background" args={['#070b16']} /><ambientLight intensity={0.35} /><Scene /><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.08} /></Canvas></div>
}

export { sectors }
