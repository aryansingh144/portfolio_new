'use client'

import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from "framer-motion"
import send_icon from '@/assets/send-icon.png'
import right_arrow_bold from '@/assets/right-arrow-bold.png'
import right_arrow_bold_dark from '@/assets/right-arrow-bold-dark.png'
import work1 from '../assets/public/work-1.png'
import work2 from '../assets/public/unity.png'
import work3 from '../assets/public/work-3.png'
import work4 from '../assets/public/mercazo.png'
import ProjectCard3D from './ProjectCard3D'
import InteractiveModel3D from './InteractiveModel3D'

const Work = ({ isDarkMode }) => {
  const [viewMode, setViewMode] = useState('cards')
  const workData = [
    {
      title: 'Drone X',
      description: 'Web page for a drone company',
      bgImage: work1,
      link: 'https://drone-x.vercel.app/',
    },
    {
      title: 'Unity +',
      description: 'A web app for donation platform',
      bgImage: work2,
      link: 'https://elegant-centaur-3707ab.netlify.app/index.html',
    },
    {
      title: 'Talking PDF',
      description: 'Talk with your PDF',
      bgImage: work3,
      link: 'https://tailwindcss.com/docs/box-shadow',
    },
    {
      title: 'Mercazo the Shopping Hub',
      description: 'A web app for shopping hub',
      bgImage: work4,
      link: 'https://e-comm-psi-wheat.vercel.app/',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id='work'
      className='w-full px-[12%] py-10 scroll-mt-20'
    >
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className='text-center mb-2 text-lg font-Ovo'
      >
        My portfolio
      </motion.h4>

      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className='text-center text-5xl font-Ovo'
      >
        My latest work
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'
      >
        Welcome to my portfolio! Explore a collection of projects showcasing my expertise in full-stack development.
      </motion.p>

      {/* View Mode Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="flex justify-center mb-8"
      >
        <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-1 flex">
          <button
            onClick={() => setViewMode('cards')}
            className={`px-6 py-2 rounded-full transition-all duration-300 ${
              viewMode === 'cards'
                ? 'bg-white dark:bg-gray-700 shadow-md text-gray-900 dark:text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Portfolio Cards
          </button>
          <button
            onClick={() => setViewMode('models')}
            className={`px-6 py-2 rounded-full transition-all duration-300 ${
              viewMode === 'models'
                ? 'bg-white dark:bg-gray-700 shadow-md text-gray-900 dark:text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            3D Code Models
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className={`my-10 gap-8 dark:text-black ${
          viewMode === 'cards' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4' 
            : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2'
        }`}
      >
        {workData.map((project, index) => (
          viewMode === 'cards' ? (
            <motion.div
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                rotateX: 5,
                z: 50
              }}
              transition={{ 
                duration: 0.4,
                type: "spring",
                stiffness: 300,
                damping: 20
              }}
              key={index}
              className='aspect-square bg-no-repeat bg-cover bg-center rounded-xl relative cursor-pointer group perspective-1000 card-3d overflow-hidden'
              style={{ 
                backgroundImage: `url(${project.bgImage.src})`,
                transformStyle: 'preserve-3d',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }}
            >
              {/* 3D Card Border */}
              <div className='absolute inset-0 rounded-xl border-2 border-white/20 group-hover:border-green-400/50 transition-all duration-300'></div>
              
              {/* Gradient Overlay */}
              <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl group-hover:from-black/40 transition-all duration-300'></div>
              
              {/* Code Brackets Decoration */}
              <div className='absolute top-3 left-3 text-green-400 font-mono text-lg opacity-60 group-hover:opacity-100 transition-opacity duration-300 bracket-pulse'>
                {'{'}
              </div>
              <div className='absolute top-3 right-3 text-green-400 font-mono text-lg opacity-60 group-hover:opacity-100 transition-opacity duration-300 bracket-pulse'>
                {'}'}
              </div>
              
              {/* Project Info Card */}
              <motion.div 
                initial={{ y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className='bg-white/95 backdrop-blur-sm w-[calc(100%-2rem)] rounded-lg absolute bottom-3 left-4 right-4 py-2 px-3 flex items-center justify-between duration-500 group-hover:bg-white group-hover:shadow-xl'
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className='flex-1 min-w-0 pr-2'>
                  <h2 className='font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300 text-xs truncate leading-tight'>{project.title}</h2>
                  <p className='text-[10px] text-gray-600 group-hover:text-gray-700 transition-colors duration-300 line-clamp-1 leading-tight mt-0.5'>{project.description}</p>
                </div>
                
                {/* 3D Button */}
                <motion.div 
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: 10,
                    boxShadow: '0 5px 15px rgba(0, 212, 170, 0.4)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  className='border-2 border-gray-800 rounded-full w-6 h-6 flex items-center justify-center shadow-[1px_1px_0_#000] group-hover:bg-green-400 group-hover:border-green-400 group-hover:shadow-[1px_1px_0_#00d4aa] transition-all duration-300 flex-shrink-0'
                >
                  <a href={project.link} target='_blank' rel='noopener noreferrer'>
                    <Image src={send_icon} alt='send icon' className='w-3 group-hover:brightness-0 group-hover:invert transition-all duration-300' />
                  </a>
                </motion.div>
              </motion.div>
              
              {/* Terminal-style Glow Effect */}
              <div className='absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none terminal-glow'>
                <div className='absolute inset-0 rounded-xl bg-gradient-to-r from-green-400/20 via-transparent to-green-400/20 animate-pulse'></div>
              </div>
            </motion.div>
          ) : (
            <InteractiveModel3D 
              key={`model-${index}-${isDarkMode}-${Date.now()}`}
              project={project}
              isDarkMode={isDarkMode}
              index={index}
              className="w-full h-96 relative"
            />
          )
        ))}
      </motion.div>

      <motion.a
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        href=""
        className='w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto my-20 hover:bg-lightHover duration-500 dark:text-white dark:border-white dark:hover:bg-darkHover'
      >
        Show more
        <Image
          src={isDarkMode ? right_arrow_bold_dark : right_arrow_bold}
          alt='Right arrow'
          className='w-4'
        />
      </motion.a>
    </motion.div>
  );
};

export default Work;
