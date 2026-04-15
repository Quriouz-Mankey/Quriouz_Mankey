import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import './BatchPopup.css';

// Import your batch poster image
import batchPoster from '../assets/batch.png';

const BatchPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has already closed the popup in this session
    const hasSeenPopup = sessionStorage.getItem('batchPopupSeen');
    
    if (!hasSeenPopup) {
      // Show popup after 1 second
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    // Store in session storage so it doesn't reappear during this session
    sessionStorage.setItem('batchPopupSeen', 'true');
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="batch-popup-overlay" onClick={handleOverlayClick}>
      <div className="batch-popup-container">
        <button className="batch-popup-close" onClick={handleClose}>
          <X size={20} />
        </button>
        <div className="batch-popup-content">
          <img 
            src={batchPoster} 
            alt="New Batch - Python Full Stack with Machine Learning starting May 8th"
            className="batch-popup-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://via.placeholder.com/500x600/073068/00CCFF?text=Batch+Poster+Not+Found";
            }}
          />
        </div>
        <div className="batch-popup-footer">
          <button className="batch-popup-btn" onClick={handleClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default BatchPopup;