import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './SplashScreen.css';

const SplashScreen = () => {
  const splashRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline();

    timeline
      .fromTo(
        textRef.current,
        {
          opacity: 0,
          scale: 0.8,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
        }
      )
      .to(textRef.current, {
        y: -50,
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        ease: 'power3.in',
      })
      .to(
        splashRef.current,
        {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut',
        },
        '-=0.3'
      );
  }, []);

  return (
    <div ref={splashRef} className="splash-screen">
      <div ref={textRef} className="splash-text">
        <h1 className="splash-title">InoSphere</h1>
        <p className="splash-subtitle">The World of Innovation</p>
      </div>
    </div>
  );
};

export default SplashScreen;