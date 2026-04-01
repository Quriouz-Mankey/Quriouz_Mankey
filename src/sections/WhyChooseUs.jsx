import { Award, Users, Briefcase, Clock, Target, Heart, Zap, Shield } from 'lucide-react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const features = [
    { icon: Award, title: "Expert Trainers", desc: "Industry professionals with 10+ years experience" },
    { icon: Users, title: "Live Projects", desc: "Work on real-world industry projects" },
    { icon: Briefcase, title: "Placement Support", desc: "100% placement assistance with top companies" },
    { icon: Clock, title: "Flexible Schedule", desc: "Weekday & Weekend batches available" },
    { icon: Target, title: "Career Guidance", desc: "Personalized mentorship & career counseling" },
    { icon: Heart, title: "Community Support", desc: "Active alumni network & peer learning" },
    { icon: Zap, title: "Industry Curriculum", desc: "Latest technologies and frameworks" },
    { icon: Shield, title: "Recording Access", desc: "Course materials & recordings available" }
  ];

  return (
    <section className="why-choose-us">
      <div className="section-container">
        <div className="why-header">
          <div className="why-badge">
            <span>✶ Why Choose Quriouz Mankey?</span>
          </div>
          <h2 className="section-title">
         <span className="gradient-text">Elevate Your Skills & Career</span>
          </h2>
          <p className="why-subtitle">
            We don't just teach — we transform. Here's why thousands of students trust us
          </p>
        </div>

        {/* Text-based Features Grid */}
        <div className="features-grid-text">
          {features.map((feature, index) => (
            <div key={index} className="feature-item">
              <div className="feature-icon-text">
                <feature.icon size={20} />
              </div>
              <div className="feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;