import { useState } from 'react';
import { Github, Linkedin, Mail, Instagram } from 'lucide-react';
import './Dock.css';

const Dock = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const dockItems = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/Sanjay2k06',
      color: '#ffffff',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      color: '#0077b5',
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:sanjay2702@gmail.com',
      color: '#00e5ff',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://instagram.com',
      color: '#E4405F',
    },
  ];

  return (
    <div className="dock-container">
      <div className="dock">
        {dockItems.map((item, index) => {
          const Icon = item.icon;
          const scale =
            hoveredIndex === index
              ? 1.5
              : hoveredIndex !== null && Math.abs(hoveredIndex - index) === 1
              ? 1.2
              : 1;

          return (
            <a
              key={index}
              href={item.href}
              className="dock-item"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                transform: `scale(${scale}) translateY(${
                  hoveredIndex === index ? '-10px' : '0'
                })`,
                transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              aria-label={item.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                className="dock-icon-wrapper"
                style={{ backgroundColor: item.color }}
              >
                <Icon size={24} color="#000000" />
              </div>
              <span className="dock-tooltip">{item.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default Dock;