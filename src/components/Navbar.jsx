import { useState } from 'react';
import { Menu, X, Mail, Phone, Megaphone, Clock } from 'lucide-react';
import './Navbar.css';
import CareersModal from './CareersModal';

// Import logo - MAKE SURE THE PATH IS CORRECT
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showCareersModal, setShowCareersModal] = useState(false);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  const handleCareersClick = (e) => {
    e.preventDefault();
    setShowCareersModal(true);
    setIsOpen(false);
  };

  const closeModal = () => {
    setShowCareersModal(false);
  };

  const navLinks = [
    { name: 'Home', action: scrollToTop },
    { name: 'About', id: 'about' },
    { name: 'Courses', id: 'courses' },
    { name: 'Services', id: 'services' },
    { name: 'Contact', id: 'contact' },
    { name: ' Job/Internship', action: handleCareersClick },
  ];

  return (
    <>
      <nav className="navbar">

        {/* Top Row - Announcement (left) + Contact Info (right) */}
        <div className="navbar-top">
          <div className="nav-container-top">

            {/* Left - Scrolling Announcement */}
            <div className="announcement-inline">
              <div className="announcement-track-inline">
                <span className="announcement-text-inline">
                  <Megaphone size={14} className="announcement-megaphone-icon" />
                  New batch for Python Full Stack Development with Machine Learning starting 4th May 2026 : Enroll Now Limited Seats only!
                  <Clock size={14} className="announcement-clock-icon" />
                </span>
                <span className="announcement-text-inline">
                  <Megaphone size={14} className="announcement-megaphone-icon" />
                  New batch for Python Full Stack with Machine Learning starting 4th May 2026 : Enroll Now Limited Seats only!
                  <Clock size={14} className="announcement-clock-icon" />
                </span>
              </div>
            </div>

            {/* Right - Contact Info (untouched) */}
            <div className="contact-info-top">
              <a href="mailto:connect@quriouzmankey.com" className="contact-link-top">
                <Mail size={14} />
                <span>connect@quriouzmankey.com</span>
              </a>
              <a href="tel:+917207251404" className="contact-link-top">
                <Phone size={14} />
                <span>+91 72072 51404</span>
              </a>
              <a href="tel:+917207229296" className="contact-link-top">
                <Phone size={14} />
                <span>+91 72072 29296</span>
              </a>
            </div>

          </div>
        </div>

        {/* Main Navbar - Logo, Links and Button */}
        <div className="navbar-main">
          <div className="nav-container">
            {/* Left - Logo and Text */}
            <div className="logo" onClick={scrollToTop}>
              {!imageError ? (
                <img
                  src={logo}
                  alt="Quriouz Mankey Logo"
                  className="logo-image"
                  onError={() => {
                    console.log('Failed to load logo');
                    setImageError(true);
                  }}
                />
              ) : (
                <Megaphone size={28} color="#073068" />
              )}
              <span className="logo-text">Quriouz Mankey</span>
            </div>

            {/* Center - Navigation Links */}
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.id ? `#${link.id}` : '#'}
                    onClick={(e) => link.action ? link.action(e) : scrollToSection(e, link.id)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Right - Demo Button */}
            <button
              className="btn-demo"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Free Demo
            </button>

            {/* Mobile Menu Button */}
            <div className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="mobile-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.id ? `#${link.id}` : '#'}
                onClick={(e) => {
                  if (link.action) {
                    link.action(e);
                  } else if (link.id) {
                    scrollToSection(e, link.id);
                  }
                }}
              >
                {link.name}
              </a>
            ))}
            <div className="mobile-contact">
              <a href="mailto:connect@quriouzmankey.com" className="mobile-contact-link">
                <Mail size={16} />
                <span>connect@quriouzmankey.com</span>
              </a>
              <a href="tel:+917207251404" className="mobile-contact-link">
                <Phone size={16} />
                <span>+91 72072 51404</span>
              </a>
              <a href="tel:+917207229296" className="mobile-contact-link">
                <Phone size={16} />
                <span>+91 72072 29296</span>
              </a>
            </div>
            <button
              className="btn-demo-mobile"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                setIsOpen(false);
              }}
            >
              Book Free Demo
            </button>
          </div>
        )}
      </nav>

      {/* Careers Modal */}
      <CareersModal isOpen={showCareersModal} onClose={closeModal} />
    </>
  );
};

export default Navbar;