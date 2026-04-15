import { Target, Rocket, Heart, Users, Award, TrendingUp, Code, Calendar, Briefcase } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import './AboutUs.css';

// Import profile images
import founderImg from '../assets/founder.jpeg';
import directorImg from '../assets/co-founder1.jpeg';
import businessHeadImg from '../assets/co-founder2.png';

/* ──────────────────────────────────────────────
   WordReveal — Prov Logic style per-word curtain
   Each word is wrapped in a clip container so it
   slides UP into view (not just fades).
   ────────────────────────────────────────────── */
const WordReveal = ({ text, isVisible, baseDelay = 0, stepDelay = 0.1, className = '', leftAlign = false }) => {
  const words = text.split(' ');
  return (
    <span
      className={`word-reveal-wrapper ${leftAlign ? 'word-reveal-wrapper--left' : ''} ${className}`}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="word-clip">
          <span
            className={`word-inner ${isVisible ? 'reveal' : ''}`}
            style={{
              animationDelay: isVisible ? `${baseDelay + i * stepDelay}s` : '0s',
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
};

const AboutUs = () => {
  const [counts, setCounts] = useState({
    students: 0,
    placement: 0,
    trainers: 0,
    projects: 0
  });

  const [hasAnimated, setHasAnimated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { key: 'students', icon: Users, target: 1000, label: "Students Trained", color: "#0066FF", suffix: "+" },
    { key: 'placement', icon: Award, target: 85, label: "Placement Rate", color: "#00CCFF", suffix: "%" },
    { key: 'trainers', icon: Code, target: 20, label: "Expert Trainers", color: "#FF6B6B", suffix: "+" },
    { key: 'projects', icon: TrendingUp, target: 1000, label: "Projects Completed", color: "#FFB800", suffix: "+" }
  ];

  const companyHighlights = [
    { icon: Briefcase, text: "Bootstrapped Startup", color: "#0066FF" },
    { icon: Calendar, text: "Established 2024", color: "#00CCFF" },
    { icon: Heart, text: "Student-First Approach", color: "#FF6B6B" },
    { icon: Target, text: "Industry Focused", color: "#FFB800" }
  ];

  const leaders = [
    {
      id: 1,
      name: "Yogendra Babu Sonti",
      role: "Founder & CEO",
      bio: "A visionary entrepreneur dedicated to building a tech-driven learning ecosystem. With a passion for education and technology, he has shaped Quriouz Mankey into a company that provides students with career-focused training and development opportunities.",
      image: founderImg,
      initials: "YS"
    },
    {
      id: 2,
      name: "Chitra Meghana Karanam",
      role: "Co-Founder & Director",
      bio: "Driving operational excellence and strategic growth, Chitra Meghana Karanam ensures the company delivers high-quality training and services. Her expertise in education and technology helps shape Quriouz Mankey's future in EdTech, media, and software solutions.",
      image: directorImg,
      initials: "CM"
    },
    {
      id: 3,
      name: "Bhagavan Sonti",
      role: "Co-Founder & Business Development Head",
      bio: "A strategic business leader with over 15 years of experience in Business development and corporate partnerships. He drives business development, strategic alliances, and market expansion, ensuring Quriouz Mankey reaches students across the globe with quality education solutions.",
      image: businessHeadImg,
      initials: "BS"
    }
  ];

  // Counter animation
  const animateNumber = (start, end, duration, key) => {
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = (end - start) / totalSteps;
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCounts(prev => ({ ...prev, [key]: end }));
        clearInterval(timer);
      } else {
        setCounts(prev => ({ ...prev, [key]: Math.floor(current) }));
      }
    }, stepTime);
  };

  const startAnimations = () => {
    if (!hasAnimated) {
      setHasAnimated(true);
      animateNumber(1, 1000, 2000, 'students');
      animateNumber(1, 85, 1500, 'placement');
      animateNumber(1, 20, 1800, 'trainers');
      animateNumber(1, 1000, 1800, 'projects');
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          startAnimations();
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [hasAnimated]);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="about-us" id="about" ref={sectionRef}>
      <div className="about-container">

        {/* ── Header ── */}
        <div className="about-header">
          <div className="about-badge">
            <span>✶ About Us</span>
          </div>

          {/* "Welcome to Quriouz Mankey" — Prov Logic curtain reveal */}
          <h2 className="about-title">
            <WordReveal
              text="Welcome to Quriouz Mankey"
              isVisible={isVisible}
              baseDelay={0}
              stepDelay={0.12}
            />
          </h2>

          <p className={`about-subtitle ${isVisible ? 'animate' : ''}`}>
            Bridging the gap between education and industry through hands-on training, internships,
            academic project support, and digital media services.
          </p>
        </div>

        {/* ── Main Content ── */}
        <div className={`about-content-full ${isVisible ? 'animate' : ''}`}>
          <div className="about-text-full">

            {/* "Quriouz Mankey Pvt Ltd" — left-aligned curtain reveal */}
            <h3>
              <WordReveal
                text="Quriouz Mankey Pvt Ltd"
                isVisible={isVisible}
                baseDelay={0.2}
                stepDelay={0.1}
                leftAlign
              />
            </h3>

            <p className={`about-description ${isVisible ? 'animate' : ''}`}>
              Quriouz Mankey Pvt Ltd is a bootstrapped startup focused on bridging the gap between
              education and industry by providing hands-on training, internships, academic project
              support, and digital media services. Our goal is to equip students and professionals
              with real-world skills at an affordable cost, eliminating the need to relocate for
              quality education and career growth.
            </p>

            {/* Company Highlights */}
            <div className="highlights-grid">
              {companyHighlights.map((highlight, index) => (
                <div
                  key={index}
                  className={`highlight-card ${isVisible ? 'animate' : ''}`}
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div className="highlight-icon" style={{ background: highlight.color }}>
                    <highlight.icon size={20} />
                  </div>
                  <span>{highlight.text}</span>
                </div>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`stat-card-about ${isVisible ? 'animate' : ''}`}
                  style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                >
                  <div className="stat-icon-wrapper" style={{ background: stat.color }}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <div className="stat-value-about">
                      {counts[stat.key]}{stat.suffix}
                    </div>
                    <div className="stat-label-about">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Leadership Section ── */}
        <div className="leadership-section">
          <div className="leadership-header">

            {/* "Meet Our Leadership" — centered curtain reveal */}
            <h3>
              <WordReveal
                text="Meet Our Leadership Team"
                isVisible={isVisible}
                baseDelay={0.3}
                stepDelay={0.12}
              />
            </h3>

            <p className={`leadership-subtitle ${isVisible ? 'animate' : ''}`}>
              The visionaries driving Quriouz Mankey forward
            </p>
          </div>

          <div className="leaders-grid">
            {leaders.map((leader, index) => (
              <div
                key={leader.id}
                className={`leader-card ${isVisible ? 'animate' : ''}`}
                style={{ animationDelay: `${0.6 + index * 0.15}s` }}
              >
                <div className="leader-image">
                  {leader.image ? (
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="leader-photo"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `<div class="leader-avatar">${leader.initials}</div>`;
                      }}
                    />
                  ) : (
                    <div className="leader-avatar">{leader.initials}</div>
                  )}
                </div>
                <h4>{leader.name}</h4>
                <p className="leader-role">{leader.role}</p>
                <p className="leader-bio">{leader.bio}</p>
                <div className="leader-social">
                  <a
                    href="https://www.linkedin.com/company/quriouzmankey-connect/posts/?feedView=all"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA Section ── */}
        <div className={`about-cta ${isVisible ? 'animate' : ''}`}>
          <div className="cta-content">
            <h3>Ready to Start Your Journey?</h3>
            <p>Join thousands of students who have transformed their careers with us</p>
            <button className="btn-about-cta" onClick={scrollToContact}>
              Get Started Today →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;