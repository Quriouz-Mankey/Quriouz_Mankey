import { Check, Shield, Clock, Headphones } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import './Pricing.css';

/* ─── Prov Logic style word-curtain reveal ─── */
const WordReveal = ({ text, isVisible, baseDelay = 0, stepDelay = 0.1 }) => {
  const words = text.split(' ');
  return (
    <span className="word-reveal-wrapper" aria-label={text}>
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

const Pricing = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const autoPlayRef = useRef(null);

  const plans = [
    {
      name: "Training & Internship",
      price: "Contact For Price",
      duration: "4–12 Weeks",
      icon: "🎓",
      tag: "Most Popular",
      features: [
        "Live & Recorded Sessions",
        "Project-Based Learning",
        "Industry Mentorship",
        "Internship Certificate",
        "Placement Assistance",
        "Real-World Projects",
      ],
    },
    {
      name: "Workshops & Academic Projects",
      price: "Contact For Price",
      duration: "1, 3, 5, 7 Day Workshops",
      icon: "🔬",
      tag: "For Students",
      features: [
        "Hands-on Workshop Sessions",
        "Academic Project Guidance",
        "Industry Expert Mentors",
        "Project Completion Certificate",
        "Research Paper Support",
        "B.Tech, M.Tech, MCA, PhD Projects",
      ],
    },
    {
      name: "Web & App Development",
      price: "Contact For Price",
      duration: "2–4 Weeks Delivery",
      icon: "💻",
      tag: "For Businesses",
      features: [
        "Custom Website or App",
        "SEO & Mobile Optimization",
        "API & Database Integration",
        "Free Maintenance (3 Months)",
        "Multiple Revision Rounds",
        "Responsive Design",
      ],
    },
    {
      name: "LMS & EdTech Solutions",
      price: "Contact For Price",
      duration: "3–6 Weeks",
      icon: "📚",
      tag: "Enterprise",
      features: [
        "Custom LMS Development",
        "Student & Course Management",
        "Payment Gateway Integration",
        "Live & Recorded Classes Support",
        "Admin Panel & Analytics",
        "Mobile Responsive",
      ],
    },
  ];

  /* ── Section visibility ── */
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

  /* ── Auto-advance: moves every 3s, pauses on hover/focus ── */
  const startAutoPlay = () => {
    clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      if (!isPaused) {
        setActiveIndex(prev => (prev + 1) % plans.length);
      }
    }, 3000);
  };

  useEffect(() => {
    if (!isPaused) {
      startAutoPlay();
    } else {
      clearInterval(autoPlayRef.current);
    }
    return () => clearInterval(autoPlayRef.current);
  }, [isPaused, plans.length]);

  const goTo = (index) => {
    setActiveIndex(index);
    // After manual click, restart auto-play timer fresh
    clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % plans.length);
    }, 3000);
  };

  const prev = () => goTo((activeIndex - 1 + plans.length) % plans.length);
  const next = () => goTo((activeIndex + 1) % plans.length);

  const handleGetStarted = (planName) => {
    const phoneNumber = "917207251404";
    const message = `Hello, I want to discuss about ${planName}. Are you free?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="pricing" id="services" ref={sectionRef}>
      <div className="pricing-container">

        {/* Badge */}
        <div className="pricing-badge">
          <span className="badge-star">✨</span>
          <span>Our Services</span>
          <span className="badge-star">✨</span>
        </div>

        {/* Heading */}
        <h2 className="pricing-section-title gradient-text">
          <WordReveal
            text="Affordable Training & Development Solutions"
            isVisible={isVisible}
            baseDelay={0}
            stepDelay={0.07}
          />
        </h2>

        <p className={`pricing-section-subtitle ${isVisible ? 'sub-visible' : ''}`}>
          Skill-building, web development, workshops, and LMS solutions designed to empower
          students &amp; businesses.
        </p>

        {/* ── Carousel ── */}
        <div
          className="carousel-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Arrow left */}
          <button className="carousel-arrow arrow-left" onClick={prev} aria-label="Previous">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Cards track */}
          <div className="cards-track" ref={trackRef}>
            {plans.map((plan, index) => {
              const total = plans.length;
              // Compute visual offset: how far from active, wrapping
              let offset = index - activeIndex;
              if (offset > total / 2)  offset -= total;
              if (offset < -total / 2) offset += total;

              const isActive = offset === 0;
              const isPrev   = offset === -1;
              const isNext   = offset === 1;

              let posClass = 'card-far';
              if (isActive) posClass = 'card-active';
              else if (isPrev) posClass = 'card-prev';
              else if (isNext) posClass = 'card-next';

              return (
                <div
                  key={index}
                  className={`pricing-card ${posClass}`}
                  onClick={() => !isActive && goTo(index)}
                >
                  <div className="card-tag">{plan.tag}</div>
                  <div className="pricing-icon">{plan.icon}</div>
                  <h3 className="pricing-name">{plan.name}</h3>

                  <div className="pricing-price-block">
                    <span className="contact-price">{plan.price}</span>
                    <span className="duration-text">{plan.duration}</span>
                  </div>

                  <ul className="pricing-features">
                    {plan.features.map((feature, i) => (
                      <li key={i}>
                        <Check size={15} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className="pricing-btn"
                    onClick={(e) => { e.stopPropagation(); handleGetStarted(plan.name); }}
                  >
                    Get Started →
                  </button>
                </div>
              );
            })}
          </div>

          {/* Arrow right */}
          <button className="carousel-arrow arrow-right" onClick={next} aria-label="Next">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="carousel-dots">
          {plans.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === activeIndex ? 'dot-active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Footer */}
        <div className={`pricing-footer ${isVisible ? 'footer-visible' : ''}`}>
          <div className="footer-feature"><Shield size={16} /> Secure Payment</div>
          <div className="footer-feature"><Clock size={16} /> Flexible Timeline</div>
          <div className="footer-feature"><Headphones size={16} /> 24/7 Support</div>
        </div>

      </div>
    </section>
  );
};

export default Pricing;