import './Courses.css';

import pythonImg from '../assets/py.jpg';
import javaImg from '../assets/jv.jpg';
import vlsiImg from '../assets/vlsi.jpg';
import embeddedImg from '../assets/Embedded.jpg';
import aimlImg from '../assets/aiml.jpg';
import quantumImg from '../assets/QC.jpg';

const Courses = () => {
  const courses = [
    { 
      title: "Python Full Stack With Machine Learning", 
      duration: "4 Months", 
      students: "2000+", 
      image: pythonImg,
      description: "Master Python, Django, SQL, React, ML , become a full-stack developer"
    },
    { 
      title: "Java Full Stack Development", 
      duration: "4 Months", 
      students: "150+", 
      image: javaImg,
      description: "Learn Java, Spring Boot, Angular, and MySQL for enterprise applications"
    },
    { 
      title: "VLSI Design & Verification", 
      duration: "6-8 Months", 
      students: "200+", 
      image: vlsiImg,
      description: "Master chip design, Verilog, System Verilog and UVM. "
    },
    { 
      title: "Embedded Systems", 
      duration: "6 Months", 
      students: "120+", 
      image: embeddedImg,
      description: "Learn microcontrollers, RTOS, IoT, and firmware development"
    },
    { 
      title: "AI & Machine Learning", 
      duration: "6 Months", 
      students: "180+", 
      image: aimlImg,
      description: "Master Python, TensorFlow, PyTorch, and deep learning algorithms"
    },
    { 
      title: "Quantum Computing", 
      duration: "3 Months", 
      students: "50+", 
      image: quantumImg,
      description: "Explore quantum algorithms, Qiskit, and quantum machine learning"
    }
  ];

  const handleEnroll = (courseTitle) => {
    const phoneNumber = "917207251404"; // WhatsApp number without +
    const message = `Hello,Quriouz Mankey ! I am interested to join ${courseTitle} course. Can you please provide more details?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="courses" id="courses">
      <div className="section-container">
        <div className="courses-badge">
          <span className="badge-star"></span>
          <span>✶ Courses</span>
          <span className="badge-star"></span>
        </div>
        
        <h2 className="section-title">
           <span className="gradient-text">Choose Your Learning Path</span>
        </h2>
        <p className="section-subtitle">
          Industry-aligned courses designed to make you job-ready
        </p>
        
        <div className="courses-grid">
          {courses.map((course, index) => (
            <div key={index} className="course-card">
              <div className="course-image-container">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="course-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/500x300/0A1A3A/FFFFFF?text=" + encodeURIComponent(course.title.split(' ')[0]);
                  }}
                />
                <div className="course-overlay">
                  <span className="course-level">{course.level}</span>
                </div>
              </div>
              <div className="card-content-wrapper">
                <div className="course-icon-wrapper">
                </div>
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
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;