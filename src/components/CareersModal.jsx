import { useState } from 'react';
import { X, Briefcase, GraduationCap, Send, Mail, Phone, User, BookOpen, Calendar, Code, CheckCircle, AlertCircle, Link, FileText, FolderGit2, Plus, Trash2, ChevronDown, Laptop, Cpu } from 'lucide-react';
import emailjs from '@emailjs/browser';
import './CareersModal.css';

const CareersModal = ({ isOpen, onClose }) => {
  const [selectedType, setSelectedType] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState('');
  const [resumeOption, setResumeOption] = useState('link');
  const [projects, setProjects] = useState([{ name: '', description: '' }]);
  const [showPositionDetails, setShowPositionDetails] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    experience: '',
    skills: '',
    portfolio: '',
    resumeLink: '',
    message: ''
  });
  
  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    success: false,
    message: ''
  });

  // Job Positions
  const softwareJobs = [
    { 
      title: "Python Full Stack with AI - Trainer & Developer",
      description: "Master Python, Django, React, AI/ML, and cloud technologies. Train students and develop industry-ready projects.",
      skills: "Python, Django, React, TensorFlow, PyTorch, AWS, MongoDB"
    },
    { 
      title: "Java Full Stack - Trainer & Developer",
      description: "Expert in Java, Spring Boot, Angular/React, and microservices architecture. Guide students and build enterprise applications.",
      skills: "Java, Spring Boot, Hibernate, Angular, MySQL, REST APIs"
    }
  ];

  const coreJobs = [
    { 
      title: "VLSI Design & Verification - Trainer & Developer",
      description: "Specialist in chip design, verification, and semiconductor technologies. Mentor students and work on cutting-edge VLSI projects.",
      skills: "Verilog, SystemVerilog, UVM, FPGA, ASIC, Cadence Tools"
    },
    { 
      title: "Embedded Systems - Trainer & Developer",
      description: "Expert in microcontrollers, RTOS, IoT, and firmware development. Train students and develop embedded solutions.",
      skills: "C/C++, ARM Cortex, Arduino, Raspberry Pi, RTOS, IoT Protocols"
    },
    { 
      title: "Quantum Computing - Trainer & Developer",
      description: "Specialist in quantum algorithms, quantum machine learning, and quantum software development.",
      skills: "Qiskit, Quantum Circuits, Python, Quantum Algorithms, Quantum ML"
    }
  ];

  // Internship Positions
  const softwareInterns = [
    { 
      title: "Python Full Stack with AI - Intern",
      description: "Learn Python, Django, React, and AI/ML fundamentals. Work on live projects with mentorship.",
      skills: "Python, Django, React, AI/ML Basics, Git, MongoDB"
    },
    { 
      title: "Java Full Stack - Intern",
      description: "Gain hands-on experience in Java, Spring Boot, and modern web development.",
      skills: "Java, Spring Boot, HTML/CSS, JavaScript, MySQL, Git"
    }
  ];

  const coreInterns = [
    { 
      title: "VLSI Design & Verification - Intern",
      description: "Learn chip design fundamentals, verification techniques, and industry-standard EDA tools.",
      skills: "Verilog, SystemVerilog, Digital Design, FPGA Basics"
    },
    { 
      title: "Embedded Systems - Intern",
      description: "Explore microcontrollers, sensors, and IoT applications with hands-on projects.",
      skills: "C Programming, Arduino, Raspberry Pi, Sensors, IoT Basics"
    },
    { 
      title: "Quantum Computing - Intern",
      description: "Introduction to quantum computing concepts and programming using Qiskit.",
      skills: "Python, Qiskit, Quantum Circuits, Linear Algebra Basics"
    }
  ];

  const EMAILJS_SERVICE_ID = 'service_sh3lqrc';
  const EMAILJS_CAREER_TEMPLATE_ID = 'template_thaughk';
  const EMAILJS_AUTO_REPLY_TEMPLATE_ID = 'template_d42plry';
  const EMAILJS_PUBLIC_KEY = 'EYRBuerT3FtRBu4Oq';

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setSelectedPosition('');
    setShowPositionDetails(false);
    setResumeOption('link');
    setProjects([{ name: '', description: '' }]);
    setFormData({
      name: '',
      email: '',
      phone: '',
      education: '',
      experience: '',
      skills: '',
      portfolio: '',
      resumeLink: '',
      message: ''
    });
  };

  const handlePositionSelect = (position) => {
    setSelectedPosition(position);
    setShowPositionDetails(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleProjectChange = (index, field, value) => {
    const updatedProjects = [...projects];
    updatedProjects[index][field] = value;
    setProjects(updatedProjects);
  };

  const addProject = () => {
    setProjects([...projects, { name: '', description: '' }]);
  };

  const removeProject = (index) => {
    const updatedProjects = projects.filter((_, i) => i !== index);
    setProjects(updatedProjects);
  };

  const getSelectedPositionDetails = () => {
    const allPositions = [...softwareJobs, ...coreJobs, ...softwareInterns, ...coreInterns];
    return allPositions.find(p => p.title === selectedPosition);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedPosition) {
      setStatus({
        submitted: true,
        submitting: false,
        success: false,
        message: '❌ Please select a position.'
      });
      return;
    }
    
    if (resumeOption === 'link' && !formData.resumeLink) {
      setStatus({
        submitted: true,
        submitting: false,
        success: false,
        message: '❌ Please provide your Google Drive resume link.'
      });
      return;
    }
    
    if (resumeOption === 'project') {
      const hasValidProject = projects.some(p => p.name.trim() && p.description.trim());
      if (!hasValidProject) {
        setStatus({
          submitted: true,
          submitting: false,
          success: false,
          message: '❌ Please add at least one project with name and description.'
        });
        return;
      }
    }
    
    setStatus({
      ...status,
      submitting: true,
      message: ''
    });

    try {
      const selectedPositionDetails = getSelectedPositionDetails();
      
      const adminParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        education: formData.education,
        skills: formData.skills,
        portfolio: formData.portfolio || 'Not provided',
        message: formData.message,
        application_type: selectedType === 'job' ? 'Job Application' : 'Internship Application',
        position: selectedPosition,
        position_description: selectedPositionDetails?.description || '',
        position_technologies: selectedPositionDetails?.skills || '',
        experience: selectedType === 'job' ? formData.experience : 'N/A',
        date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        resume_type: resumeOption === 'link' ? 'Google Drive Link' : 'Project Details'
      };
      
      if (resumeOption === 'link') {
        adminParams.resume_link = formData.resumeLink || 'Not provided';
      } else {
        adminParams.project_name = projects[0]?.name || 'Not provided';
        adminParams.project_description = projects[0]?.description || 'Not provided';
        adminParams.projects_count = projects.length.toString();
      }

      const adminResult = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CAREER_TEMPLATE_ID,
        adminParams,
        EMAILJS_PUBLIC_KEY
      );
      
      const autoReplyParams = {
        from_name: formData.name,
        from_email: formData.email,
        application_type: selectedType === 'job' ? 'Job Application' : 'Internship Application',
        position: selectedPosition,
        date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        to_email: formData.email
      };
      
      const autoReplyResult = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_AUTO_REPLY_TEMPLATE_ID,
        autoReplyParams,
        EMAILJS_PUBLIC_KEY
      );
      
      if (adminResult.status === 200 && autoReplyResult.status === 200) {
        setStatus({
          submitted: true,
          submitting: false,
          success: true,
          message: '✅ Application submitted successfully! Check your email for confirmation.'
        });
        
        setTimeout(() => {
          setStatus({
            submitted: false,
            submitting: false,
            success: false,
            message: ''
          });
          setSelectedType(null);
          setSelectedPosition('');
          setShowPositionDetails(false);
          setResumeOption('link');
          setProjects([{ name: '', description: '' }]);
          setFormData({
            name: '',
            email: '',
            phone: '',
            education: '',
            experience: '',
            skills: '',
            portfolio: '',
            resumeLink: '',
            message: ''
          });
          onClose();
        }, 3000);
      } else {
        throw new Error('Email sending failed');
      }
      
    } catch (error) {
      console.error('Submission failed:', error);
      setStatus({
        submitted: true,
        submitting: false,
        success: false,
        message: '❌ Something went wrong. Please try again or call us at +91 72072 51404.'
      });
    }
  };

  if (!isOpen) return null;

  const softwarePositions = selectedType === 'job' ? softwareJobs : softwareInterns;
  const corePositions = selectedType === 'job' ? coreJobs : coreInterns;
  const selectedDetails = getSelectedPositionDetails();

  return (
    <div className="careers-modal-overlay" onClick={onClose}>
      <div className="careers-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="careers-modal-header">
          <h2>Join Our Team</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {!selectedType ? (
          <div className="type-selection">
            <p className="type-description">Choose the opportunity that fits you best</p>
            <div className="type-cards">
              <div className="type-card" onClick={() => handleTypeSelect('job')}>
                <div className="type-icon">
                  <Briefcase size={48} />
                </div>
                <h3>Job Opportunity</h3>
                <p>For experienced professionals</p>
                <ul className="type-details">
                  <li>✓ 1-2 years experience</li>
                  <li>✓ Industry experts</li>
                  <li>✓ Competitive salary</li>
                  <li>✓ Growth opportunities</li>
                </ul>
                <button className="select-btn">Apply Now →</button>
              </div>
              
              <div className="type-card" onClick={() => handleTypeSelect('internship')}>
                <div className="type-icon">
                  <GraduationCap size={48} />
                </div>
                <h3>Internship</h3>
                <p>For freshers & students</p>
                <ul className="type-details">
                  <li>✓ No experience required</li>
                  <li>✓ Hands-on training</li>
                  <li>✓ Certificate provided</li>
                  <li>✓ Stipend (Paid/Unpaid)</li>
                </ul>
                <button className="select-btn">Apply Now →</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="application-form">
            <div className="form-header">
              <button className="back-btn" onClick={() => setSelectedType(null)}>
                ← Back
              </button>
              <h3>{selectedType === 'job' ? 'Job Application' : 'Internship Application'}</h3>
              <div className="type-badge">
                {selectedType === 'job' ? 'Experienced' : 'Fresher'}
              </div>
            </div>
            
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
            
            <form onSubmit={handleSubmit}>
              {/* Two Column Layout for Software and Core */}
              <div className="positions-two-column">
                {/* Software Positions */}
                <div className="position-column">
                  <div className="column-header">
                    <Laptop size={20} />
                    <span>Software & IT</span>
                  </div>
                  <div className="position-list">
                    {softwarePositions.map((position, idx) => (
                      <div 
                        key={idx}
                        className={`position-option ${selectedPosition === position.title ? 'active' : ''}`}
                        onClick={() => handlePositionSelect(position.title)}
                      >
                        <span>{position.title}</span>
                        <ChevronDown size={16} />
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Core Positions */}
                <div className="position-column">
                  <div className="column-header">
                    <Cpu size={20} />
                    <span>Core & Electronics</span>
                  </div>
                  <div className="position-list">
                    {corePositions.map((position, idx) => (
                      <div 
                        key={idx}
                        className={`position-option ${selectedPosition === position.title ? 'active' : ''}`}
                        onClick={() => handlePositionSelect(position.title)}
                      >
                        <span>{position.title}</span>
                        <ChevronDown size={16} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Position Details Card */}
              {showPositionDetails && selectedDetails && (
                <div className="position-details-card">
                  <h4>{selectedDetails.title}</h4>
                  <p className="details-desc">{selectedDetails.description}</p>
                  <div className="details-skills">
                    <strong>Required Skills:</strong>
                    <div className="skills-tags">
                      {selectedDetails.skills.split(', ').map((skill, idx) => (
                        <span key={idx} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {/* Application Form - Only shows after position is selected */}
              {showPositionDetails && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label><User size={16} /> Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label><Mail size={16} /> Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label><Phone size={16} /> Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label><BookOpen size={16} /> Education *</label>
                      <select
                        name="education"
                        value={formData.education}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Education</option>
                        <option>B.Tech / B.E - Computer Science</option>
                        <option>B.Tech / B.E - Electronics</option>
                        <option>B.Tech / B.E - Electrical</option>
                        <option>M.Tech / M.E</option>
                        <option>BCA / MCA</option>
                        <option>Diploma</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  
                  {selectedType === 'job' && (
                    <div className="form-group">
                      <label><Calendar size={16} /> Years of Experience *</label>
                      <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Experience</option>
                        <option>0-1 years</option>
                        <option>1-2 years</option>
                        <option>2-3 years</option>
                        <option>3-5 years</option>
                        <option>5+ years</option>
                      </select>
                    </div>
                  )}
                  
                  <div className="form-group">
                    <label><Code size={16} /> Skills *</label>
                    <input
                      type="text"
                      name="skills"
                      value={formData.skills}
                      onChange={handleChange}
                      placeholder="Python, Java, VLSI, Embedded, etc."
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label><FolderGit2 size={16} /> Portfolio / GitHub / LinkedIn URL</label>
                    <input
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleChange}
                      placeholder="https://github.com/yourusername"
                    />
                  </div>
                  
                  {/* Resume/Project Section */}
                  <div className="resume-options">
                    <div className="resume-tabs">
                      <button
                        type="button"
                        className={`resume-tab ${resumeOption === 'link' ? 'active' : ''}`}
                        onClick={() => setResumeOption('link')}
                      >
                        <Link size={16} />
                        Google Drive Link
                      </button>
                      <button
                        type="button"
                        className={`resume-tab ${resumeOption === 'project' ? 'active' : ''}`}
                        onClick={() => setResumeOption('project')}
                      >
                        <FileText size={16} />
                        Project Details
                      </button>
                    </div>
                    
                    <div className={`option-content ${resumeOption === 'link' ? 'active' : 'disabled'}`}>
                      <div className="form-group">
                        <label><Link size={16} /> Google Drive Resume Link *</label>
                        <input
                          type="url"
                          name="resumeLink"
                          value={formData.resumeLink}
                          onChange={handleChange}
                          placeholder="https://drive.google.com/file/d/..."
                          disabled={resumeOption !== 'link'}
                          required={resumeOption === 'link'}
                        />
                        <span className="field-hint">
                          🔗 Make sure the link is set to "Anyone with the link can view"
                        </span>
                      </div>
                    </div>
                    
                    <div className={`option-content ${resumeOption === 'project' ? 'active' : 'disabled'}`}>
                      <div className="projects-section">
                        <label>Your Projects *</label>
                        {projects.map((project, index) => (
                          <div key={index} className="project-item">
                            <div className="project-header">
                              <span className="project-number">Project {index + 1}</span>
                              {projects.length > 1 && resumeOption === 'project' && (
                                <button
                                  type="button"
                                  className="remove-project"
                                  onClick={() => removeProject(index)}
                                >
                                  <Trash2 size={14} />
                                </button>
                              )}
                            </div>
                            <input
                              type="text"
                              placeholder="Project Name"
                              value={project.name}
                              onChange={(e) => handleProjectChange(index, 'name', e.target.value)}
                              disabled={resumeOption !== 'project'}
                              required={resumeOption === 'project'}
                            />
                            <textarea
                              placeholder="Project Description (technologies used, your role, key features)"
                              value={project.description}
                              onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                              rows="3"
                              disabled={resumeOption !== 'project'}
                              required={resumeOption === 'project'}
                            ></textarea>
                          </div>
                        ))}
                        {resumeOption === 'project' && (
                          <button
                            type="button"
                            className="add-project-btn"
                            onClick={addProject}
                          >
                            <Plus size={16} />
                            Add Another Project
                          </button>
                        )}
                        <span className="field-hint">
                          📝 Tell us about your projects. Add as many as you want!
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Why should we hire you? *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Tell us about your skills, achievements, and why you're interested in this position..."
                      required
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="submit-application"
                    disabled={status.submitting}
                  >
                    {status.submitting ? (
                      <>Submitting... <div className="spinner"></div></>
                    ) : (
                      <>Apply Now <Send size={18} /></>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareersModal;