import { useState, useEffect, useRef } from 'react';
import './Courses.css';

import pythonVideo from '../assets/python.mp4';
import javaVideo from '../assets/java.mp4';
import vlsiVideo from '../assets/vlsi.mp4';
import embeddedVideo from '../assets/es.mp4';
import aimlVideo from '../assets/ai.mp4';
import quantumVideo from '../assets/qc.mp4';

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

const Courses = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  const courses = [
    {
      title: "Python Full Stack With Machine Learning",
      duration: "4 Months",
      students: "2000+",
      video: pythonVideo,
      description: "Master Python, Django, SQL, React, ML, become a full-stack developer"
    },
    {
      title: "Java Full Stack Development",
      duration: "4 Months",
      students: "150+",
      video: javaVideo,
      description: "Learn Java, Spring Boot, Angular, and MySQL for enterprise applications"
    },
    {
      title: "VLSI Design & Verification",
      duration: "6-8 Months",
      students: "200+",
      video: vlsiVideo,
      description: "Master chip design, Verilog, System Verilog and UVM."
    },
    {
      title: "Embedded Systems",
      duration: "6 Months",
      students: "120+",
      video: embeddedVideo,
      description: "Learn microcontrollers, RTOS, IoT, and firmware development"
    },
    {
      title: "AI & Machine Learning",
      duration: "6 Months",
      students: "180+",
      video: aimlVideo,
      description: "Master Python, TensorFlow, PyTorch, and deep learning algorithms"
    },
    {
      title: "Quantum Computing",
      duration: "3 Months",
      students: "50+",
      video: quantumVideo,
      description: "Explore quantum algorithms, Qiskit, and quantum machine learning"
    }
  ];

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

  useEffect(() => {
    const observers = [];
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setTimeout(() => {
              setVisibleCards(prev => [...new Set([...prev, index])]);
            }, index * 80);
            obs.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: '30px' }
      );
      obs.observe(card);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const handleEnroll = (courseTitle) => {
    const phoneNumber = "917207251404";
    const message = `Hello, Quriouz Mankey ! I am interested to join ${courseTitle} course. Can you please provide more details?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="courses" id="courses" ref={sectionRef}>

      {/*
        ── TOP CURVE ──
        The section ABOVE Courses is white (#ffffff).
        So this SVG is filled white — it sits on top of the
        Courses section (which is also white) making it invisible
        on the sides but carving a wave shape at the top edge.

        If the section above is a different colour, change fill="#ffffff"
        to match that section's background colour.
      */}
      <div className="courses-curve-top" aria-hidden="true">
        <svg
          viewBox="0 0 1440 90"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0,60 C400,0 1040,90 1440,30 L1440,0 L0,0 Z" fill="#ffffff" />
        </svg>
      </div>

      <div className="section-container">
        {/* Badge */}
        <div className="courses-badge">
          <span className="badge-star"></span>
          <span>✶ Courses</span>
          <span className="badge-star"></span>
        </div>

        {/* Heading */}
        <h2 className="section-title">
          <WordReveal
            text="Choose Your Learning Path"
            isVisible={isVisible}
            baseDelay={0}
            stepDelay={0.1}
            className="gradient-text-darkblue"
          />
        </h2>

        <p className={`section-subtitle ${isVisible ? 'subtitle-visible' : ''}`}>
          Industry-aligned courses designed to make you job-ready
        </p>

        {/* Cards Grid */}
        <div className="courses-grid">
          {courses.map((course, index) => (
            <div
              key={index}
              className={`course-card ${visibleCards.includes(index) ? 'card-visible' : ''}`}
              ref={el => cardRefs.current[index] = el}
            >
              <div className="course-image-container">
                <video
                  className="course-video"
                  src={course.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  controlsList="nodownload nofullscreen noremoteplayback"
                  onContextMenu={(e) => e.preventDefault()}
                  onError={(e) => {
                    console.error(`Video failed to load for ${course.title}`);
                    e.target.style.display = 'none';
                  }}
                />
                <div className="course-overlay">
                  <span className="course-level">{course.level}</span>
                </div>
              </div>
              <div className="card-content-wrapper">
                <div className="course-icon-wrapper"></div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>
                <div className="course-stats">
                  <div className="stat">
                    <span className="stat-value">{course.duration}</span>
                    <span className="stat-label">Duration</span>
                  </div>
                  <div className="stat-divider"></div>
                  <div className="stat">
                    <span className="stat-value">{course.students}</span>
                    <span className="stat-label">Students</span>
                  </div>
                </div>
                <div className="course-features">
                  <div className="feature">✓ Live Projects</div>
                  <div className="feature">✓ Expert Mentors</div>
                  <div className="feature">✓ Placement Support</div>
                </div>
                <button
                  className="course-btn"
                  onClick={() => handleEnroll(course.title)}
                >
                  <span>Enroll Now</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/*
        ── BOTTOM CURVE ──
        TrustedBy section below has background #f8f9fa.
        Fill this SVG with #f8f9fa so the wave colour
        blends perfectly into TrustedBy with no gap or side cut.
      */}
      <div className="courses-curve-bottom" aria-hidden="true">
        <svg
          viewBox="0 0 1440 90"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0,30 C400,90 1040,0 1440,50 L1440,90 L0,90 Z" fill="#f8f9fa" />
        </svg>
      </div>

    </section>
  );
};

export default Courses;