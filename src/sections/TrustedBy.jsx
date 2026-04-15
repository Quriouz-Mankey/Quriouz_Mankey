import './TrustedBy.css';
import { useEffect, useRef, useState } from 'react';

const TrustedBy = () => {
  const softwareCompanies = [
    'mTouch Labs','iPrism Technologies','Melvault software solutions pvt ltd','NTT Data',
    'Zognu Technologies','Miracle Soft Solutions','Antraweb Technologies pvt ltd',
    'Vixspace india pvt ltd','KKEYDOS','AINRATECH','Hanya Technologies','Deloitte',
    'Bhukya software technologies private ltd','Cyanous Software pvt ltd','TCS',
    'InnoWorks Software Solutions','Cape Gemini','Infosys','LTI Mind Tree'
  ];

  const hardwareCompanies = [
    'Bitsilica','MosChip Technologies','Chipsolve Technologies','Kea Semiconductors',
    'Wisig Networks','SmartKosh Technologies','eInfochips','Vaaluka Solutions',
    'Analog Port Pvt Ltd','ASICS Technologies Pvt Ltd','Ample Semiconductors Pvt Ltd',
    'Graphene Semiconductors','SmartSoC Solutions','Lattice Semiconductor',
    'Juntran technologies','AionSi India PVT LTD','SLN technologies',
    'Ambit Semiconductors','Sion semiconductors','Micron'
  ];

  const scrollingSoftware = [...softwareCompanies, ...softwareCompanies, ...softwareCompanies];
  const scrollingHardware = [...hardwareCompanies, ...hardwareCompanies, ...hardwareCompanies];

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const headingText = "Trusted by leading companies & innovative startups";
  const letters = headingText.split('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section className="trusted-by" ref={sectionRef}>
      <div className="section-container">

        {/* Title */}
        <div className="trusted-title-wrapper">
          <h2 className="trusted-title">
            <span className="star-left">✨</span>
            <span className="letters-wrapper">
              {letters.map((letter, index) => (
                <span
                  key={index}
                  className={`letter ${isVisible ? 'animate' : ''} ${letter === ' ' ? 'space' : ''}`}
                  style={{ animationDelay: `${index * 0.03}s` }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </span>
              ))}
            </span>
            <span className="star-right">✨</span>
          </h2>
        </div>

        {/* Software Companies */}
        <div className={`company-section ${isVisible ? 'animate' : ''}`}>
          <div className="section-header">
            <span className="section-icon">💻</span>
            <h3 className="section-heading">Software & IT Companies</h3>
            <span className="section-icon">💻</span>
          </div>
          <div className="logo-slider">
            <div className="logo-slide-track">
              {scrollingSoftware.map((company, index) => (
                <div className="slide" key={`software-${index}`}>
                  <span className={`company-name-text ${index % 2 === 0 ? 'color-blue' : 'color-black'}`}>
                    {company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hardware Companies */}
        <div className={`company-section ${isVisible ? 'animate' : ''}`}>
          <div className="section-header">
            <span className="section-icon">🔧</span>
            <h3 className="section-heading">Hardware & Core Companies</h3>
            <span className="section-icon">🔧</span>
          </div>
          <div className="logo-slider">
            <div className="logo-slide-track reverse">
              {scrollingHardware.map((company, index) => (
                <div className="slide" key={`hardware-${index}`}>
                  <span className={`company-name-text ${index % 2 === 0 ? 'color-blue' : 'color-black'}`}>
                    {company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;