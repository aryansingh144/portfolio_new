'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Float } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Floating particles component
function FloatingParticles({ count = 100, isDarkMode = false }) {
  const mesh = useRef()
  const particles = useMemo(() => {
    const temp = new Array(count).fill().map(() => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      ],
      speed: Math.random() * 0.01 + 0.005,
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]
    }))
    return temp
  }, [count, isDarkMode])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.001
      mesh.current.rotation.x += 0.0005
    }
  })

  return (
    <group ref={mesh}>
      {particles.map((particle, i) => (
        <Float
          key={i}
          speed={particle.speed}
          rotationIntensity={0.1}
          floatIntensity={0.1}
        >
          <mesh position={particle.position} rotation={particle.rotation}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial 
              color={isDarkMode ? "#00d4aa" : "#059669"} 
              transparent 
              opacity={0.6}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

// Coding-themed geometric shapes component
function CodingShapes({ isDarkMode = false }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002
      groupRef.current.rotation.x += 0.001
    }
  })

  return (
    <group ref={groupRef}>
      {/* Terminal window shape */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
        <mesh position={[-3, 2, -5]}>
          <boxGeometry args={[1.2, 0.8, 0.1]} />
          <meshBasicMaterial 
            color={isDarkMode ? "#00d4aa" : "#059669"} 
            wireframe 
            transparent 
            opacity={0.4}
          />
        </mesh>
      </Float>
      
      {/* Code bracket shape */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
        <mesh position={[3, -1, -3]}>
          <torusGeometry args={[0.3, 0.1, 8, 16, Math.PI]} />
          <meshBasicMaterial 
            color={isDarkMode ? "#ff6b35" : "#ea580c"} 
            wireframe 
            transparent 
            opacity={0.4}
          />
        </mesh>
      </Float>
      
      {/* Binary code representation */}
      <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.1}>
        <mesh position={[0, 3, -7]}>
          <boxGeometry args={[0.2, 0.8, 0.2]} />
          <meshBasicMaterial 
            color={isDarkMode ? "#6366f1" : "#4f46e5"} 
            wireframe 
            transparent 
            opacity={0.3}
          />
        </mesh>
      </Float>
      
      {/* Additional coding elements */}
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
        <mesh position={[-2, -2, -4]}>
          <cylinderGeometry args={[0.2, 0.2, 0.6, 6]} />
          <meshBasicMaterial 
            color={isDarkMode ? "#f59e0b" : "#d97706"} 
            wireframe 
            transparent 
            opacity={0.3}
          />
        </mesh>
      </Float>
    </group>
  )
}

// Main 3D Background component
const ThreeBackground = ({ isDarkMode = false, intensity = 0.3 }) => {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={intensity} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        
        {/* Stars background */}
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1}
        />
        
        {/* Floating particles */}
        <FloatingParticles count={50} isDarkMode={isDarkMode} />
        
        {/* Coding-themed shapes */}
        <CodingShapes isDarkMode={isDarkMode} />
        
        {/* Subtle orbit controls for interactivity */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
