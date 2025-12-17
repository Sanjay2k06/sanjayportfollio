import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const skillsRef = useRef(null);

  useEffect(() => {
    const categories = skillsRef.current.querySelectorAll('.skill-category');

    categories.forEach((category, index) => {
      gsap.fromTo(
        category,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: category,
            start: 'top 80%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }, []);

  const skillsData = [
    {
      category: 'Technical Skills',
      skills: [
        'Python',
        'C',
        'C++',
        'JavaScript',
        'IoT Development (ESP32, Sensors, Automation)',
        'Web Development (HTML, CSS, JavaScript, Flask)',
        'Database Management (MySQL, SQLite)',
        'AI & Machine Learning Basics',
        'API & Cloud Integration',
      ],
    },
    {
      category: 'Tools & Platforms',
      skills: [
        'Arduino IDE',
        'ESP-IDF',
        'Firebase',
        'Blynk',
        'OpenCV',
        'NumPy',
        'Git & GitHub',
      ],
    },
  ];

  return (
    <section ref={skillsRef} className="skills-section" id="skills">
      <div className="skills-container">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-grid">
          {skillsData.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <span className="skill-bullet"></span>
                    <span className="skill-name">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;