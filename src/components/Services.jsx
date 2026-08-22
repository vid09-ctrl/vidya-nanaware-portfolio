import React from 'react';
import { motion } from 'framer-motion';
import { servicesData } from '../data/projects';
import { FiArrowUpRight } from 'react-icons/fi';

export default function Services() {
  return (
    <section id="services" className="section-padding">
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
            SERVICES & EXPERTISE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-title"
          >
            WHAT I DO
          </motion.h2>
        </div>

        {/* Services Editorial List */}
        <div className="services-list" style={{ display: 'flex', flexDirection: 'column' }}>
          {servicesData.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              style={{
                borderTop: '1px solid var(--border-color)',
                padding: '48px 0',
                display: 'grid',
                gridTemplateColumns: '100px 1fr 1fr auto',
                gap: '40px',
                alignItems: 'center',
                transition: 'background-color 0.3s ease'
              }}
              className="service-item"
            >
              {/* Number */}
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.5rem',
                  fontWeight: 800,
                  color: 'var(--primary-color)'
                }}
              >
                {service.number}
              </span>

              {/* Title & Subtitle */}
              <div>
                <h3
                  style={{
                    fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                    fontWeight: 800,
                    color: 'var(--text-color)',
                    marginBottom: '4px'
                  }}
                >
                  {service.title}
                </h3>
                <span
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: 'var(--accent-color)',
                    letterSpacing: '0.04em'
                  }}
                >
                  {service.subtitle}
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  color: 'var(--muted-color)',
                  fontSize: '1.05rem',
                  lineHeight: 1.6
                }}
              >
                {service.description}
              </p>

              {/* Arrow action */}
              <a
                href="#contact"
                className="service-arrow-btn"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-color)',
                  fontSize: '1.4rem',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                <FiArrowUpRight />
              </a>
            </motion.div>
          ))}
          <div style={{ borderTop: '1px solid var(--border-color)' }} />
        </div>
      </div>

      <style>{`
        .service-item:hover {
          background-color: rgba(239, 233, 223, 0.4);
        }
        .service-item:hover .service-arrow-btn {
          background-color: var(--primary-color);
          border-color: var(--primary-color);
          color: #FFF;
          transform: rotate(45deg);
        }
        @media (max-width: 900px) {
          .service-item {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
            padding: 32px 0 !important;
          }
          .service-arrow-btn {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
