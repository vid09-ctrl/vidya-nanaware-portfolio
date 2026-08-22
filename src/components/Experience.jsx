import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/projects';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-tag"
          >
            CAREER PATH
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-title"
          >
            WORK EXPERIENCE
          </motion.h2>
        </div>

        {/* Editorial Timeline */}
        <div className="editorial-timeline" style={{ maxWidth: '900px', position: 'relative', paddingLeft: '40px' }}>
          {/* Vertical Timeline Bar */}
          <div style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '12px',
            width: '2px',
            backgroundColor: 'var(--light-accent)'
          }} />

          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              style={{ position: 'relative', marginBottom: '60px' }}
            >
              {/* Timeline Dot */}
              <div style={{
                position: 'absolute',
                left: '-44px',
                top: '6px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-color)',
                border: '4px solid var(--bg-color)',
                boxShadow: '0 0 0 2px var(--accent-color)'
              }} />

              {/* Experience Card */}
              <div style={{
                padding: '36px',
                backgroundColor: 'var(--card-bg)',
                borderRadius: '20px',
                border: '1px solid var(--border-color)',
                boxShadow: '0 10px 30px rgba(23, 23, 23, 0.04)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--primary-color)', textTransform: 'uppercase' }}>
                      CURRENT ROLE
                    </span>
                    <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-color)', marginTop: '4px' }}>
                      {exp.role}
                    </h3>
                    <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-color)', marginTop: '2px' }}>
                      {exp.company}
                    </h4>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-color)' }}>
                      <FiCalendar style={{ color: 'var(--primary-color)' }} />
                      <span>{exp.duration}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--muted-color)' }}>
                      <FiMapPin />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <p style={{ color: 'var(--muted-color)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '24px' }}>
                  {exp.description}
                </p>

                {/* Tech Pills */}
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--muted-color)', display: 'block', marginBottom: '10px' }}>
                    STACK & TOOLS USED
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {exp.technologies.map((t) => (
                      <span key={t} className="tag-pill" style={{ backgroundColor: 'rgba(139, 38, 53, 0.06)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
