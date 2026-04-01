import { Check, Zap, Shield, Clock, Headphones, Briefcase, Code, GraduationCap, Calendar, Users, BookOpen, Award } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
  const plans = [
    {
      name: "Training & Internship",
      price: "Contact For Price",
      duration: "4-12 weeks",
      icon: "🎓",
      features: [
        "Live & Recorded Sessions",
        "Project-Based Learning",
        "Industry Mentorship",
        "Internship Certificate",
        "Placement Assistance",
        "Real-World Projects"
      ]
    },
    {
      name: "Workshops & Academic Projects",
      price: "Contact For Price",
      duration: "1, 3, 5, 7 Days Workshops",
      icon: "🔬",
      features: [
        "Hands-on Workshop Sessions",
        "Academic Project Guidance",
        "Industry Expert Mentors",
        "Project Completion Certificate",
        "Research Paper Support",
        "Degree, B.Tech, M.Tech, MCA, PhD Projects"
      ]
    },
    {
      name: "Web & App Development",
      price: "Contact For Price",
      duration: "2-4 weeks delivery",
      icon: "💻",
      features: [
        "Custom Website or App",
        "SEO & Mobile Optimization",
        "API & Database Integration",
        "Free Maintenance (3 Months)",
        "Multiple Revision Rounds",
        "Responsive Design"
      ]
    },
    {
      name: "LMS & EdTech Solutions",
      price: "Contact For Price",
      duration: "3-6 weeks",
      icon: "📚",
      features: [
        "Custom LMS Development",
        "Student & Course Management",
        "Payment Gateway Integration",
        "Live & Recorded Classes Support",
        "Admin Panel & Analytics",
        "Mobile Responsive"
      ]
    }
  ];

  const handleGetStarted = (planName) => {
    const phoneNumber = "917207251404";
    const message = `Hello, I want to discuss about ${planName}. Are you free?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="pricing" id="services">
      <div className="section-container">
        <div className="pricing-badge">
          <span className="badge-star">✨</span>
          <span>Our Services</span>
          <span className="badge-star">✨</span>
        </div>
        
        <h2 className="section-title">
          <span className="gradient-text">Affordable Training & Development Solutions</span>
        </h2>
        <p className="section-subtitle">
          Skill-building, web development, workshops, and LMS solutions designed to empower students & businesses.
        </p>
        
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className="pricing-card">
              {/* Remove popular badge */}
              <div className="pricing-icon">{plan.icon}</div>
              <h3 className="pricing-name">{plan.name}</h3>
              <div className="pricing-price">
                <div className="price contact-price">{plan.price}</div>
                <div className="duration-text">{plan.duration}</div>
              </div>
              <ul className="pricing-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <Check size={16} /> {feature}
                  </li>
                ))}
              </ul>
              <button 
                className="pricing-btn secondary"
                onClick={() => handleGetStarted(plan.name)}
              >
                Get Started →
              </button>
            </div>
          ))}
        </div>
        
        <div className="pricing-footer">
          <div className="footer-feature">
            <Shield size={16} /> Secure Payment
          </div>
          <div className="footer-feature">
            <Clock size={16} /> Flexible Timeline
          </div>
          <div className="footer-feature">
            <Headphones size={16} /> 24/7 Support
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;