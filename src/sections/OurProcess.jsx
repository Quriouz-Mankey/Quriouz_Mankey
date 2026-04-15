import { useRef, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './OurProcess.css';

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

const steps = [
  {
    number: '01',
    emoji: '💻',
    title: 'Technical Skills',
    description: 'Learn in-demand technical skills.',
    tag: 'Python · Java · ML · VLSI · Embedded etc..',
  },
  {
    number: '02',
    emoji: '🧠',
    title: 'Aptitude Training',
    description: 'Enhance problem-solving and analytical abilities.',
    tag: 'Logical · Quantitative · Critical',
  },
  {
    number: '03',
    emoji: '📝',
    title: 'Communication & Resume',
    description: 'Improve communication and build job-ready resumes.',
    tag: 'Soft Skills · Interview Prep',
  },
  {
    number: '04',
    emoji: '🚀',
    title: 'Real-Time Projects',
    description: 'Work on real-world, industry-relevant projects.',
    tag: 'Live Industry Projects',
  },
  {
    number: '05',
    emoji: '🎓',
    title: 'Master Classes',
    description: 'Learn from experts at AMD, Google, Amazon & more.',
    tag: 'Top Tech Companies',
  },
  {
    number: '06',
    emoji: '🎯',
    title: 'Mock Interviews',
    description: 'Practice interviews to ace the placements.',
    tag: 'Simulations with Feedback',
  },
  {
    number: '07',
    emoji: '🏆',
    title: 'Successful Placement',
    description: 'Get placed in top companies.',
    tag: 'Dream Job Offers',
    isLast: true,
  },
];

const CARD_WIDTH = 280;

export default function OurProcess() {
  const [isVisible, setIsVisible] = useState(false);
  const scrollContainerRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const sectionRef = useRef(null);

  // Full heading text for animation
  const headingText = "Your Journey to Success";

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

  // Auto-scroll effect - smooth card-by-card
  useEffect(() => {
    let interval;
    
    if (!isHovering) {
      interval = setInterval(() => {
        if (scrollContainerRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
          
          if (scrollLeft + clientWidth >= scrollWidth - 50) {
            scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
            setCurrentIndex(0);
          } else {
            const nextScroll = scrollLeft + CARD_WIDTH;
            scrollContainerRef.current.scrollTo({ left: nextScroll, behavior: 'smooth' });
            setCurrentIndex(Math.floor(nextScroll / CARD_WIDTH));
          }
        }
      }, 3500);
    }
    
    return () => clearInterval(interval);
  }, [isHovering]);

  // Update active dot and arrow visibility based on scroll position
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      const newIndex = Math.round(scrollLeft / CARD_WIDTH);
      setCurrentIndex(Math.min(newIndex, steps.length - 1));
      setShowLeft(scrollLeft > 50);
      setShowRight(scrollLeft + clientWidth < scrollWidth - 50);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const scrollToCard = (index) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: index * CARD_WIDTH, behavior: 'smooth' });
      setCurrentIndex(index);
    }
  };

  const manualNav = (dir) => {
    const next = Math.max(0, Math.min(steps.length - 1, currentIndex + dir));
    scrollToCard(next);
  };

  return (
    <section className="our-process" id="process" ref={sectionRef}>
      <div className="process-container">
        {/* Header */}
        <div className="process-header">
          <div className="process-badge">
            <span className="badge-pulse" />
            Our Training Process
            <span className="badge-pulse" />
          </div>
          <h2 className="process-title">
            <WordReveal
              text={headingText}
              isVisible={isVisible}
              baseDelay={0}
              stepDelay={0.1}
              className="process-title-darkblue"
            />
          </h2>
          <p className={`process-subtitle ${isVisible ? 'subtitle-visible' : ''}`}>
            A structured pathway designed to transform you into an industry-ready professional
          </p>
        </div>

        {/* Timeline with Smooth Scroll */}
        <div 
          className="process-track-outer"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {showLeft && (
            <button className="scroll-nav-btn btn-left" onClick={() => manualNav(-1)} aria-label="Previous">
              <ChevronLeft size={24} />
            </button>
          )}

          <div className="process-rail" ref={scrollContainerRef}>
            <div className="process-track">
              {steps.map((step, idx) => (
                <div key={idx} className={`process-step ${step.isLast ? 'is-last' : ''}`}>
                  <div className="process-ribbon-row">
                    <div className="process-ribbon-segment" />
                    {!step.isLast && <div className="process-ribbon-arrow" />}
                    <div className="process-icon-badge" aria-hidden="true">{step.emoji}</div>
                    <div className="process-circle" aria-label={`Step ${step.number}`}>
                      <span className="circle-number">{step.number}</span>
                    </div>
                  </div>
                  <div className="process-card">
                    <div className="card-title">{step.title}</div>
                    <div className="card-desc">{step.description}</div>
                    <div className="card-tag">{step.tag}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {showRight && (
            <button className="scroll-nav-btn btn-right" onClick={() => manualNav(1)} aria-label="Next">
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        {/* Dots Navigation */}
        <div className="process-controls">
          <div className="process-dots">
            {steps.map((step, idx) => (
              <button
                key={step.number}
                className={`process-dot ${idx === currentIndex ? 'active' : ''}`}
                onClick={() => scrollToCard(idx)}
                aria-label={`Go to step ${step.number}`}
              />
            ))}
          </div>
        </div>

        <p className="swipe-hint">← Swipe to explore →</p>
      </div>
    </section>
  );
}