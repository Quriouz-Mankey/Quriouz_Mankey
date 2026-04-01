import { SocialIcon } from 'react-social-icons';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="brand-name">Quriouz Mankey</div>
          <p className="brand-desc">Empowering careers through internships, training, and digital solutions.</p>
        </div>

        <div className="footer-links-row">
          <div className="footer-col">
            <h4>Contact</h4>
            <p>✉️ connect@quriouzmankey.com</p>
            <p>📞 +91 72072 51404 </p>
            <p>📞  +91 72072 29296</p>

            <p>📍 MIG-328, Road NO.4,KPHB Colony,Kukatpally, Hyderabad 500085</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="#about">About Us</a>
            <a href="#courses">Courses</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <a href="#training">Training & Internship</a>
            <a href="#workshops">Workshops</a>
            <a href="#webdev">Web & App Development</a>
            <a href="#lms">LMS & EdTech Solutions</a>
          </div>

          <div className="footer-col">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <div className="social-item">
                <SocialIcon 
                  url="https://www.youtube.com/@quriouzmankeyofficial" 
                  target="_blank"
                  rel="noopener noreferrer"
                  bgColor="#FF0000"
                  fgColor="white"
                  style={{ width: 36, height: 36 }}
                  className="social-icon"
                />
                <span>YouTube</span>
              </div>
              <div className="social-item">
                <SocialIcon 
                  url="https://www.instagram.com/quriouz_mankey/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  bgColor="#E4405F"
                  fgColor="white"
                  style={{ width: 36, height: 36 }}
                  className="social-icon"
                />
                <span>Instagram</span>
              </div>
              <div className="social-item">
                <SocialIcon 
                  url="https://www.linkedin.com/company/quriouzmankey-connect" 
                  target="_blank"
                  rel="noopener noreferrer"
                  bgColor="#0A66C2"
                  fgColor="white"
                  style={{ width: 36, height: 36 }}
                  className="social-icon"
                />
                <span>LinkedIn</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Quriouz Mankey Pvt Ltd. All rights reserved.</p>
          <p className="credit">Developed with ❤️ </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;