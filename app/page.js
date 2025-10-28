'use client'
import { useEffect, useState } from "react";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Services from "../components/Services";
import Work from "../components/Work";
import ThreeBackground from "../components/ThreeBackground";
import ParticleEffects from "../components/ParticleEffects";
import SectionTransition3D from "../components/SectionTransition3D";

export default function Home() {

 const [isDarkMode, setIsDarkMode] = useState(false);
 const [themeKey, setThemeKey] = useState(0);

 useEffect(()=>{
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    setIsDarkMode(true)
  }else{
    setIsDarkMode(false)
  }
 },[])

 useEffect(()=>{
    if(isDarkMode){
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    }else{
      document.documentElement.classList.remove('dark');
      localStorage.theme = '';
    }
    // Force re-render of 3D components
    setThemeKey(prev => prev + 1);
 },[isDarkMode])

  return (
    <>
    {/* 3D Background Effects */}
    <ThreeBackground key={`bg-${themeKey}`} isDarkMode={isDarkMode} intensity={0.2} />
    <ParticleEffects key={`particles-${themeKey}`} isDarkMode={isDarkMode} intensity="medium" />
    
    <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}/>
    <Header isDarkMode={isDarkMode} />
    
    <SectionTransition3D 
      key={`about-transition-${themeKey}`}
      isDarkMode={isDarkMode} 
      title="About" 
      subtitle="Get to know me"
    />
    <About isDarkMode={isDarkMode} />
    
    <SectionTransition3D 
      key={`services-transition-${themeKey}`}
      isDarkMode={isDarkMode} 
      title="Services" 
      subtitle="What I offer"
    />
    <Services isDarkMode={isDarkMode} />
    
    <SectionTransition3D 
      key={`work-transition-${themeKey}`}
      isDarkMode={isDarkMode} 
      title="Portfolio" 
      subtitle="My latest work"
    />
    <Work isDarkMode={isDarkMode} />
    
    <SectionTransition3D 
      key={`contact-transition-${themeKey}`}
      isDarkMode={isDarkMode} 
      title="Contact" 
      subtitle="Let's connect"
    />
    <Contact isDarkMode={isDarkMode} />
    <Footer isDarkMode={isDarkMode} />
    </>
  );
}
