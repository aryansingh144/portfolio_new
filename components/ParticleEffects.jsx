'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ParticleSystem({ count = 2000, isDarkMode = false }) {
  const pointsRef = useRef()
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    
    return positions
  }, [count, isDarkMode])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.05
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.075
    }
  })

  return (
    <Points ref={pointsRef} positions={particlesPosition} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={isDarkMode ? "#00d4aa" : "#059669"}
        size={0.005}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  )
}

// Floating code symbols component
function FloatingCodeSymbols({ isDarkMode = false }) {
  const groupRef = useRef()
  
  const symbols = useMemo(() => {
    const codeSymbols = ['{', '}', '<', '>', '(', ')', '[', ']', ';', '=', '+', '-', '*', '/']
    return Array.from({ length: 12 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15
      ],
      scale: Math.random() * 0.3 + 0.1,
      speed: Math.random() * 0.02 + 0.01,
      symbol: codeSymbols[Math.floor(Math.random() * codeSymbols.length)],
      color: isDarkMode 
        ? ['#00d4aa', '#ff6b35', '#6366f1', '#f59e0b', '#ef4444'][Math.floor(Math.random() * 5)]
        : ['#059669', '#ea580c', '#4f46e5', '#d97706', '#dc2626'][Math.floor(Math.random() * 5)]
    }))
  }, [isDarkMode])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((symbol, i) => {
        symbol.rotation.x += symbols[i].speed
        symbol.rotation.y += symbols[i].speed * 0.5
        symbol.position.y += Math.sin(state.clock.elapsedTime + i) * 0.01
      })
    }
  })

  return (
    <group ref={groupRef}>
      {symbols.map((symbol, i) => (
        <mesh key={i} position={symbol.position} scale={symbol.scale}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial 
            color={symbol.color}
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}
    </group>
  )
}

// Main ParticleEffects component
const ParticleEffects = ({ isDarkMode = false, intensity = 'medium' }) => {
  const particleCount = intensity === 'high' ? 3000 : intensity === 'medium' ? 2000 : 1000

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.1} />
        
        {/* Particle system */}
        <ParticleSystem count={particleCount} isDarkMode={isDarkMode} />
        
        {/* Floating code symbols */}
        <FloatingCodeSymbols isDarkMode={isDarkMode} />
      </Canvas>
    </div>
  )
}

export default ParticleEffects
