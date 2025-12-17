import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './CurvedLoopText.css';

const CurvedLoopText = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;

    gsap.to(text, {
      x: '-50%',
      duration: 20,
      repeat: -1,
      ease: 'linear',
    });
  }, []);

  const loopText = 'BUILD • INNOVATE • DEPLOY • SCALE • ';
  const repeatedText = loopText.repeat(4);

  return (
    <div className="curved-loop-container">
      <div ref={textRef} className="curved-loop-text">
        {repeatedText}
      </div>
    </div>
  );
};

export default CurvedLoopText;