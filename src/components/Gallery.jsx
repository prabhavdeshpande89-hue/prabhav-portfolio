import { useMemo, useState } from "react";
import { AnimatePresence, motion as Motion, MotionConfig, useReducedMotion } from "framer-motion";
import GalleryCarousel from "./gallery/GalleryCarousel";
import GalleryLightbox from "./gallery/GalleryLightbox";
import GalleryMasonry from "./gallery/GalleryMasonry";
import {
  CAROUSEL_PHOTOS,
  CATEGORY_PHOTOS,
  GALLERY_CATEGORIES,
  shufflePhotos,
  TOTAL_GALLERY_COUNT,
} from "./gallery/galleryData";
import "./gallery/Gallery.css";

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  // Randomize the 10 featured carousel photos once per page mount
  const [featuredPhotos] = useState(() => shufflePhotos(CAROUSEL_PHOTOS));
  const [lightboxState, setLightboxState] = useState({
    photos: [],
    index: null,
  });

  const shouldReduceMotion = useReducedMotion();
  const isAll = activeCategory === "All";

  const categoryCounts = useMemo(() => {
    const counts = { All: TOTAL_GALLERY_COUNT };
    for (const [name, list] of Object.entries(CATEGORY_PHOTOS)) {
      counts[name] = list.length;
    }
    return counts;
  }, []);

  const handleOpenLightbox = (photos, index) => {
    setLightboxState({ photos, index });
  };

  const handleCloseLightbox = () => {
    setLightboxState({ photos: [], index: null });
  };

  const handleChangeIndex = (nextIndex) => {
    setLightboxState((prev) => ({ ...prev, index: nextIndex }));
  };

  const handleCategorySelect = (categoryName) => {
    if (categoryName === activeCategory) return;
    setActiveCategory(categoryName);
    if (window.scrollY > 0) {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className={`gallery-page ${isAll ? "is-all-view" : "is-category-view"}`}>
        <div className="gallery-ambient-glow" aria-hidden="true" />

        <div className="gallery-container">
          <div className="gallery-main">
            {/* ==================== FEATURED INTRO (ALL VIEW) ==================== */}
            {isAll && (
              <header className="gallery-inner gallery-header">
                <p className="gallery-eyebrow">
                  <span className="gallery-eyebrow-line" aria-hidden="true" />
                  BEYOND THE CODE
                  <span className="gallery-eyebrow-line" aria-hidden="true" />
                </p>
                <h1 className="gallery-title">
                  Through My <span className="gallery-title-accent">Lens.</span>
                </h1>
                <p className="gallery-description">
                  Photography is my creative escape — capturing perspectives,
                  places, nature and moments beyond the world of technology.
                </p>
              </header>
            )}

            {/* ==================== CATEGORY NAVIGATION ==================== */}
            <div
              className={`gallery-inner gallery-filters ${
                !isAll ? "is-compact-nav" : ""
              }`}
              role="group"
              aria-label="Filter photographs by category"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const Icon = category.icon;
                const isActive = activeCategory === category.name;
                return (
                  <button
                    key={category.name}
                    type="button"
                    aria-pressed={isActive}
                    className={`gallery-filter-btn ${isActive ? "is-active" : ""}`}
                    onClick={() => handleCategorySelect(category.name)}
                  >
                    <Icon className="gallery-filter-icon" aria-hidden="true" />
                    <span>{category.name}</span>
                    <span className="gallery-filter-count">
                      {categoryCounts[category.name]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ==================== CAROUSEL OR EXHIBITION MASONRY ==================== */}
            <AnimatePresence mode="wait">
              {isAll ? (
                <Motion.div
                  key="featured-carousel"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <GalleryCarousel
                    photos={featuredPhotos}
                    onSelectPhoto={handleOpenLightbox}
                  />
                </Motion.div>
              ) : (
                <GalleryMasonry
                  key={activeCategory}
                  categoryName={activeCategory}
                  photos={CATEGORY_PHOTOS[activeCategory] || []}
                  onSelectPhoto={handleOpenLightbox}
                  onBackToFeatured={() => handleCategorySelect("All")}
                />
              )}
            </AnimatePresence>
          </div>

          {/* ==================== MINIMAL FOOTER ==================== */}
          <footer className="gallery-footer">
            <p className="gallery-footer-copy">© 2026 Prabhav Deshpande</p>
            <p className="gallery-footer-note">
              All photographs are part of my personal photography collection.
            </p>
          </footer>
        </div>

        {/* ==================== FULLSCREEN LIGHTBOX ==================== */}
        <GalleryLightbox
          photos={lightboxState.photos}
          activeIndex={lightboxState.index}
          onChangeIndex={handleChangeIndex}
          onClose={handleCloseLightbox}
        />
      </main>
    </MotionConfig>
  );
}

export default Gallery;
