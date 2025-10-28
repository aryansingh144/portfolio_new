'use client'

import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Text, Float } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'

// 3D Project representation
function ProjectModel3D({ project, isDarkMode, onHover, onLeave }) {
  const groupRef = useRef()
  const [hovered, setHovered] = useState(false)
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01
      
      if (hovered) {
        groupRef.current.scale.x = THREE.MathUtils.lerp(groupRef.current.scale.x, 1.1, 0.1)
        groupRef.current.scale.y = THREE.MathUtils.lerp(groupRef.current.scale.y, 1.1, 0.1)
        groupRef.current.scale.z = THREE.MathUtils.lerp(groupRef.current.scale.z, 1.1, 0.1)
      } else {
        groupRef.current.scale.x = THREE.MathUtils.lerp(groupRef.current.scale.x, 1, 0.1)
        groupRef.current.scale.y = THREE.MathUtils.lerp(groupRef.current.scale.y, 1, 0.1)
        groupRef.current.scale.z = THREE.MathUtils.lerp(groupRef.current.scale.z, 1, 0.1)
      }
    }
  })

  // Different 3D shapes based on project type
  const getProjectShape = (title) => {
    if (title.toLowerCase().includes('drone')) {
      return <octahedronGeometry args={[1, 0]} />
    } else if (title.toLowerCase().includes('unity')) {
      return <tetrahedronGeometry args={[1, 0]} />
    } else if (title.toLowerCase().includes('pdf')) {
      return <boxGeometry args={[1.5, 2, 0.2]} />
    } else {
      return <icosahedronGeometry args={[1, 0]} />
    }
  }

  const getProjectColor = (title, isDarkMode) => {
    if (title.toLowerCase().includes('drone')) {
      return isDarkMode ? "#60a5fa" : "#3b82f6"
    } else if (title.toLowerCase().includes('unity')) {
      return isDarkMode ? "#a78bfa" : "#8b5cf6"
    } else if (title.toLowerCase().includes('pdf')) {
      return isDarkMode ? "#f472b6" : "#ec4899"
    } else {
      return isDarkMode ? "#34d399" : "#10b981"
    }
  }

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <group
        ref={groupRef}
        onPointerOver={() => {
          setHovered(true)
          onHover()
        }}
        onPointerOut={() => {
          setHovered(false)
          onLeave()
        }}
      >
        {/* Main project shape */}
        <mesh>
          {getProjectShape(project.title)}
          <meshStandardMaterial 
            color={getProjectColor(project.title, isDarkMode)}
            metalness={0.7}
            roughness={0.3}
            transparent
            opacity={0.8}
          />
        </mesh>
        
        {/* Wireframe overlay */}
        <mesh>
          {getProjectShape(project.title)}
          <meshBasicMaterial 
            color={isDarkMode ? "#ffffff" : "#000000"}
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
        
        {/* Hover glow effect */}
        {hovered && (
          <mesh>
            {getProjectShape(project.title)}
            <meshBasicMaterial 
              color={getProjectColor(project.title, isDarkMode)}
              transparent
              opacity={0.2}
            />
          </mesh>
        )}
        
        {/* Project title */}
        <Text
          position={[0, -2, 0]}
          fontSize={0.3}
          color={isDarkMode ? "#ffffff" : "#000000"}
          anchorX="center"
          anchorY="middle"
        >
          {project.title}
        </Text>
      </group>
    </Float>
  )
}

// Main InteractiveModel3D component
const InteractiveModel3D = ({ 
  project, 
  isDarkMode, 
  index,
  className = "w-full h-96"
}) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={className}
    >
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, -5, -5]} intensity={0.3} />
        
        <ProjectModel3D 
          project={project} 
          isDarkMode={isDarkMode}
          onHover={() => setIsHovered(true)}
          onLeave={() => setIsHovered(false)}
        />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={!isHovered}
          autoRotateSpeed={1}
        />
      </Canvas>
      
      {/* Overlay with project info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-4"
      >
        <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{project.description}</p>
        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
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

export default InteractiveModel3D
