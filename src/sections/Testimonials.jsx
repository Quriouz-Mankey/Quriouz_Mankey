import { useState, useEffect, useRef } from 'react';
import './Testimonials.css';

// Import your student images from assets
import haswithaImg from '../assets/haswitha.jpeg';
import rahulImg from '../assets/ashok.jpeg';
import sriPriyaImg from '../assets/gowthami.jpeg';
import saiSriImg from '../assets/ganesh.jpeg';
import rahulKumarImg from '../assets/vivek.png';

// If your images have different names, change the imports above accordingly

const Testimonials = () => {
  const scrollContainerRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Haswitha Kenguva",
      role: "Python Full Stack Developer at ARSA AI",
      text: "The attention to detail and innovative features have completely transformed our workflow. This is exactly what we've been looking for.",
      rating: 5,
      image: haswithaImg,
      alt: "Haswitha - Python Full Stack Developer"
    },
    {
      name: "Ashok",
      role: "Software Engineer at Tynor",
      text: "The Python Full Stack course was amazing! The instructors are industry experts and the projects were real-world. Got placed immediately!",
      rating: 5,
      image: rahulImg,
      alt: "Ashok - Software Engineer"
    },
    {
      name: "Gowthami",
      role: "VLSI RISC-V Internship at MicroChip",
      text: "Best decision I made for my career. The mentorship and placement support are outstanding. Highly recommend Quriouz Mankey!",
      rating: 5,
      image: sriPriyaImg,
      alt: "Gowthami - VLSI RISC-V Intern"
    },
    {
      name: "Ganesh",
      role: "VLSI RISC-V Internship at MicroChip",
      text: "Best decision I made for my career. The mentorship and placement support are outstanding. Highly recommend Quriouz Mankey!",
      rating: 5,
      image: saiSriImg,
      alt: "Ganesh- VLSI RISC-V Intern"
    },
    {
      name: "Vivek",
      role: "Software Engineer at Tynor",
      text: "The Python Full Stack course was amazing! The instructors are industry experts and the projects were real-world. Got placed immediately!",
      rating: 5,
      image: rahulKumarImg,
      alt: "Vivek - Software Engineer"
    }
  ];

  // Auto-scroll effect - smooth continuous scrolling
  useEffect(() => {
    let interval;
    
    if (!isHovering) {
      interval = setInterval(() => {
        if (scrollContainerRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
          const cardWidth = 340; // Card width + gap
          
          // If reached the end, reset to beginning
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

  // Update active dot based on scroll position
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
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
    <section className="testimonials">
      <div className="section-container">
        <div className="testimonial-badge">
          <span>✶ Student Testimonials</span>
        </div>
        
        <h2 className="section-title">
          Student <span className="gradient-text">Success Stories</span>
        </h2>
        
        {/* Smooth Scrolling Container */}
        <div 
          className="testimonials-scroll"
          ref={scrollContainerRef}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="testimonials-track">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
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
        
        {/* Dot Navigation */}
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