import { useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { FiArrowLeft, FiMaximize2 } from "react-icons/fi";
import { CATEGORY_DESCRIPTIONS } from "./galleryData";

function MasonryPhoto({ photo, index, onClick, shouldReduceMotion }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Motion.button
      type="button"
      className={`gallery-masonry-item ${loaded ? "is-loaded" : ""}`}
      onClick={onClick}
      aria-label={`Open ${photo.alt} in fullscreen`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.035, 0.38),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        className="gallery-masonry-img"
        loading={index < 6 ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
      />

      {/* Subtle expand indicator revealed on hover / keyboard focus */}
      <span className="gallery-expand-badge" aria-hidden="true">
        <FiMaximize2 />
      </span>

      {/* Optional caption scrim revealed only when a caption exists */}
      {photo.caption && (
        <span className="gallery-photo-scrim" aria-hidden="true">
          <span className="gallery-scrim-caption">{photo.caption}</span>
        </span>
      )}
    </Motion.button>
  );
}

function GalleryMasonry({
  categoryName,
  photos,
  onSelectPhoto,
  onBackToFeatured,
}) {
  const shouldReduceMotion = useReducedMotion();
  const description = CATEGORY_DESCRIPTIONS[categoryName] || "";

  return (
    <Motion.div
      key={categoryName}
      className="gallery-inner gallery-exhibition-section"
      role="region"
      aria-label={`${categoryName} photography exhibition`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Editorial Category Exhibition Header */}
      <div className="gallery-exhibition-header">
        <div className="gallery-exhibition-top">
          <button
            type="button"
            className="gallery-back-btn"
            onClick={onBackToFeatured}
          >
            <FiArrowLeft aria-hidden="true" />
            <span>Back to Featured Gallery</span>
          </button>

          <span className="gallery-exhibition-count">
            <strong>{photos.length}</strong>{" "}
            {photos.length === 1 ? "photograph" : "photographs"}
          </span>
        </div>

        <h1 className="gallery-exhibition-title">{categoryName}</h1>
        {description && (
          <p className="gallery-exhibition-desc">{description}</p>
        )}
      </div>

      {/* Balanced Editorial Masonry Grid */}
      <div className="gallery-masonry">
        {photos.map((photo, index) => (
          <MasonryPhoto
            key={photo.id}
            photo={photo}
            index={index}
            shouldReduceMotion={shouldReduceMotion}
            onClick={() => onSelectPhoto(photos, index)}
          />
        ))}
      </div>
    </Motion.div>
  );
}

export default GalleryMasonry;
