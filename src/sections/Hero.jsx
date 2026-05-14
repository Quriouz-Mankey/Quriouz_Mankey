import { ArrowRight, Play, Zap, Rocket, Code, Brain, Cloud, TrendingUp, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import './Hero.css';

// Import your background video
import heroVideo from '../assets/QM.mp4';
// Import batch poster image - FIX FOR PRODUCTION
import batchPoster from '../assets/batch.png';

const Hero = () => {
  const [currentWord, setCurrentWord] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // ========== POSTER POPUP - COMMENTED OUT ==========
  // const [showPoster, setShowPoster] = useState(false);
  // const [posterDismissed, setPosterDismissed] = useState(false);
  // const [posterAppearanceCount, setPosterAppearanceCount] = useState(0); // Track how many times poster appeared
  // ==================================================

  const words = ["Innovate", "Learn", "Grow", "Succeed"];

  // Google Drive video link for Python demo
  const getGoogleDriveEmbedUrl = (fileId) => {
    return `https://drive.google.com/file/d/${fileId}/preview`;
  };

  // Python demo video - Google Drive file ID
  const PYTHON_VIDEO_ID = '1smmGh8xSxIP7Btrespe4PSfWpwExmJPP';
  const pythonVideoUrl = getGoogleDriveEmbedUrl(PYTHON_VIDEO_ID);

  // Course list for dropdown
  const courses = [
    { name: "Python Full Stack With ML", videoUrl: pythonVideoUrl, isExternal: true },
    { name: "VLSI Design & Verification", videoUrl: "", isExternal: false, comingSoon: true },
  ];

  // Animated word cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showDropdown && !event.target.closest('.dropdown-container')) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showDropdown]);

  // ========== POSTER TIMERS - COMMENTED OUT ==========
  // // Poster: show after 3 seconds on first load (first appearance)
  // useEffect(() => {
  //   const firstTimer = setTimeout(() => {
  //     if (!posterDismissed && posterAppearanceCount === 0) {
  //       setShowPoster(true);
  //       setPosterAppearanceCount(1);
  //     }
  //   }, 3000);
  //   return () => clearTimeout(firstTimer);
  // }, [posterDismissed, posterAppearanceCount]);

  // // Poster: repeat every 15 seconds, max 2 more times (total 3 appearances)
  // useEffect(() => {
  //   if (posterDismissed) return;
  //   if (posterAppearanceCount >= 3) return; // Stop after 3 appearances
  //   
  //   const repeatTimer = setInterval(() => {
  //     if (!posterDismissed && posterAppearanceCount < 3) {
  //       setShowPoster(true);
  //       setPosterAppearanceCount(prev => prev + 1);
  //     }
  //   }, 15000); // Every 15 seconds
  //   
  //   return () => clearInterval(repeatTimer);
  // }, [posterDismissed, posterAppearanceCount]);

  // // Close poster (temporary - will reappear if under max count)
  // const closePoster = () => {
  //   setShowPoster(false);
  // };

  // // Dismiss forever - won't appear again
  // const dismissPosterForever = () => {
  //   setShowPoster(false);
  //   setPosterDismissed(true);
  // };
  // ==================================================

  const features = [
    { icon: Code, text: "Hands-on Coding", color: "#0066FF" },
    { icon: Brain, text: "AI & ML Focus", color: "#00CCFF" },
    { icon: Cloud, text: "VLSI", color: "#0066FF" },
    { icon: TrendingUp, text: "100% Placement", color: "#00CCFF" }
  ];

  // WhatsApp Integration Function
  const handleCareerGuidance = () => {
    const phoneNumber = "917207251404";
    const message = "Hello Quriouz Mankey, I would like to explore suitable career options. Please assist me with guidance.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleFreeDemo = () => {
    setShowDropdown(!showDropdown);
  };

  const handleCourseSelect = (course) => {
    if (course.comingSoon) {
      alert('📹 This course demo is coming soon! Stay tuned for updates.');
      return;
    }
    setSelectedCourse(course);
    setShowVideoPopup(true);
    setShowDropdown(false);
  };

  const closeVideoPopup = () => {
    setShowVideoPopup(false);
    setSelectedCourse(null);
  };

  return (
    <section className="hero">
      {/* Video Background */}
      <div className="hero-video-background">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hero-video"
        >
          <source src="/QM.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay-light"></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="floating-badge">
            <Rocket size={18} />
            <span>🚀 Launch Your Tech Career</span>
          </div>

          <h1 className="hero-title">
            <span className="title-line">Transform Your</span>
            <div className="animated-word-container">
              <span className="static-text">Future with </span>
              <span className="animated-word">
                {words[currentWord]}
                <span className="cursor-blink">|</span>
              </span>
            </div>
          </h1>

          <p className="hero-description">
            Join India's fastest-growing tech community. Master in-demand skills like{' '}
            <span className="highlight">Python Full Stack</span>
            {', '}
            <span className="highlight">AI/ML</span>
            {', and '}
            <span className="highlight">VLSI</span>
            {' '}with real-world projects and expert mentorship.
          </p>

          <div className="hero-buttons">
            {/* Dropdown Container */}
            <div className="dropdown-container">
              <button className="btn-primary-glow" onClick={handleFreeDemo}>
                Free Demo Class <ArrowRight size={18} />
              </button>
              {showDropdown && (
                <div className="course-dropdown">
                  <div className="dropdown-header">
                    <span>Choose a Course</span>
                  </div>
                  {courses.map((course, index) => (
                    <div
                      key={index}
                      className={`dropdown-item ${course.comingSoon ? 'coming-soon' : ''}`}
                      onClick={() => handleCourseSelect(course)}
                    >
                      <span className="course-name">
                        {course.name}
                        {course.comingSoon && <span className="coming-soon-badge">(Coming Soon)</span>}
                      </span>
                      <Play size={14} className="play-icon" />
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button className="btn-primary-glow" onClick={handleCareerGuidance}>
              Free Career Guidance <ArrowRight size={18} />
            </button>
          </div>

          <div className="features-strip">
            {features.map((feature, index) => (
              <div key={index} className="feature-chip">
                <feature.icon size={16} color={feature.color} />
                <span>{feature.text}</span>
              </div>
            ))}
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div>
                <div className="stat-number">1000+</div>
                <div className="stat-label">Students Trained</div>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-card">
              <div className="stat-icon">💼</div>
              <div>
                <div className="stat-number">85%</div>
                <div className="stat-label">Placement Rate</div>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-card">
              <div className="stat-icon">🏆</div>
              <div>
                <div className="stat-number">20+</div>
                <div className="stat-label">Expert Mentors</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Popup Modal */}
      {showVideoPopup && selectedCourse && (
        <div className="video-popup-overlay" onClick={closeVideoPopup}>
          <div className="video-popup-container" onClick={(e) => e.stopPropagation()}>
            <div className="video-popup-header">
              <h3>{selectedCourse.name} - Demo Session</h3>
              <button className="video-popup-close" onClick={closeVideoPopup}>
                <X size={24} />
              </button>
            </div>
            <div className="video-popup-content">
              {selectedCourse.isExternal ? (
                <iframe
                  src={selectedCourse.videoUrl}
                  title={`${selectedCourse.name} Demo`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="video-iframe"
                ></iframe>
              ) : (
                <video
                  src={selectedCourse.videoUrl}
                  controls
                  autoPlay
                  className="video-iframe"
                  controlsList="nodownload"
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========== BATCH POSTER POPUP - COMMENTED OUT ========== */}
      {/* {showPoster && (
        <div className="poster-overlay">
          <div className="poster-container">
            <button className="poster-close-btn" onClick={closePoster} title="Close">
              <X size={16} />
            </button>
            <img
              src={batchPoster}
              alt="New Batch Announcement"
              className="poster-image"
            />
          </div>
        </div>
      )} */}
      {/* ======================================================= */}
    </section>
  );
};

export default Hero;