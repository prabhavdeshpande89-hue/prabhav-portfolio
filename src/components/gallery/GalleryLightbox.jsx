import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";

const ZOOM_SCALE = 1.75;
const SWIPE_THRESHOLD = 50;

function GalleryLightbox({
  photos,
  activeIndex,
  onChangeIndex,
  onClose,
}) {
  const isOpen = activeIndex !== null && photos && photos[activeIndex];
  const photo = isOpen ? photos[activeIndex] : null;
  const total = photos ? photos.length : 0;

  const [isZoomed, setIsZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);
  const activeThumbRef = useRef(null);
  const touchStartXRef = useRef(null);
  const panStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0, moved: false });

  const resetZoom = useCallback(() => {
    setIsZoomed(false);
    setPan({ x: 0, y: 0 });
    setIsPanning(false);
  }, []);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    resetZoom();
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, onChangeIndex, resetZoom, total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    resetZoom();
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, onChangeIndex, resetZoom, total]);

  const handleJump = useCallback(
    (index) => {
      if (index === activeIndex) return;
      resetZoom();
      onChangeIndex(index);
    },
    [activeIndex, onChangeIndex, resetZoom]
  );

  const handleClose = useCallback(() => {
    resetZoom();
    onClose();
  }, [onClose, resetZoom]);

  const toggleZoom = () => {
    if (isZoomed) {
      resetZoom();
    } else {
      setIsZoomed(true);
      setPan({ x: 0, y: 0 });
    }
  };

  // Auto-center active thumbnail inside horizontal strip
  useEffect(() => {
    if (!isOpen || !activeThumbRef.current) return;
    activeThumbRef.current.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeIndex, isOpen, shouldReduceMotion]);

  // Body scroll lock, focus management, keyboard controls
  useEffect(() => {
    if (!isOpen) return undefined;

    prevFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (prevFocusRef.current instanceof HTMLElement) {
        prevFocusRef.current.focus();
      }
    };
  }, [isOpen, handleClose, handlePrev, handleNext]);

  const handleTouchStart = (e) => {
    if (isZoomed) return;
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (isZoomed || touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (dx > SWIPE_THRESHOLD) handlePrev();
    else if (dx < -SWIPE_THRESHOLD) handleNext();
  };

  const handleImgPointerDown = (e) => {
    if (!isZoomed) return;
    e.stopPropagation();
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    };
    setIsPanning(true);
  };

  const handleImgPointerMove = (e) => {
    if (!isPanning || !isZoomed) return;
    const dx = e.clientX - panStartRef.current.x;
    const dy = e.clientY - panStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      panStartRef.current.moved = true;
    }
    setPan({
      x: panStartRef.current.panX + dx,
      y: panStartRef.current.panY + dy,
    });
  };

  const handleImgPointerUp = () => {
    if (isPanning) setIsPanning(false);
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && photo && (
        <Motion.div
          className="gallery-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${photo.category} photograph viewer`}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          {/* Top Controls Bar */}
          <div className="gallery-lightbox-topbar">
            <div className="gallery-lightbox-info">
              <span className="gallery-lightbox-cat">{photo.category}</span>
              <span className="gallery-lightbox-counter">
                {activeIndex + 1} / {total}
              </span>
            </div>

            <div className="gallery-lightbox-tools">
              <button
                type="button"
                className="gallery-lb-btn"
                onClick={toggleZoom}
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                aria-pressed={isZoomed}
                title={isZoomed ? "Zoom out" : "Zoom in"}
              >
                {isZoomed ? (
                  <FiZoomOut aria-hidden="true" />
                ) : (
                  <FiZoomIn aria-hidden="true" />
                )}
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                className="gallery-lb-btn"
                onClick={handleClose}
                aria-label="Close fullscreen viewer"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            className="gallery-lightbox-stage"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onPointerMove={handleImgPointerMove}
            onPointerUp={handleImgPointerUp}
            onPointerCancel={handleImgPointerUp}
          >
            {total > 1 && (
              <button
                type="button"
                className="gallery-lb-nav gallery-lb-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous photograph"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <Motion.img
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                className={`gallery-lightbox-img ${
                  isZoomed ? "is-zoomed" : ""
                } ${isPanning ? "is-panning" : ""}`}
                draggable={false}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                style={
                  isZoomed
                    ? {
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${ZOOM_SCALE})`,
                      }
                    : undefined
                }
                onPointerDown={handleImgPointerDown}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!panStartRef.current.moved) {
                    toggleZoom();
                  }
                  panStartRef.current.moved = false;
                }}
              />
            </AnimatePresence>

            {total > 1 && (
              <button
                type="button"
                className="gallery-lb-nav gallery-lb-next"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next photograph"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Bottom Caption & Thumbnail Navigation Strip */}
          <div className="gallery-lightbox-bottom">
            {photo.caption && (
              <p className="gallery-lightbox-caption">{photo.caption}</p>
            )}

            {total > 1 && (
              <div
                className="gallery-lb-thumbs"
                role="tablist"
                aria-label="Thumbnail navigation"
              >
                {photos.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      ref={isActive ? activeThumbRef : undefined}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View photograph ${idx + 1} of ${total}`}
                      className={`gallery-lb-thumb-btn ${
                        isActive ? "is-active" : ""
                      }`}
                      onClick={() => handleJump(idx)}
                    >
                      <img
                        src={item.src}
                        alt=""
                        className="gallery-lb-thumb-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            <p className="gallery-lightbox-hint">
              Arrow keys to navigate · Click photo to zoom · Esc to close
            </p>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default GalleryLightbox;
