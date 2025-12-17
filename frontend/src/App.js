import { useEffect, useState } from 'react';
import './App.css';
import SplashScreen from './components/SplashScreen';
import Hero from './components/Hero';
import CircularGallery from './components/CircularGallery';
import About from './components/About';
import FounderCards from './components/FounderCards';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Dock from './components/Dock';
import CustomCursor from './components/CustomCursor';
import CurvedLoopText from './components/CurvedLoopText';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      <CustomCursor />
      {showSplash && <SplashScreen />}
      <div className={`main-content ${showSplash ? 'hidden' : 'visible'}`}>
        <Hero />
        <CircularGallery />
        <About />
        <FounderCards />
        <Skills />
        <CurvedLoopText />
        <Projects />
        <Contact />
        <Dock />
      </div>
    </div>
  );
}

export default App;