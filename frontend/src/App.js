import { useEffect, useState } from 'react';
import './App.css';
import { ThemeProvider } from './context/ThemeContext';
import SplashScreen from './components/SplashScreen';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import FounderCards from './components/FounderCards';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CircularGallery from './components/CircularGallery';
import Contact from './components/Contact';
import Dock from './components/Dock';
import CustomCursor from './components/CustomCursor';
import CurvedLoopText from './components/CurvedLoopText';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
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
        <Navigation />
        <Hero />
        <About />
        <FounderCards />
        <Skills />
        <CurvedLoopText />
        <Projects />
        <CircularGallery />
        <Contact />
        <Dock />
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;