import { Eye, Target } from 'lucide-react';
import './MissionVision.css';

const MissionVision = () => {
  return (
    <section className="mission-vision">
      <div className="section-container">
        <div className="mv-grid">
          <div className="mv-card mission">
            <Target size={48} className="mv-icon" />
            <h3>Our Mission</h3>
            <p>
              To empower future tech leaders by providing world-class Python Full Stack, AI, 
              and Cloud training. We bridge the gap between education and industry through 
              hands-on learning, mentorship, and career support.
            </p>
          </div>
          
          <div className="mv-card vision">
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