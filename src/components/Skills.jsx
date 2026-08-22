import React from 'react';
import { motion } from 'framer-motion';
import { skillsList } from '../data/projects';
import { FiStar } from 'react-icons/fi';

export default function Skills() {
  // Duplicate list to achieve continuous infinite marquee loop
  const marqueeItems = [...skillsList, ...skillsList, ...skillsList];

  return (
    <section className="skills-section" style={{ padding: '80px 0', backgroundColor: 'var(--primary-color)', color: '#F5F1EA', overflow: 'hidden' }}>
      <div className="container" style={{ marginBottom: '40px' }}>
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ color: 'var(--light-accent)', letterSpacing: '0.12em', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px' }}
        >
          <span style={{ width: '20px', height: '2px', backgroundColor: 'var(--accent-color)' }} />
          TECHNICAL CAPABILITIES
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, marginTop: '8px', color: '#FFF' }}
        >
          TECH STACK & SKILLS
        </motion.h2>
      </div>

      {/* Kinetic Marquee Track 1 (Left movement) */}
      <div className="marquee-container" style={{ margin: '20px 0' }}>
        <div className="marquee-content" style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          {marqueeItems.map((skill, index) => (
            <div
              key={`${skill}-${index}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '24px',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 7vw, 6.5rem)',
                fontWeight: 800,
                color: index % 2 === 0 ? '#F5F1EA' : 'transparent',
                WebkitTextStroke: index % 2 === 0 ? 'none' : '1px #D8C9B8',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                cursor: 'pointer',
                transition: 'color 0.3s ease'
              }}
            >
              <span>{skill}</span>
              <FiStar style={{ fontSize: '2rem', color: 'var(--accent-color)' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Kinetic Marquee Track 2 (Right movement) */}
      <div className="marquee-container" style={{ margin: '20px 0' }}>
        <div className="marquee-content" style={{ display: 'flex', alignItems: 'center', gap: '40px', animationDirection: 'reverse' }}>
          {marqueeItems.map((skill, index) => (
            <div
              key={`rev-${skill}-${index}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '24px',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)',
                fontWeight: 800,
                color: index % 3 === 0 ? 'var(--accent-color)' : 'transparent',
                WebkitTextStroke: index % 3 === 0 ? 'none' : '1px rgba(245, 241, 234, 0.4)',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                cursor: 'pointer'
              }}
            >
              <span>{skill}</span>
              <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#D8C9B8', display: 'inline-block' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
