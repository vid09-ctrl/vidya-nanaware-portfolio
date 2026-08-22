import React from 'react';
import { motion } from 'framer-motion';
import portraitImg from '../assets/portrait.png';
import { FiArrowDown } from 'react-icons/fi';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="hero-section" style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: 'calc(var(--nav-height) + 20px)', position: 'relative' }}>
      <div className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: '40px' }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ width: '100%', maxWidth: '1100px' }}
        >
          {/* Subtitle / Role pills */}
          <motion.div variants={itemVariants} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <span className="tag-pill">Python Developer</span>
            <span className="tag-pill" style={{ backgroundColor: 'rgba(232, 106, 51, 0.08)', color: 'var(--accent-color)', borderColor: 'rgba(232, 106, 51, 0.2)' }}>Web Developer</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)', fontWeight: 400 }}>
              Django • React • JavaScript
            </span>
          </motion.div>

          {/* Refined Airy Editorial Headline */}
          <motion.div variants={itemVariants} className="hero-typography-container" style={{ marginBottom: '40px' }}>
            <h1
              className="hero-title"
              style={{
                fontSize: 'clamp(2.8rem, 6.2vw, 5.4rem)',
                fontWeight: 300,
                color: 'var(--text-color)',
                lineHeight: 1.25,
                letterSpacing: '-0.02em'
              }}
            >
              <span style={{ fontWeight: 400, color: 'var(--text-color)' }}>I build </span>
              <span
                style={{
                  fontFamily: 'var(--font-serif-italic)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: 'var(--primary-color)',
                  marginRight: '14px'
                }}
              >
                digital
              </span>
              {/* Organic Integrated Profile Circle */}
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: 'inline-block',
                  width: 'clamp(55px, 6.5vw, 95px)',
                  height: 'clamp(55px, 6.5vw, 95px)',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid var(--primary-color)',
                  boxShadow: '0 8px 25px rgba(139, 38, 53, 0.15)',
                  verticalAlign: 'middle',
                  margin: '0 12px 6px 4px'
                }}
              >
                <img
                  src={portraitImg}
                  alt="Vidya Nanaware"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </motion.span>
              <br />
              <span style={{ fontWeight: 400, color: 'var(--text-color)' }}>experiences.</span>
            </h1>
          </motion.div>

          {/* Intro Description & CTA */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', alignItems: 'end' }}>
            <motion.p
              variants={itemVariants}
              style={{
                fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)',
                color: 'var(--muted-color)',
                fontWeight: 400,
                maxWidth: '480px',
                lineHeight: 1.6
              }}
            >
              Building modern, functional and visually engaging web experiences with clean code and high aesthetic standards.
            </motion.p>

            <motion.div variants={itemVariants} style={{ display: 'flex', gap: '16px', justifyContent: 'flex-start' }}>
              <a href="#work" className="btn-editorial">
                <span>View Selected Work</span>
              </a>
              <a href="#contact" className="btn-editorial btn-outline">
                <span>Let's Talk</span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        style={{
          paddingBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '18px',
        }}
        className="container"
      >
        <span style={{ fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.06em', color: 'var(--muted-color)', textTransform: 'uppercase' }}>
          BASED IN INDIA • AVAILABLE FOR WORK
        </span>
        <a
          href="#intro"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
            color: 'var(--text-color)',
            fontSize: '0.78rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
          }}
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <FiArrowDown style={{ fontSize: '0.95rem', color: 'var(--accent-color)' }} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
