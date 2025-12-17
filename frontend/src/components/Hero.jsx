import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Image scroll highlight effect
    gsap.fromTo(
      imageRef.current,
      {
        filter: 'grayscale(100%) contrast(0.5) brightness(0.6)',
      },
      {
        filter: 'grayscale(0%) contrast(1.2) brightness(1)',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );
  }, []);

  return (
    <section ref={heroRef} className="hero-section" id="home">
      <div className="hero-content">
        <div className="hero-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h1 className="hero-name">Sanjay</h1>
            <p className="hero-title">
              Computer Science Engineer | IoT & Software Developer | Founder
            </p>
            <p className="hero-tagline">
              Building intelligent systems that connect hardware, software, and
              innovation.
            </p>
            <p className="hero-intro">
              Turning ideas into real, working technology — from smart IoT
              systems to secure software and modern web solutions.
            </p>

            <div className="hero-cta">
              <a href="#projects" className="cta-button primary">
                View Projects
              </a>
              <a href="#contact" className="cta-button secondary">
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>

        <div className="hero-right">
          <motion.div
            className="hero-image-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            <img
              ref={imageRef}
              src="https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/amgtpt4e_WhatsApp%20Image%202025-12-17%20at%2010.25.16%20PM.jpeg"
              alt="Sanjay - Developer"
              className="hero-image"
            />
            <div className="hero-image-border"></div>
          </motion.div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;