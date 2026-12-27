import { motion as Motion, useReducedMotion } from "framer-motion";
import { FiAward, FiCalendar, FiEye } from "react-icons/fi";

function CertificateCard({ certificate, index, onView }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.article
      className="cert-card"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: Math.min(index * 0.045, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Clickable full-ratio preview frame (object-fit: contain — zero crop/distortion) */}
      <button
        type="button"
        className="cert-preview-btn"
        onClick={() => onView(certificate)}
        aria-label={`Preview ${certificate.title} certificate`}
      >
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate from ${certificate.org}`}
          className="cert-preview-img"
          loading="lazy"
          decoding="async"
        />
      </button>

      <div className="cert-card-body">
        <div className="cert-meta-top">
          <span className="cert-category-badge">
            {certificate.categoryLabel}
          </span>
          <span className="cert-year">
            <FiCalendar aria-hidden="true" />
            <span>{certificate.year}</span>
          </span>
        </div>

        <h2 className="cert-card-title">{certificate.title}</h2>

        <p className="cert-org">
          <FiAward className="cert-org-icon" aria-hidden="true" />
          <span>{certificate.org}</span>
        </p>

        <button
          type="button"
          className="cert-view-btn"
          onClick={() => onView(certificate)}
        >
          <FiEye aria-hidden="true" />
          <span>View Certificate</span>
        </button>
      </div>
    </Motion.article>
  );
}

export default CertificateCard;
