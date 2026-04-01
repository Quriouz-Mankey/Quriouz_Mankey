import './Technologies.css';

const Technologies = () => {
  const techs = [
    { name: "Python", icon: "🐍" },
    { name: "Java", icon: "☕" },
    { name: "Django", icon: "🎸" },
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "MongoDB", icon: "🍃" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "JavaScript", icon: "📜" },
    { name: "GitHub", icon: "🐙" },
    { name: "Figma", icon: "🎨" },
    { name: "Node.js", icon: "🟢" },
    { name: "TypeScript", icon: "📘" },
    { name: "AWS", icon: "☁️" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "⎈" }
  ];

  // Duplicate for seamless infinite scroll
  const scrollingTechs = [...techs, ...techs, ...techs, ...techs];

  return (
    <section className="technologies">
      <div className="section-container">
        <div className="tech-badge">
          <span className="badge-star">✨</span>
          <span>Technologies We Use</span>
          <span className="badge-star">✨</span>
        </div>
        
        <h2 className="section-title">
         <span className="gradient-text">   Powering the Future of Tech</span>
        </h2>
        <p className="section-subtitle">
          Our training programs leverage cutting-edge tools and industry-standard frameworks
        </p>
        
        {/* Horizontal Scrolling Tech Slider */}
        <div className="tech-slider">
          <div className="tech-track">
            {scrollingTechs.map((tech, index) => (
              <div key={index} className="tech-item">
                <div className="tech-icon-wrapper">
                  <span className="tech-icon">{tech.icon}</span>
                </div>
                <span className="tech-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;