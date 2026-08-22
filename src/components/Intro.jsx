import React from 'react';
import { motion } from 'framer-motion';

export default function Intro() {
  const words = [
    { text: "Turning ", italic: false },
    { text: "ideas ", italic: true, color: "var(--primary-color)" },
    { text: "into ", italic: false },
    { text: "websites ", italic: true, color: "var(--accent-color)" },
    { text: "people ", italic: false },
    { text: "remember.", italic: false }
  ];

  return (
    <section id="intro" className="section-padding" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)' }}>
      <div className="container">
        <div style={{ maxWidth: '1050px' }}>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-tag"
          >
            PHILOSOPHY
          </motion.span>

          <h2
            style={{
              fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
              fontWeight: 300,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              marginTop: '16px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.15em 0.3em'
            }}
          >
            {words.map((w, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  color: w.color || 'var(--text-color)',
                  display: 'inline-block',
                  fontFamily: w.italic ? 'var(--font-serif-italic)' : 'var(--font-body)',
                  fontStyle: w.italic ? 'italic' : 'normal',
                  fontWeight: w.italic ? 400 : 300
                }}
              >
                {w.text}
              </motion.span>
            ))}
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
              marginTop: '40px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '40px',
              alignItems: 'start',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '30px'
            }}
          >
            <p style={{ color: 'var(--muted-color)', fontSize: '1.1rem', lineHeight: 1.6 }}>
              I blend backend engineering robustness with elegant web design aesthetics. Every line of code and every pixel is crafted to deliver seamless performance.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.08em', color: 'var(--accent-color)' }}>KEY VALUES</span>
              <p style={{ fontWeight: 500, color: 'var(--text-color)', fontSize: '1rem' }}>
                Performance • Clean Architecture • Human-Centered Design
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
