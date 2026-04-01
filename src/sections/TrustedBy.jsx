import './TrustedBy.css';

const TrustedBy = () => {
  // Software Companies
  const softwareCompanies = [
    'mTouch Labs',
    'iPrism Technologies',
    'Melvault software solutions pvt ltd',
    'NTT Data',
    'Zognu Technologies',
    'Miracle Soft Solutions',
    'Antraweb Technologies pvt ltd',
    'Vixspace india pvt ltd',
    'KKEYDOS',
    'AINRATECH',
    'Hanya Technologies',
    'Deloitte',
    'Bhukya software technologies private ltd',
    'Cyanous Software pvt ltd',
    'TCS',
    'InnoWorks Software Solutions',
    'Cape Gemini',
    'Infosys',
    'LTI Mind Tree'
  ];

  // Hardware / Core Companies
  const hardwareCompanies = [
   'Bitsilica',
    'MosChip Technologies',
    'Chipsolve Technologies',
    'Kea Semiconductors',
    'Wisig Networks',
    'SmartKosh Technologies',
    'eInfochips',
    'Vaaluka Solutions',
    'Analog Port Pvt Ltd',
    'ASICS Technologies Pvt Ltd',
    'Ample Semiconductors Pvt Ltd',
    'Graphene Semiconductors',
    'SmartSoC Solutions',
    'Lattice Semiconductor',
    'Juntran technologies',
    'AionSi India PVT LTD',
    'SLN technologies',
    'Ambit Semiconductors',
    'Sion semiconductors',
    'Micron'
  ];

  // Duplicate for smooth scrolling
  const scrollingSoftware = [...softwareCompanies, ...softwareCompanies, ...softwareCompanies];
  const scrollingHardware = [...hardwareCompanies, ...hardwareCompanies, ...hardwareCompanies];

  return (
    <section className="trusted-by">
      <div className="section-container">
        <p className="trusted-title"> Trusted by leading companies & innovative startups</p>
        
        {/* Software Companies Section */}
        <div className="company-section">
          <div className="section-header">
            <span className="section-icon"></span>
            <h3 className="section-heading">Software & IT Companies</h3>
            <span className="section-icon"></span>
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

        {/* Hardware / Core Companies Section */}
        <div className="company-section">
          <div className="section-header">
            <span className="section-icon"></span>
            <h3 className="section-heading">Hardware & Core Companies</h3>
            <span className="section-icon"></span>
          </div>
          <div className="logo-slider">
            <div className="logo-slide-track">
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