import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Database, Server, Cpu, Cloud, 
  Shield, Zap, Globe, Palette, CpuIcon 
} from 'lucide-react';
import './SkillsGrid.css';

const SkillsGrid = () => {
  const skills = {
    frontend: [
      { name: 'React', level: 95, icon: <Code2 />, color: '#61DAFB' },
      { name: 'Next.js', level: 90, icon: <Globe />, color: '#000000' },
      { name: 'TypeScript', level: 88, icon: <Code2 />, color: '#3178C6' },
      { name: 'Three.js', level: 85, icon: <CpuIcon />, color: '#000000' },
      { name: 'Framer Motion', level: 92, icon: <Zap />, color: '#0055FF' }
    ],
    backend: [
      { name: 'Node.js', level: 94, icon: <Server />, color: '#339933' },
      { name: 'Python', level: 90, icon: <Code2 />, color: '#3776AB' },
      { name: 'PostgreSQL', level: 88, icon: <Database />, color: '#336791' },
      { name: 'Redis', level: 85, icon: <Database />, color: '#DC382D' },
      { name: 'Docker', level: 87, icon: <Cloud />, color: '#2496ED' }
    ],
    devops: [
      { name: 'AWS', level: 86, icon: <Cloud />, color: '#FF9900' },
      { name: 'CI/CD', level: 89, icon: <Zap />, color: '#FF6B6B' },
      { name: 'Kubernetes', level: 82, icon: <Server />, color: '#326CE5' },
      { name: 'Security', level: 88, icon: <Shield />, color: '#4CAF50' },
      { name: 'Monitoring', level: 84, icon: <Cpu />, color: '#FF4081' }
    ]
  };

  const SkillBar = ({ skill }) => {
    return (
      <div className="skill-item">
        <div className="skill-header">
          <div className="skill-icon" style={{ color: skill.color }}>
            {skill.icon}
          </div>
          <span className="skill-name">{skill.name}</span>
          <span className="skill-level">{skill.level}%</span>
        </div>
        <div className="skill-bar">
          <motion.div
            className="skill-progress"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ background: skill.color }}
            viewport={{ once: true }}
          />
        </div>
      </div>
    );
  };

  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="skills-header">
          <h2 className="section-title">Tech Arsenal</h2>
          <p className="section-subtitle">
            Mastery across the full stack spectrum
          </p>
        </div>

        <div className="skills-grid">
          {Object.entries(skills).map(([category, skillList], categoryIndex) => (
            <motion.div
              key={category}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="category-title">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </h3>
              <div className="skill-list">
                {skillList.map((skill, index) => (
                  <SkillBar key={index} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="skills-highlights">
          <motion.div
            className="highlight-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="highlight-number">100+</div>
            <div className="highlight-text">Libraries Mastered</div>
          </motion.div>
          
          <motion.div
            className="highlight-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="highlight-number">24/7</div>
            <div className="highlight-text">Learning Mode</div>
          </motion.div>
          
          <motion.div
            className="highlight-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="highlight-number">∞</div>
            <div className="highlight-text">Problem Solving</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsGrid;