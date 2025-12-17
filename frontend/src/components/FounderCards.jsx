import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import './FounderCards.css';

const FounderCards = () => {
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

  const initiatives = [
    {
      name: 'TAEKNI',
      subtitle: 'Technology & Engineering Innovations',
      description:
        'A platform dedicated to pushing the boundaries of technology through innovative hardware and software solutions.',
      color: '#00e5ff',
    },
    {
      name: 'InoSphere',
      subtitle: 'The World of Innovation',
      description:
        'Creating an ecosystem where ideas transform into impactful, real-world technological solutions.',
      color: '#b8b8b8',
    },
  ];

  return (
    <section className="founder-section" id="initiatives">
      <div className="founder-container">
        <h2 className="section-title">Founder & Initiatives</h2>
        <div className="founder-cards">
          {initiatives.map((initiative, index) => (
            <motion.div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className="founder-card"
              onMouseMove={(e) => handleMouseMove(e, index)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="card-spotlight" style={{ '--x': `${mousePosition.x}px`, '--y': `${mousePosition.y}px` }}></div>
              <div className="card-content">
                <h3 className="card-name" style={{ color: initiative.color }}>
                  {initiative.name}
                </h3>
                <p className="card-subtitle">{initiative.subtitle}</p>
                <p className="card-description">{initiative.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FounderCards;