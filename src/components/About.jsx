import React from 'react';
import { motion } from 'framer-motion';
import portraitImg from '../assets/portrait.png';
import { FiCode, FiLayers, FiDatabase, FiShoppingBag, FiCheckCircle } from 'react-icons/fi';

export default function About() {
  const highlights = [
    { title: '1+ Year Experience', desc: 'Active full-stack web and backend software development.' },
    { title: 'Python & Django', desc: 'Robust ORM, database caching, authentication, RESTful APIs.' },
    { title: 'React & Modern JS', desc: 'Dynamic, responsive client interfaces with smooth UX.' },
    { title: 'E-Commerce Solutions', desc: 'Bespoke Shopify theme Liquid design and custom features.' }
  ];

  return (
    <section id="about" className="section-padding" style={{ backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 450px) 1fr', gap: '80px', alignItems: 'center' }} className="about-grid">

          {/* Left Large Portrait Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative' }}
          >
            <div style={{
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 25px 50px rgba(23, 23, 23, 0.12)',
              border: '2px solid var(--primary-color)',
              position: 'relative'
            }}>
              <img
                src={portraitImg}
                alt="Vidya Nanaware - Web Developer"
                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '24px',
                background: 'linear-gradient(0deg, rgba(23, 23, 23, 0.85) 0%, rgba(23, 23, 23, 0) 100%)',
                color: '#FFF'
              }}>
                <span style={{ fontSize: '0.8rem', letterSpacing: '0.1em', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-color)' }}>
                  VIDYA NANAWARE
                </span>
                <p style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--light-accent)' }}>
                  Python & Web Developer
                </p>
              </div>
            </div>

            {/* Experience Floating Badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                backgroundColor: 'var(--primary-color)',
                color: '#FFF',
                padding: '20px 24px',
                borderRadius: '16px',
                boxShadow: '0 15px 30px rgba(139, 38, 53, 0.3)',
                textAlign: 'center'
              }}
              className="about-exp-badge"
            >
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, lineHeight: 1, display: 'block' }}>1+</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>YEAR EXP.</span>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="section-tag"
            >
              ABOUT ME
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="section-title"
              style={{ marginBottom: '24px' }}
            >
              HELLO, I'M VIDYA.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{ fontSize: '1.25rem', fontWeight: 500, color: 'var(--text-color)', lineHeight: 1.5, marginBottom: '24px' }}
            >
              I'm a Web Developer focused on building clean, functional and engaging digital experiences.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{ color: 'var(--muted-color)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '40px' }}
            >
              With specialized expertise in <strong style={{ color: 'var(--primary-color)' }}>Python, Django, React, JavaScript, and Shopify</strong>, I transform complex ideas into intuitive web solutions. My approach combines robust backend data management (PostgreSQL, REST APIs) with editorial frontend craftsmanship.
            </motion.p>

            {/* Feature Highlights Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '40px' }}>
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                  style={{
                    padding: '20px',
                    backgroundColor: 'var(--bg-color)',
                    borderRadius: '14px',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <FiCheckCircle style={{ color: 'var(--accent-color)', fontSize: '1.25rem', marginBottom: '8px' }} />
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-color)', marginBottom: '4px' }}>{h.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted-color)' }}>{h.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a href="#contact" className="btn-editorial">
                <span>WORK WITH ME</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 50px !important;
          }
          .about-exp-badge {
            top: 10px !important;
            right: 10px !important;
          }
        }
      `}</style>
    </section>
  );
}
