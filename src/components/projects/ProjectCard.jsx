import { useRef } from "react";
import {
  motion as Motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink, FiInfo } from "react-icons/fi";

const SPRING_CONFIG = { stiffness: 190, damping: 24, mass: 0.6 };
const MAX_TILT = 3.5;
const MAX_VISIBLE_TAGS = 3;

function ProjectCard({ project, onViewDetails, index = 0 }) {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const smoothRotateX = useSpring(rotateX, SPRING_CONFIG);
  const smoothRotateY = useSpring(rotateY, SPRING_CONFIG);

  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${sheenX}% ${sheenY}%, rgba(34, 211, 238, 0.14), transparent 70%)`;

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * MAX_TILT * 2);
    rotateY.set((px - 0.5) * MAX_TILT * 2);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const visibleTags = project.technologies.slice(0, MAX_VISIBLE_TAGS);
  const extraTagCount = project.technologies.length - visibleTags.length;

  return (
    <Motion.div
      className="project-tilt-wrap"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.36,
        delay: Math.min(index * 0.05, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Motion.article
        ref={cardRef}
        className="project-card"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
              }
        }
      >
        {!shouldReduceMotion && (
          <Motion.div
            className="project-card-sheen"
            aria-hidden="true"
            style={{ background: sheenBg }}
          />
        )}

        <div className="project-card-inner">
          <div className="project-thumb-wrap">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="project-thumb"
              loading="lazy"
              decoding="async"
            />
            <div className="project-thumb-overlay" aria-hidden="true" />
          </div>

          <div className="project-categories">
            {project.categories.map((cat) => (
              <span key={cat} className="project-cat-badge">
                {cat}
              </span>
            ))}
          </div>

          <h2 className="project-title">{project.title}</h2>
          <p className="project-desc">{project.description}</p>

          <div className="project-tech-row">
            {visibleTags.map((tag) => (
              <span key={tag} className="project-tech-tag">
                {tag}
              </span>
            ))}
            {extraTagCount > 0 && (
              <span
                className="project-tech-tag project-tech-more"
                title={project.technologies.slice(MAX_VISIBLE_TAGS).join(", ")}
              >
                +{extraTagCount}
              </span>
            )}
          </div>

          <div className="project-actions">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn project-btn-code"
                aria-label={`View source code for ${project.title} on GitHub`}
              >
                <FaGithub aria-hidden="true" />
                <span>Code</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn project-btn-live"
                aria-label={`Open live demo for ${project.title}`}
              >
                <FiExternalLink aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}

            <button
              type="button"
              className="project-btn project-btn-details"
              onClick={() => onViewDetails(project)}
              aria-label={`View details for ${project.title}`}
            >
              <FiInfo aria-hidden="true" />
              <span>Details</span>
            </button>
          </div>
        </div>
      </Motion.article>
    </Motion.div>
  );
}

export default ProjectCard;
