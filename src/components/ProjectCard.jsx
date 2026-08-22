import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiX, FiCheck } from 'react-icons/fi';

export default function ProjectCard({ project, index }) {
  const [modalOpen, setModalOpen] = useState(false);
  const { id, title, category, technologies, description, image, layout, highlights } = project;

  // Render layout variant based on project configuration
  const renderLayout = () => {
    switch (layout) {
      case 'left-image':
        return (
          <div className="project-grid left-image-grid">
            <motion.div
              className="project-image-container"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={image} alt={title} className="project-image" />
              <div className="project-image-overlay" />
              <button onClick={() => setModalOpen(true)} className="project-quick-view-btn">
                <span>EXPLORE CASE STUDY</span>
                <FiArrowUpRight />
              </button>
            </motion.div>
            <div className="project-info">
              <div className="project-meta">
                <span className="project-number">{id}</span>
                <span className="project-category">{category}</span>
              </div>
              <h3 className="project-title">{title}</h3>
              <p className="project-description">{description}</p>
              <div className="project-tech-list">
                {technologies.map((tech) => (
                  <span key={tech} className="tag-pill">{tech}</span>
                ))}
              </div>
              <div style={{ marginTop: '24px' }}>
                <button onClick={() => setModalOpen(true)} className="btn-editorial">
                  <span>VIEW DETAILS</span>
                  <FiArrowUpRight />
                </button>
              </div>
            </div>
          </div>
        );

      case 'right-image':
        return (
          <div className="project-grid right-image-grid">
            <div className="project-info">
              <div className="project-meta">
                <span className="project-number">{id}</span>
                <span className="project-category">{category}</span>
              </div>
              <h3 className="project-title">{title}</h3>
              <p className="project-description">{description}</p>
              <div className="project-tech-list">
                {technologies.map((tech) => (
                  <span key={tech} className="tag-pill">{tech}</span>
                ))}
              </div>
              <div style={{ marginTop: '24px' }}>
                <button onClick={() => setModalOpen(true)} className="btn-editorial">
                  <span>VIEW DETAILS</span>
                  <FiArrowUpRight />
                </button>
              </div>
            </div>
            <motion.div
              className="project-image-container"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={image} alt={title} className="project-image" />
              <div className="project-image-overlay" />
              <button onClick={() => setModalOpen(true)} className="project-quick-view-btn">
                <span>EXPLORE CASE STUDY</span>
                <FiArrowUpRight />
              </button>
            </motion.div>
          </div>
        );

      case 'full-width':
        return (
          <div className="project-full-width-block">
            <div className="project-info-header">
              <div className="project-meta">
                <span className="project-number">{id}</span>
                <span className="project-category">{category}</span>
              </div>
              <div className="full-width-title-row">
                <h3 className="project-title">{title}</h3>
                <button onClick={() => setModalOpen(true)} className="btn-editorial">
                  <span>VIEW CASE STUDY</span>
                  <FiArrowUpRight />
                </button>
              </div>
              <p className="project-description" style={{ maxWidth: '700px', marginTop: '12px' }}>
                {description}
              </p>
              <div className="project-tech-list" style={{ marginTop: '16px' }}>
                {technologies.map((tech) => (
                  <span key={tech} className="tag-pill">{tech}</span>
                ))}
              </div>
            </div>
            <motion.div
              className="project-image-container full-width-img-container"
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: '480px', marginTop: '28px' }}
            >
              <img src={image} alt={title} className="project-image" />
              <div className="project-image-overlay" />
            </motion.div>
          </div>
        );

      case 'split':
      default:
        return (
          <div className="project-grid split-grid">
            <motion.div
              className="project-image-container"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={image} alt={title} className="project-image" />
              <div className="project-image-overlay" />
            </motion.div>
            <div className="project-info split-info-card">
              <div className="project-meta">
                <span className="project-number">{id}</span>
                <span className="project-category">{category}</span>
              </div>
              <h3 className="project-title">{title}</h3>
              <p className="project-description">{description}</p>
              <div className="project-tech-list">
                {technologies.map((tech) => (
                  <span key={tech} className="tag-pill">{tech}</span>
                ))}
              </div>
              <div style={{ marginTop: '24px' }}>
                <button onClick={() => setModalOpen(true)} className="btn-editorial">
                  <span>EXPLORE PROJECT</span>
                  <FiArrowUpRight />
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="project-item-wrapper"
      >
        {renderLayout()}
      </motion.div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-backdrop"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="modal-container"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close-btn" onClick={() => setModalOpen(false)}>
                <FiX />
              </button>
              <div className="modal-header">
                <span className="project-number">{id}</span>
                <span className="project-category">{category}</span>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '8px', color: 'var(--text-color)' }}>
                  {title}
                </h2>
              </div>
              <div className="modal-image-preview">
                <img src={image} alt={title} />
              </div>
              <div className="modal-body">
                <p style={{ fontSize: '1.1rem', color: 'var(--muted-color)', marginBottom: '24px', lineHeight: 1.6 }}>
                  {description}
                </p>
                <h4 style={{ fontSize: '1rem', color: 'var(--primary-color)', marginBottom: '12px' }}>KEY HIGHLIGHTS</h4>
                <ul className="modal-highlights-list">
                  {highlights?.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', color: 'var(--text-color)', marginBottom: '8px' }}>
                      <FiCheck style={{ color: 'var(--accent-color)' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: '24px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {technologies.map((t) => (
                    <span key={t} className="tag-pill">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .project-item-wrapper {
          margin-bottom: 120px;
        }
        .project-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        .project-image-container {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          background-color: var(--light-accent);
          aspect-ratio: 16 / 10;
          box-shadow: 0 20px 40px rgba(23, 23, 23, 0.08);
          border: 1px solid var(--border-color);
        }
        .project-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .project-image-container:hover .project-image {
          transform: scale(1.05);
        }
        .project-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(23, 23, 23, 0) 0%, rgba(23, 23, 23, 0.25) 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .project-image-container:hover .project-image-overlay {
          opacity: 1;
        }
        .project-quick-view-btn {
          position: absolute;
          bottom: 24px;
          right: 24px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          background-color: var(--bg-color);
          color: var(--text-color);
          border: none;
          border-radius: 100px;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.8rem;
          cursor: pointer;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }
        .project-image-container:hover .project-quick-view-btn {
          opacity: 1;
          transform: translateY(0);
        }
        .project-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 12px;
        }
        .project-number {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary-color);
        }
        .project-category {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--muted-color);
        }
        .project-title {
          font-size: clamp(2rem, 3.8vw, 3.2rem);
          font-weight: 800;
          color: var(--text-color);
          margin-bottom: 16px;
          transition: transform 0.3s ease;
        }
        .project-description {
          font-size: 1.1rem;
          color: var(--muted-color);
          line-height: 1.6;
          margin-bottom: 20px;
        }
        .project-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        /* Full Width Layout */
        .full-width-title-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 20px;
        }

        /* Modal styling */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background-color: rgba(23, 23, 23, 0.75);
          backdrop-filter: blur(8px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }
        .modal-container {
          background-color: var(--bg-color);
          border-radius: 20px;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          padding: 40px;
          position: relative;
          box-shadow: 0 30px 60px rgba(0,0,0,0.3);
          border: 1px solid var(--border-color);
        }
        .modal-close-btn {
          position: absolute;
          top: 24px;
          right: 24px;
          background: rgba(23, 23, 23, 0.08);
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-color);
          transition: background 0.2s ease;
        }
        .modal-close-btn:hover {
          background: var(--primary-color);
          color: #FFF;
        }
        .modal-image-preview {
          width: 100%;
          border-radius: 12px;
          overflow: hidden;
          margin: 24px 0;
        }
        .modal-image-preview img {
          width: 100%;
          height: auto;
          display: block;
        }

        @media (max-width: 900px) {
          .project-grid {
            grid-template-columns: 1fr !important;
            gap: 30px;
          }
          .right-image-grid .project-info {
            order: 2;
          }
          .right-image-grid .project-image-container {
            order: 1;
          }
          .project-item-wrapper {
            margin-bottom: 80px;
          }
        }
      `}</style>
    </>
  );
}
