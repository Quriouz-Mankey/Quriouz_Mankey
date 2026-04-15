import { useEffect, useRef, useState } from 'react';
import './Technologies.css';

/* ──────────────────────────────────────────────
   WordReveal — Prov Logic style per-word curtain
   Each word clips up from below into view
   ────────────────────────────────────────────── */
const WordReveal = ({ text, isVisible, baseDelay = 0, stepDelay = 0.1, className = '' }) => {
  const words = text.split(' ');
  return (
    <span className={`word-reveal-wrapper ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="word-clip">
          <span
            className={`word-inner ${isVisible ? 'reveal' : ''}`}
            style={{ animationDelay: isVisible ? `${baseDelay + i * stepDelay}s` : '0s' }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
};

const Technologies = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const techs = [
    { name: "Python", icon: "🐍" },
    { name: "Java", icon: "☕" },
    { name: "Django", icon: "🎸" },
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "MongoDB", icon: "🍃" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "JavaScript", icon: "📜" },
    { name: "GitHub", icon: "🐙" },
    { name: "Figma", icon: "🎨" },
    { name: "Node.js", icon: "🟢" },
    { name: "TypeScript", icon: "📘" },
    { name: "AWS", icon: "☁️" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "⎈" }
  ];

  // Duplicate for seamless infinite scroll
  const scrollingTechs = [...techs, ...techs, ...techs, ...techs];

  // Heading text for animation
  const headingText = "Powering the Future of Tech";

  // Section visibility — triggers heading animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="technologies" id="technologies" ref={sectionRef}>
      <div className="section-container">
        <div className="tech-badge">
          <span className="badge-star">✨</span>
          <span>Technologies We Use</span>
          <span className="badge-star">✨</span>
        </div>
        
        <h2 className="section-title">
          <WordReveal
            text={headingText}
            isVisible={isVisible}
            baseDelay={0}
            stepDelay={0.1}
            className="tech-title-darkblue"
          />
        </h2>
        
        <p className={`section-subtitle ${isVisible ? 'subtitle-visible' : ''}`}>
          Our training programs leverage cutting-edge tools and industry-standard frameworks
        </p>
        
        {/* Horizontal Scrolling Tech Slider */}
        <div className="tech-slider">
          <div className="tech-track">
            {scrollingTechs.map((tech, index) => (
              <div key={index} className="tech-item">
                <div className="tech-icon-wrapper">
                  <span className="tech-icon">{tech.icon}</span>
                </div>
                <span className="tech-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;