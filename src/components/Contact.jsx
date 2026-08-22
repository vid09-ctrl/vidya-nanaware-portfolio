import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { FiArrowUpRight, FiMail, FiLinkedin, FiGithub, FiCopy, FiCheck } from 'react-icons/fi';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'nanaware406@gmail.com';
  const linkedin = 'https://www.linkedin.com/in/vidya-nanaware-435193356?utm_source=share_via&utm_content=profile&utm_medium=member_android';
  const github = 'https://github.com/vidyananaware';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#8B2635', '#E86A33', '#D8C9B8']
    });
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-color)', position: 'relative' }}>
      <div className="container">
        <div style={{ maxWidth: '950px', margin: '0 auto', textAlign: 'center' }}>

          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="tag-pill"
            style={{ marginBottom: '24px', fontSize: '0.85rem' }}
          >
            LET'S CONNECT
          </motion.span>

          {/* Elegant Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{
              fontSize: 'clamp(2.5rem, 6.5vw, 5.2rem)',
              fontWeight: 300,
              lineHeight: 1.1,
              color: 'var(--text-color)',
              marginBottom: '20px',
              letterSpacing: '-0.02em'
            }}
          >
            Have a project <br />
            <span
              style={{
                fontFamily: 'var(--font-serif-italic)',
                fontStyle: 'italic',
                color: 'var(--primary-color)',
                fontWeight: 400
              }}
            >
              in mind?
            </span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontSize: 'clamp(1.15rem, 2vw, 1.5rem)',
              color: 'var(--muted-color)',
              fontWeight: 400,
              marginBottom: '44px'
            }}
          >
            Let's build something meaningful together.
          </motion.p>

          {/* Large CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ marginBottom: '50px' }}
          >
            <a
              href={`mailto:${email}`}
              className="btn-editorial"
              style={{
                fontSize: 'clamp(1.05rem, 1.8vw, 1.35rem)',
                padding: '20px 48px',
                boxShadow: '0 16px 35px rgba(139, 38, 53, 0.2)'
              }}
            >
              <span>Let's Talk</span>
              <FiArrowUpRight style={{ fontSize: '1.5rem' }} />
            </a>
          </motion.div>

          {/* Direct Email Clipboard Copy Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '16px',
              padding: '12px 28px',
              backgroundColor: 'var(--bg-color)',
              borderRadius: '100px',
              border: '1px solid var(--border-color)',
              marginBottom: '50px',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}
          >
            <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)', fontWeight: 500 }}>
              DIRECT EMAIL:
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-color)', fontSize: '1.05rem' }}>
              {email}
            </span>
            <button
              onClick={handleCopyEmail}
              style={{
                background: 'none',
                border: 'none',
                color: copied ? 'var(--accent-color)' : 'var(--primary-color)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontWeight: 600,
                fontSize: '0.85rem'
              }}
            >
              {copied ? (
                <>
                  <FiCheck style={{ fontSize: '1.1rem' }} />
                  <span>COPIED!</span>
                </>
              ) : (
                <>
                  <FiCopy style={{ fontSize: '1.1rem' }} />
                  <span>COPY</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Social Links Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '20px',
              maxWidth: '800px',
              margin: '0 auto'
            }}
          >
            <a
              href={`mailto:${email}`}
              className="social-card"
            >
              <FiMail className="social-icon" />
              <div>
                <span className="social-label">EMAIL</span>
                <p className="social-val">{email}</p>
              </div>
            </a>

            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
            >
              <FiLinkedin className="social-icon" />
              <div>
                <span className="social-label">LINKEDIN</span>
                <p className="social-val">Connect professional</p>
              </div>
            </a>

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
            >
              <FiGithub className="social-icon" />
              <div>
                <span className="social-label">GITHUB</span>
                <p className="social-val">View codebase</p>
              </div>
            </a>
          </motion.div>

        </div>
      </div>

      <style>{`
        .social-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px 24px;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          text-decoration: none;
          text-align: left;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .social-card:hover {
          border-color: var(--primary-color);
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(139, 38, 53, 0.1);
        }
        .social-icon {
          font-size: 1.4rem;
          color: var(--primary-color);
        }
        .social-label {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          color: var(--text-color);
          display: block;
        }
        .social-val {
          font-size: 0.8rem;
          color: var(--muted-color);
        }
      `}</style>
    </section>
  );
}
