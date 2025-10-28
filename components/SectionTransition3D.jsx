'use client'

import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Text } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'

// 3D transition elements
function TransitionElements({ isDarkMode = false }) {
  const groupRef = useRef()
  const elementsRef = useRef([])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005
      
      elementsRef.current.forEach((element, i) => {
        if (element) {
          element.rotation.x += 0.01 + i * 0.002
          element.rotation.z += 0.005
          element.position.y += Math.sin(state.clock.elapsedTime + i) * 0.01
        }
      })
    }
  })

  const elements = [
    { position: [-2, 0, 0], color: isDarkMode ? "#60a5fa" : "#3b82f6" },
    { position: [0, 1, 0], color: isDarkMode ? "#a78bfa" : "#8b5cf6" },
    { position: [2, -1, 0], color: isDarkMode ? "#f472b6" : "#ec4899" },
    { position: [-1, -1, 1], color: isDarkMode ? "#34d399" : "#10b981" },
    { position: [1, 1, -1], color: isDarkMode ? "#fbbf24" : "#f59e0b" }
  ]

  return (
    <group ref={groupRef}>
      {elements.map((element, i) => (
        <Float
          key={i}
          speed={1 + i * 0.2}
          rotationIntensity={0.1}
          floatIntensity={0.2}
        >
          <mesh
            ref={(el) => (elementsRef.current[i] = el)}
            position={element.position}
          >
            <icosahedronGeometry args={[0.3, 0]} />
            <meshBasicMaterial 
              color={element.color}
              transparent
              opacity={0.6}
              wireframe
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

// Main SectionTransition3D component
const SectionTransition3D = ({ 
  isDarkMode = false, 
  title = "Section", 
  subtitle = "Transition",
  height = "h-32"
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`w-full ${height} relative overflow-hidden`}
    >
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 75 }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={0.6} />
          
          <TransitionElements isDarkMode={isDarkMode} />
          
          {/* Floating title */}
          <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
            <Text
              position={[0, 0, 0]}
              fontSize={0.8}
              color={isDarkMode ? "#ffffff" : "#000000"}
              anchorX="center"
              anchorY="middle"
              font="/fonts/inter.woff"
            >
              {title}
            </Text>
          </Float>
          
          {/* Floating subtitle */}
          <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2}>
            <Text
              position={[0, -1, 1.5]}
              fontSize={0.4}
              color={isDarkMode ? "#d1d5db" : "#6b7280"}
              anchorX="center"
              anchorY="middle"
            >
              {subtitle}
            </Text>
          </Float>
        </Canvas>
      </div>
      
      {/* Gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-b ${
        isDarkMode 
          ? 'from-transparent via-gray-900/20 to-transparent' 
          : 'from-transparent via-white/20 to-transparent'
      }`} />
    </motion.div>
  )
}

export default SectionTransition3D
