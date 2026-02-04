import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Cpu, Sparkles, ChevronDown } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  const [textIndex, setTextIndex] = useState(0);
  const texts = [
    "Full Stack Engineer",
    "UI/UX Enthusiast",
    "Problem Solver",
    "Tech Innovator"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [texts.length]);

  const floatingIcons = [
    { icon: <Code2 size={40} />, delay: 0, x: '10%', y: '20%' },
    { icon: <Server size={40} />, delay: 0.5, x: '85%', y: '30%' },
    { icon: <Database size={40} />, delay: 1, x: '15%', y: '70%' },
    { icon: <Cpu size={40} />, delay: 1.5, x: '80%', y: '80%' },
  ];

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles size={16} />
            <span>Welcome to my digital space</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hi, I'm <span className="gradient-text">Chinraman</span>
          </motion.h1>

          <motion.div
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-rotator">
              <span className="static-text">Creative</span>
              <div className="rotating-text">
                {texts.map((text, index) => (
                  <span
                    key={index}
                    className={`rotating-text-item ${index === textIndex ? 'active' : ''}`}
                  >
                    {text}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            I craft exceptional digital experiences with cutting-edge technologies.
            From backend architecture to pixel-perfect frontends, I bring ideas to life.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <button className="btn btn-primary">
              View Projects
              <div className="btn-glow"></div>
            </button>
            <button className="btn btn-secondary">
              Contact Me
            </button>
          </motion.div>

          <motion.div
            className="stats-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Exp</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">∞</div>
              <div className="stat-label">Passion</div>
            </div>
          </motion.div>
        </div>

        {/* Floating Icons */}
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            className="floating-icon"
            style={{ left: item.x, top: item.y }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: [0, -20, 0]
            }}
            transition={{
              delay: item.delay,
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}

        {/* Scroll Indicator */}
        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;