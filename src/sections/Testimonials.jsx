import { useState, useEffect, useRef } from 'react';
import './Testimonials.css';

import haswithaImg from '../assets/haswitha.jpeg';
import rahulImg from '../assets/ashok.jpeg';
import sriPriyaImg from '../assets/gowthami.jpeg';
import saiSriImg from '../assets/ganesh.jpeg';
import rahulKumarImg from '../assets/vivek.png';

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

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);
  const scrollContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [isHovering, setIsHovering] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Haswitha Kenguva",
      role: "Software Developer at Cyanous Software pvt ltd",
      text: "The attention to detail and innovative features have completely transformed our workflow. This is exactly what we've been looking for.",
      rating: 5,
      image: haswithaImg,
      alt: "Haswitha - Python Full Stack Developer"
    },
    {
      name: "Ashok",
      role: "Software Engineer at iPrism Technologies",
      text: "The Python Full Stack course was amazing! The instructors are industry experts and the projects were real-world. Got placed immediately!",
      rating: 5,
      image: rahulImg,
      alt: "Ashok - Software Engineer"
    },
    {
      name: "Gowthami",
      role: "Software Developer  at Wipro",
      text: "Best decision I made for my career. The mentorship and placement support are outstanding. Highly recommend Quriouz Mankey!",
      rating: 5,
      image: sriPriyaImg,
      alt: "Gowthami - VLSI RISC-V Intern"
    },
    {
      name: "Ganesh",
     role: "VLSI RISC-V Internship at MosChip Technologies",
      text: "A fantastic experience that really boosted my career. The mentors are very supportive, and the placement help is impressive. Definitely recommend Quriouz Mankey!",
     rating: 5,
      image: saiSriImg,
      alt: "Ganesh - VLSI RISC-V  at MosChip Technologies"
    },
    {
      name: "Vivek",
      role: "Software Engineer at Melvault software solutions pvt ltd",
      text:"Choosing this internship was one of the best career decisions I’ve made. The guidance and placement support are excellent. I strongly recommend Quriouz Mankey!",
      rating: 5,
      image: rahulKumarImg,
      alt: "Vivek - Software Engineer"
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
            }, index * 100);
            obs.disconnect();
          }
        },
        { threshold: 0.2, rootMargin: '30px' }
      );
      obs.observe(card);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  useEffect(() => {
    let interval;
    if (!isHovering) {
      interval = setInterval(() => {
        if (scrollContainerRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
          const cardWidth = 340;
          if (scrollLeft + clientWidth >= scrollWidth - 20) {
            scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
            setCurrentIndex(0);
          } else {
            const nextScroll = scrollLeft + cardWidth;
            scrollContainerRef.current.scrollTo({ left: nextScroll, behavior: 'smooth' });
            setCurrentIndex(Math.floor(nextScroll / cardWidth));
          }
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isHovering]);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft } = scrollContainerRef.current;
      const cardWidth = 340;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(Math.min(newIndex, testimonials.length - 1));
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const scrollToCard = (index) => {
    if (scrollContainerRef.current) {
      const cardWidth = 340;
      scrollContainerRef.current.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
      setCurrentIndex(index);
    }
  };

  return (
    <section className="testimonials" id="testimonials" ref={sectionRef}>

      {/*
        ── TOP CURVE ──
        Section above (Pricing) is white (#ffffff).
        Fill = white so it carves smoothly into this dark #0A1A3A section.
      */}
      <div className="testimonials-curve-top" aria-hidden="true">
        <svg
          viewBox="0 0 1440 90"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0,60 C400,0 1040,90 1440,30 L1440,0 L0,0 Z" fill="#ffffff" />
        </svg>
      </div>

      <div className="section-container">
        <div className="testimonial-badge">
          <span>✶ Student Testimonials</span>
        </div>

        <h2 className="section-title">
          <WordReveal
            text="Student Success Stories"
            isVisible={isVisible}
            baseDelay={0}
            stepDelay={0.08}
            className="student-word"
          />
        </h2>

        <div
          className="testimonials-scroll"
          ref={scrollContainerRef}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="testimonials-track">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`testimonial-card ${visibleCards.includes(index) ? 'card-visible' : ''}`}
                ref={el => cardRefs.current[index] = el}
              >
                <div className="testimonial-profile">
                  <img
                    src={testimonial.image}
                    alt={testimonial.alt}
                    className="profile-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/60x60/0A1A3A/00CCFF?text=" + testimonial.name.charAt(0);
                    }}
                  />
                  <div className="profile-info">
                    <div className="testimonial-name">{testimonial.name}</div>
                    <div className="testimonial-role">{testimonial.role}</div>
                  </div>
                </div>
                <div className="testimonial-rating">★★★★★</div>
                <p className="testimonial-text">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>

        <div className="scroll-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${currentIndex === index ? 'active' : ''}`}
              onClick={() => scrollToCard(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;