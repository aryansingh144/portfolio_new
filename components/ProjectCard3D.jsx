'use client'

import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Float, useTexture } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'

// 3D Card component with coding theme
function Card3D({ project, isDarkMode, onHover, onLeave }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  
  // Get coding-themed colors based on project type
  const getProjectColor = (title) => {
    if (title.toLowerCase().includes('drone')) {
      return isDarkMode ? "#00d4aa" : "#00a085" // Terminal green
    } else if (title.toLowerCase().includes('unity')) {
      return isDarkMode ? "#ff6b35" : "#e55a2b" // Orange
    } else if (title.toLowerCase().includes('pdf')) {
      return isDarkMode ? "#6366f1" : "#4f46e5" // Indigo
    } else {
      return isDarkMode ? "#f59e0b" : "#d97706" // Amber
    }
  }
  
  useFrame((state) => {
    if (meshRef.current) {
      // Subtle rotation animation
      meshRef.current.rotation.y += 0.005
      
      // Hover effect
      if (hovered) {
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -0.1, 0.1)
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0.2, 0.1)
        meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, 0.5, 0.1)
      } else {
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, 0.1)
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, 0.1)
        meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, 0, 0.1)
      }
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <group
        ref={meshRef}
        onPointerOver={() => {
          setHovered(true)
          onHover()
        }}
        onPointerOut={() => {
          setHovered(false)
          onLeave()
        }}
      >
        {/* Main card with coding theme */}
        <mesh>
          <boxGeometry args={[2, 2.5, 0.1]} />
          <meshStandardMaterial 
            color={getProjectColor(project.title)}
            metalness={0.3}
            roughness={0.4}
            transparent
            opacity={0.9}
          />
        </mesh>
        
        {/* Code-like border/frame */}
        <mesh position={[0, 0, -0.06]}>
          <boxGeometry args={[2.1, 2.6, 0.02]} />
          <meshStandardMaterial 
            color={isDarkMode ? "#1f2937" : "#f3f4f6"}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        
        {/* Terminal-style glow effect */}
        {hovered && (
          <mesh position={[0, 0, 0.1]}>
            <boxGeometry args={[2.2, 2.7, 0.01]} />
            <meshBasicMaterial 
              color="#00d4aa"
              transparent
              opacity={0.4}
            />
          </mesh>
        )}
        
        {/* Code brackets decoration */}
        <Text
          position={[-0.8, 1.2, 0.2]}
          fontSize={0.2}
          color={isDarkMode ? "#00d4aa" : "#059669"}
          anchorX="center"
          anchorY="middle"
        >
          {'{'}
        </Text>
        <Text
          position={[0.8, 1.2, 0.2]}
          fontSize={0.2}
          color={isDarkMode ? "#00d4aa" : "#059669"}
          anchorX="center"
          anchorY="middle"
        >
          {'}'}
        </Text>
        
        {/* Project title */}
        <Text
          position={[0, 0, 0]}
          fontSize={0.12}
          color={isDarkMode ? "#ffffff" : "#000000"}
          anchorX="center"
          anchorY="middle"
        >
          {project.title}
        </Text>
        
        {/* Project description */}
        <Text
          position={[0, 0, 0]}
          fontSize={0.06}
          color={isDarkMode ? "#d1d5db" : "#6b7280"}
          anchorX="center"
          anchorY="middle"
          maxWidth={1.8}
          textAlign="center"
        >
          {project.description}
        </Text>
        
        {/* Code line decoration */}
        <mesh position={[0, -0.8, 0.2]}>
          <planeGeometry args={[1.5, 0.02]} />
          <meshBasicMaterial 
            color={isDarkMode ? "#00d4aa" : "#059669"}
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>
    </Float>
  )
}

// Main ProjectCard3D component
const ProjectCard3D = ({ project, isDarkMode, index }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="w-full h-96 relative"
    >
      <Canvas
        camera={{ position: [0, 0, 3], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, -5, -5]} intensity={0.3} />
        
        <Card3D 
          project={project} 
          isDarkMode={isDarkMode}
          onHover={() => setIsHovered(true)}
          onLeave={() => setIsHovered(false)}
        />
      </Canvas>
      
      {/* Overlay with link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex items-center justify-center z-10"
      >
        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white dark:bg-gray-800 text-black dark:text-white px-6 py-3 rounded-full shadow-lg border border-gray-200 dark:border-gray-600 flex items-center gap-2 font-semibold"
        >
          View Project
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </motion.a>
      </motion.div>
    </motion.div>
  )
}

export default ProjectCard3D
