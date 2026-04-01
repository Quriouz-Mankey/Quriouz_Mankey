import { Mail, Phone, MapPin, Send, Rocket, Award, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import './ContactSection.css';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  });
  
  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    success: false,
    message: ''
  });

  const EMAILJS_SERVICE_ID = 'service_tsbdtqk';      // Your Service ID
  const EMAILJS_TEMPLATE_ID = 'template_grkgsek';    // Your Admin Template ID
  const EMAILJS_AUTO_REPLY_ID = 'template_twr5x35';  // Your Auto-Reply Template ID
  const EMAILJS_PUBLIC_KEY = 'vcUNKTFrLZYD45z8o';         // Your Public Key

  // WhatsApp Integration Function
  const handleWhatsAppConsultation = () => {
    const phoneNumber = "917207251404"; // Remove the + sign, keep only numbers
    const message = "Hello Quriouz Mankey! I'm interested in booking a free career consultation. Could you please guide me?";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setStatus({
      ...status,
      submitting: true,
      message: ''
    });

    try {
      // 1. Send email to admin
      const adminParams = {
        from_name: formData.name,        // Matches {{from_name}} in template
        from_email: formData.email,      // Matches {{from_email}} in template
        phone: formData.phone,           // Matches {{phone}} in template
        course: formData.course,         // Matches {{course}} in template
        message: formData.message,       // Matches {{message}} in template
        date: new Date().toLocaleString() // Optional, add to template if needed
      };

      console.log('Sending admin email...');
      
      const adminResult = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        adminParams,
        EMAILJS_PUBLIC_KEY
      );

      console.log('Admin email sent:', adminResult);

      // 2. Send auto-reply to user
      const autoReplyParams = {
        from_name: formData.name,        // Matches {{from_name}} in template
        course: formData.course,         // Matches {{course}} in template
        message: formData.message,       // Matches {{message}} in template
        to_email: formData.email         // Matches {{to_email}} in template (To Email field)
      };

      console.log('Sending auto-reply to:', formData.email);
      
      const autoReplyResult = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_AUTO_REPLY_ID,
        autoReplyParams,
        EMAILJS_PUBLIC_KEY
      );

      console.log('Auto-reply sent:', autoReplyResult);

      setStatus({
        submitted: true,
        submitting: false,
        success: true,
        message: '✅ Message sent successfully! Check your email for confirmation.'
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: '',
        message: ''
      });
      
      setTimeout(() => {
        setStatus({
          ...status,
          submitted: false,
          success: false,
          message: ''
        });
      }, 5000);
      
    } catch (error) {
      console.error('Error:', error);
      console.log('Error text:', error.text);
      
      setStatus({
        submitted: true,
        submitting: false,
        success: false,
        message: `❌ ${error.text || 'Something went wrong. Please try again or call us at +91 72072 51404.'}`
      });
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">
        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-form-container">
            <h3 className="contact-title">Get in Touch</h3>
            <p className="contact-subtitle">
              Have questions or want to start your project? Fill out the form below, and we'll get back to you shortly!
            </p>
            
            {status.submitted && (
              <div className={`status-message ${status.success ? 'success' : 'error'}`}>
                {status.success ? (
                  <>
                    <CheckCircle size={18} />
                    <span>{status.message}</span>
                  </>
                ) : (
                  <>
                    <AlertCircle size={18} />
                    <span>{status.message}</span>
                  </>
                )}
              </div>
            )}
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <input 
                type="text" 
                name="name"
                placeholder="Your Name" 
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input 
                type="email" 
                name="email"
                placeholder="Email Address" 
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input 
                type="tel" 
                name="phone"
                placeholder="Phone Number (with country code)" 
                className="form-input"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <select 
                name="course"
                className="form-input"
                value={formData.course}
                onChange={handleChange}
                required
              >
                <option value="">Select Course Interest</option>
                <option>Python Full Stack Development</option>
                <option>Java Full Stack Development</option>
                <option>VLSI Design & Verification</option>
                <option>Embedded Systems</option>
                <option>AI & Machine Learning</option>
                <option>Quantum Computing</option>
               
              </select>
              <textarea 
                rows="4" 
                name="message"
                placeholder="Your Message" 
                className="form-textarea"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <button 
                type="submit" 
                className="submit-btn"
                disabled={status.submitting}
              >
                {status.submitting ? (
                  <>Sending... <div className="spinner"></div></>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </div>
          
          {/* CTA Section */}
          <div className="cta-container">
            <div className="cta-card">
              <h3>Ready to level up your career?</h3>
              <p>
                Book a free career consultation today and let's discuss how we can help you master 
                in-demand tech skills and accelerate your professional growth.
              </p>
              
              <div className="cta-features">
                <div className="cta-feature">
                  <Rocket size={20} />
                  <span>Industry-Focused Training</span>
                </div>
                <div className="cta-feature">
                  <Award size={20} />
                  <span>Expert Mentorship</span>
                </div>
                <div className="cta-feature">
                  <Users size={20} />
                  <span>Real-World Projects</span>
                </div>
              </div>
              
              {/* WhatsApp Button - Updated */}
              <button className="btn-cta-large" onClick={handleWhatsAppConsultation}>
                Book Free Consultation →
              </button>
              
              <div className="contact-info">
                <div className="info-item">
                  <Mail size={18} />
                  <span>connect@quriouzmankey.com</span>
                </div>
                <div className="info-item">
                  <Phone size={18} />
                  <span>+91 72072 51404</span>
                </div>
                <div className="info-item">
                  <MapPin size={18} />
                  <span>MIG - 328, Road No. 4, KPHB, Hyderabad</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;