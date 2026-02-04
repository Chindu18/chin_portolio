import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import AnimatedBackground from './components/AnimatedBackground/AnimatedBackground';
import Navigation from './components/Navigation/Navigation';
import HeroSection from './components/HeroSection/HeroSection';
import ProjectShowcase from './components/ProjectShowcase/ProjectShowcase';
import SkillsGrid from './components/SkillsGrid/SkillsGrid';
import ContactForm from './components/ContactForm/ContactForm';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onLoadingComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatedBackground />
            <Navigation />
            <main>
              <HeroSection />
              <ProjectShowcase />
              <SkillsGrid />
              <ContactForm />
            </main>
            
            <footer className="footer">
              <div className="container">
                <div className="footer-content">
                  <div className="footer-logo">Chinraman</div>
                  <p className="footer-text">
                    Full Stack Engineer • UI/UX Designer • Problem Solver
                  </p>
                  <div className="footer-social">
                    <a href="#" className="social-link">GitHub</a>
                    <a href="#" className="social-link">LinkedIn</a>
                    <a href="#" className="social-link">Twitter</a>
                    <a href="#" className="social-link">Dribbble</a>
                  </div>
                  <p className="footer-copyright">
                    © {new Date().getFullYear()} Chinraman. All rights reserved.
                  </p>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;