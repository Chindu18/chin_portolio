import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LoadingScreen.css';

const LoadingScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(() => onLoadingComplete(), 500);
          }, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  const cubeVariants = {
    initial: { rotateX: 0, rotateY: 0 },
    animate: {
      rotateX: 360,
      rotateY: 360,
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  const letterVariants = {
    initial: { opacity: 0, y: 20 },
    animate: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        repeat: Infinity,
        repeatType: "reverse",
        repeatDelay: 1
      }
    })
  };

  const letters = ["C", "H", "I", "N", "R", "A", "M", "A", "N"];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="loading-container">
            {/* 3D Cube Animation */}
            <div className="cube-wrapper">
              <motion.div
                className="cube"
                variants={cubeVariants}
                initial="initial"
                animate="animate"
              >
                <div className="cube-face cube-face-front"></div>
                <div className="cube-face cube-face-back"></div>
                <div className="cube-face cube-face-left"></div>
                <div className="cube-face cube-face-right"></div>
                <div className="cube-face cube-face-top"></div>
                <div className="cube-face cube-face-bottom"></div>
              </motion.div>
            </div>

            {/* Animated Name */}
            <div className="name-animation">
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  className="name-letter"
                  custom={i}
                  variants={letterVariants}
                  initial="initial"
                  animate="animate"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="progress-container">
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                ></motion.div>
              </div>
              <div className="progress-text">
                <span className="progress-percent">{progress}%</span>
                <span className="progress-label">Initializing Portfolio...</span>
              </div>
            </div>

            {/* Particle Background */}
            <div className="particles">
              {Array.from({ length: 50 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="particle"
                  initial={{
                    x: Math.random() * 100 + 'vw',
                    y: Math.random() * 100 + 'vh',
                    scale: Math.random() * 0.5 + 0.5
                  }}
                  animate={{
                    x: Math.random() * 100 + 'vw',
                    y: Math.random() * 100 + 'vh',
                    transition: {
                      duration: Math.random() * 10 + 10,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;