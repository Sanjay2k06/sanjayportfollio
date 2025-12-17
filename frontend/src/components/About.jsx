import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const words = textRef.current.querySelectorAll('.word');

    gsap.fromTo(
      words,
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 60%',
          end: 'bottom 20%',
          scrub: 1,
        },
      }
    );
  }, []);

  const aboutText = `Hi, I'm Sanjay — a Computer Science Engineering student who enjoys turning ideas into working tech. Currently in my 3rd year of CSE, I've built 10+ real-world projects across IoT, software development, AI, and web technologies, with 7+ projects winning or getting selected in hackathons and technical events. I don't just code for grades — I build solutions that actually do something. From wiring sensors on an ESP32, designing smart IoT systems, developing secure software applications, to crafting clean and modern websites, I enjoy working across both hardware and software. I also handle hardware supply and deployment, giving me a complete end-to-end project mindset. I'm the founder of TAEKNI and InoSphere, where I focus on innovation, experimentation, and building technology that's practical, scalable, and impactful. Right now, I'm actively working on final-year projects and exploring smarter ways to connect AI, IoT, and the web. Curious by nature, builder by passion, and always ready to learn something new.`;

  const words = aboutText.split(' ');

  return (
    <section ref={aboutRef} className="about-section" id="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div ref={textRef} className="about-text">
          {words.map((word, index) => (
            <span key={index} className="word">
              {word}{' '}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;