import { X } from 'lucide-react';
import { useState, useEffect } from 'react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const phoneNumber = "917207251404";
  const message = "Hi! I'm interested in your courses. Can you help me?";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className={`whatsapp-container ${!isVisible ? 'hidden' : ''}`}>
        {isOpen && (
          <div className="whatsapp-popup">
            <div className="popup-header">
              <div className="popup-avatar">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                  alt="WhatsApp"
                  width="24"
                  height="24"
                />
              </div>
              <div className="popup-info">
                <h4>Chat with us</h4>
                <p>Typically replies within 5 mins</p>
              </div>
              <button className="popup-close" onClick={() => setIsOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="popup-body">
              <div className="popup-message">
                <p>👋 Hi! 👋</p>
                <p>Have any questions about our courses? We're here to help!</p>
                <p>Click below to start chatting with us on WhatsApp.</p>
              </div>
            </div>
            <div className="popup-footer">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="start-chat-btn"
                onClick={() => setIsOpen(false)}
              >
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                  alt="WhatsApp"
                  width="18"
                  height="18"
                />
                Start WhatsApp Chat
              </a>
            </div>
          </div>
        )}

        <button 
          className={`whatsapp-button ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Chat on WhatsApp"
        >
          <div className="whatsapp-icon">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
              alt="WhatsApp"
              width="32"
              height="32"
            />
          </div>
          <div className="whatsapp-pulse"></div>
          <div className="whatsapp-ring"></div>
        </button>
      </div>
    </>
  );
};

export default WhatsAppButton;