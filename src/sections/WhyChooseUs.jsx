import { Award, Users, Briefcase, Clock, Target, Heart, Zap, Shield, Sparkles, Rocket } from 'lucide-react';
import './WhyChooseUs.css';
import { useEffect, useRef, useState } from 'react';

const WhyChooseUs = () => {
  const features = [
    { icon: Award,    title: "Expert Trainers",     desc: "Industry professionals with 10+ years experience" },
    { icon: Users,    title: "Live Projects",        desc: "Work on real-world industry projects" },
    { icon: Briefcase,title: "Placement Support",    desc: "100% placement assistance with top companies" },
    { icon: Clock,    title: "Flexible Schedule",    desc: "Weekday & Weekend batches available" },
    { icon: Target,   title: "Career Guidance",      desc: "Personalized mentorship & career counseling" },
    { icon: Heart,    title: "Community Support",    desc: "Active alumni network & peer learning" },
    { icon: Zap,      title: "Industry Curriculum",  desc: "Latest technologies and frameworks" },
    { icon: Shield,   title: "Recording Access",     desc: "Course materials & recordings available" }
  ];

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const headingText = "Elevate Your Skills & Career";
  const letters = headingText.split('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section className="why-choose-us" id="why-choose-us" ref={sectionRef}>

      {/* 
        TOP CURVE - EXACTLY LIKE TESTIMONIALS
        Connects from TrustedBy section (white) to WhyChooseUs (dark blue)
      */}
      <div className="why-choose-us-curve-top" aria-hidden="true">
        <svg
          viewBox="0 0 1440 90"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0,60 C400,0 1040,90 1440,30 L1440,0 L0,0 Z" fill="#ffffff" />
        </svg>
      </div>

      <div className="section-container">
        <div className="why-header">
          <div className="why-badge">
            <Sparkles size={16} />
            <span>✶ Why Choose Quriouz Mankey?</span>
            <Sparkles size={16} />
          </div>
          <h2 className="section-title">
            <span className="letters-wrapper-title">
              {letters.map((letter, index) => (
                <span
                  key={index}
                  className={`title-letter ${isVisible ? 'animate' : ''} ${letter === ' ' ? 'space' : ''}`}
                  style={{ animationDelay: `${index * 0.03}s` }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </span>
              ))}
            </span>
          </h2>
          <p className={`why-subtitle ${isVisible ? 'animate' : ''}`}>
            We don't just teach — we transform. Here's why thousands of students trust us
          </p>
        </div>

        <div className="features-grid-text">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`feature-item ${isVisible ? 'animate' : ''}`}
              style={{ animationDelay: `${0.4 + index * 0.08}s` }}
            >
              <div className="feature-icon-text">
                <feature.icon size={22} />
              </div>
              <div className="feature-content">
                <h3>
                  {feature.title}
                  {index < 3 && <Rocket size={14} className="feature-badge" />}
                </h3>
                <p>{feature.desc}</p>
              </div>
              <div className="feature-hover-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;