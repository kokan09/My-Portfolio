'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 3000 }) {
  const mesh = useRef()
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#6c63ff'),
      new THREE.Color('#00d4ff'),
      new THREE.Color('#ff6584'),
      new THREE.Color('#a78bfa'),
    ]
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      const c = palette[Math.floor(Math.random() * palette.length)]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    return { positions, colors }
  }, [count])

  useFrame((state) => {
    mesh.current.rotation.y = state.clock.elapsedTime * 0.04
    mesh.current.rotation.x = state.clock.elapsedTime * 0.02
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  )
}

function FloatingSphere({ position, color, scale = 1 }) {
  const mesh = useRef()
  useFrame((state) => {
    mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.3
    mesh.current.rotation.x = state.clock.elapsedTime * 0.2
    mesh.current.rotation.z = state.clock.elapsedTime * 0.1
  })
  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color={color} wireframe transparent opacity={0.15} />
    </mesh>
  )
}

export default function ThreeBackground() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#6c63ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
        <Particles />
        <FloatingSphere position={[-4, 2, -3]} color="#6c63ff" scale={1.5} />
        <FloatingSphere position={[4, -2, -4]} color="#00d4ff" scale={2} />
        <FloatingSphere position={[0, 3, -5]} color="#ff6584" scale={1} />
      </Canvas>
    </div>
  )
}
