import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Link as LinkIcon, Shield, Brain, Leaf } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRefs = useRef([]);

  const handleMouseMove = (e, index) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePosition({ x, y });
  };

  const projects = [
    {
      title: 'Image Steganography System',
      description:
        'Secure data hiding system using advanced steganography techniques for covert communication.',
      category: 'Software',
      icon: Shield,
      color: '#00e5ff',
    },
    {
      title: 'CogniScope',
      description:
        'AI-powered Literature Review Assistant that automates research paper analysis and summarization.',
      category: 'AI/Software',
      icon: Brain,
      color: '#b8b8b8',
    },
    {
      title: 'One-Time Link Generator',
      description:
        'Secure, self-destructing link generation system for sensitive data sharing.',
      category: 'Software',
      icon: LinkIcon,
      color: '#00e5ff',
    },
    {
      title: 'Smart Alcohol Detection Attendance System',
      description:
        'IoT-based attendance system with alcohol detection using ESP32 and sensors.',
      category: 'IoT/Hardware',
      icon: Cpu,
      color: '#b8b8b8',
    },
    {
      title: 'Smart Agriculture Monitoring System',
      description:
        'Real-time agricultural monitoring using IoT sensors for soil, weather, and crop health.',
      category: 'IoT/Hardware',
      icon: Leaf,
      color: '#00e5ff',
    },
    {
      title: 'Smart Environment Monitoring System',
      description:
        'Environmental monitoring solution tracking air quality, temperature, and pollution levels.',
      category: 'IoT/Hardware',
      icon: Code,
      color: '#b8b8b8',
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                className="project-card"
                onMouseMove={(e) => handleMouseMove(e, index)}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="project-spotlight"
                  style={{ '--x': `${mousePosition.x}px`, '--y': `${mousePosition.y}px` }}
                ></div>
                <div className="project-content">
                  <div className="project-icon" style={{ color: project.color }}>
                    <Icon size={40} />
                  </div>
                  <span className="project-category" style={{ color: project.color }}>
                    {project.category}
                  </span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;