import { Eye, Target } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import './MissionVision.css';

const MissionVision = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: '50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className="mission-vision" id="mission-vision" ref={sectionRef}>
      <div className="section-container">
        <div className="mv-grid">
          <div className={`mv-card mission ${isVisible ? 'animate' : ''}`}>
            <Target size={48} className="mv-icon" />
            <h3>Our Mission</h3>
            <p>
              To empower future tech leaders by providing world-class Python Full Stack, AI, 
              and Cloud training. We bridge the gap between education and industry through 
              hands-on learning, mentorship, and career support.
            </p>
          </div>
          
          <div className={`mv-card vision ${isVisible ? 'animate' : ''}`}>
            <Eye size={48} className="mv-icon" />
            <h3>Our Vision</h3>
            <p>
              To revolutionize education by making strong tech skills accessible and 
              industry-relevant. We aim to create a future where every student has the 
              skills and confidence to thrive in the global tech ecosystem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;