import React from 'react';
import { FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        padding: '50px 0 35px',
        backgroundColor: 'var(--bg-color)',
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-color)'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '30px',
            marginBottom: '35px'
          }}
        >
          {/* Brand */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.5rem',
                letterSpacing: '-0.01em',
                color: 'var(--text-color)'
              }}
            >
              VIDYA NANAWARE
            </h3>
            <p style={{ color: 'var(--muted-color)', fontSize: '0.9rem', marginTop: '4px' }}>
              Python Developer • Web Developer
            </p>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 24px',
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '100px',
              color: 'var(--text-color)',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '0.78rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            className="back-to-top-btn"
          >
            <span>BACK TO TOP</span>
            <FiArrowUp />
          </button>
        </div>

        {/* Bottom copyright row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
            paddingTop: '25px',
            borderTop: '1px solid var(--border-color)',
            fontSize: '0.85rem',
            color: 'var(--muted-color)'
          }}
        >
          <p>© 2026 Vidya Nanaware. All rights reserved.</p>

          <div style={{ display: 'flex', gap: '24px' }}>
            <a
              href="https://github.com/vidyananaware"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-color)', textDecoration: 'none', fontWeight: 500 }}
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/vidya-nanaware"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-color)', textDecoration: 'none', fontWeight: 500 }}
            >
              LinkedIn
            </a>
            <a
              href="mailto:nanaware406@gmail.com"
              style={{ color: 'var(--text-color)', textDecoration: 'none', fontWeight: 500 }}
            >
              nanaware406@gmail.com
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .back-to-top-btn:hover {
          background-color: var(--primary-color);
          border-color: var(--primary-color);
          color: #FFF;
        }
      `}</style>
    </footer>
  );
}
