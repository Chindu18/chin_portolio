import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, Sparkles, ChevronLeft, ChevronRight, X } from 'lucide-react';
import './ProjectShowcase.css';

const ProjectShowcase = () => {
  const [activeProject, setActiveProject] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);

  const projects = [
    {
      title: "Neural Network Dashboard",
      category: "Full Stack / AI",
      description: "A real-time neural network visualization dashboard with interactive training simulations and performance analytics.",
      technologies: ["React", "TensorFlow.js", "Node.js", "WebSocket", "D3.js"],
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveLink: "#",
      githubLink: "#",
      features: ["Real-time Training Visualization", "Interactive Node Editing", "Performance Metrics", "Export Models"]
    },
    {
      title: "Quantum E-Commerce",
      category: "E-Commerce / Microservices",
      description: "Scalable e-commerce platform with quantum-resistant encryption and real-time inventory management.",
      technologies: ["Next.js", "NestJS", "Redis", "Docker", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveLink: "#",
      githubLink: "#",
      features: ["Quantum Encryption", "Real-time Updates", "Microservices Architecture", "Auto-scaling"]
    },
    {
      title: "AR Code Editor",
      category: "AR/VR / Development",
      description: "Augmented Reality code editor that allows developers to write and visualize code in 3D space.",
      technologies: ["Three.js", "React", "WebXR", "Monaco Editor", "WebGL"],
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveLink: "#",
      githubLink: "#",
      features: ["3D Code Visualization", "Gesture Controls", "Multi-language Support", "Real-time Collaboration"]
    }
  ];

  const nextProject = () => {
    setActiveProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="projects-header">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Showcasing innovative solutions across the stack
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                setActiveProject(index);
                setPreviewOpen(true);
              }}
            >
              <div className="project-image-wrapper">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="project-image"
                />
                <div className="project-overlay">
                  <span className="view-project-text">Click to View Details</span>
                </div>
                <div className="project-badge">{project.category}</div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-features">
                  <div className="features-title">Key Features</div>
                  <div className="features-list">
                    {project.features.map((feature, i) => (
                      <span key={i} className="feature-item">{feature}</span>
                    ))}
                  </div>
                </div>

                <div className="project-links">
                  <a 
                    href={project.liveLink} 
                    className="project-link"
                    onClick={(e) => e.stopPropagation()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a 
                    href={project.githubLink} 
                    className="project-link"
                    onClick={(e) => e.stopPropagation()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="project-nav">
          <button className="nav-btn" onClick={prevProject}>
            <ChevronLeft size={24} />
          </button>
          
          <div className="nav-dots">
            {projects.map((_, index) => (
              <div
                key={index}
                className={`nav-dot ${index === activeProject ? 'active' : ''}`}
                onClick={() => setActiveProject(index)}
              />
            ))}
          </div>
          
          <button className="nav-btn" onClick={nextProject}>
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Project Preview Modal */}
      {previewOpen && (
        <div className="project-preview">
          <div className="preview-content">
            <button 
              className="preview-close"
              onClick={() => setPreviewOpen(false)}
            >
              <X size={24} />
            </button>
            
            <div className="project-image-wrapper">
              <img 
                src={projects[activeProject].image} 
                alt={projects[activeProject].title}
                className="project-image"
              />
              <div className="project-badge">
                {projects[activeProject].category}
              </div>
            </div>

            <div className="project-content">
              <h3 className="project-title">{projects[activeProject].title}</h3>
              <p className="project-description">
                {projects[activeProject].description}
              </p>
              
              <div className="project-technologies">
                {projects[activeProject].technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-features">
                <div className="features-title">Key Features</div>
                <div className="features-list">
                  {projects[activeProject].features.map((feature, i) => (
                    <span key={i} className="feature-item">{feature}</span>
                  ))}
                </div>
              </div>

              <div className="project-links">
                <a 
                  href={projects[activeProject].liveLink} 
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
                <a 
                  href={projects[activeProject].githubLink} 
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectShowcase;