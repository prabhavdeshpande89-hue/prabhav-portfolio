import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiAward, FiCheckCircle, FiExternalLink, FiX } from "react-icons/fi";

function ProjectModal({ project, onClose }) {
  const titleId = useId();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <Motion.div
          className="project-modal-backdrop"
          role="presentation"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <Motion.div
            className="project-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? undefined
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="project-modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <FiX aria-hidden="true" />
            </button>

            <div className="project-modal-image-wrap">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="project-modal-image"
              />
            </div>

            <div className="project-categories">
              {project.categories.map((cat) => (
                <span key={cat} className="project-cat-badge">
                  {cat}
                </span>
              ))}
            </div>

            <h2 id={titleId} className="project-modal-title">
              {project.title}
            </h2>

            <p className="project-modal-section-label">Overview</p>
            <p className="project-modal-desc">
              {project.detailedDescription || project.description}
            </p>

            {project.achievement && (
              <div className="project-modal-achievement" role="note">
                <FiAward className="project-modal-achievement-icon" aria-hidden="true" />
                <span>{project.achievement}</span>
              </div>
            )}

            {project.features && project.features.length > 0 && (
              <>
                <p className="project-modal-section-label">Key Features</p>
                <ul className="project-modal-features">
                  {project.features.map((feature) => (
                    <li key={feature} className="project-modal-feature-item">
                      <FiCheckCircle
                        className="project-modal-feature-icon"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {project.technologies.length > 0 && (
              <>
                <p className="project-modal-section-label">Technology Stack</p>
                <div className="project-modal-tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            )}

            <div className="project-modal-actions">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn project-btn-code"
                >
                  <FaGithub aria-hidden="true" />
                  <span>GitHub / Code</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn project-btn-live"
                >
                  <FiExternalLink aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
