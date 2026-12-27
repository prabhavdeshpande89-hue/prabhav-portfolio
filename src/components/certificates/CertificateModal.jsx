import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize,
  FiMinimize,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";

const ZOOM_STEPS = [1, 1.5, 2.1];

function CertificateModal({
  certificates,
  activeIndex,
  onChangeIndex,
  onClose,
}) {
  const titleId = useId();
  const isOpen =
    activeIndex !== null && certificates && certificates[activeIndex];
  const cert = isOpen ? certificates[activeIndex] : null;
  const total = certificates ? certificates.length : 0;

  const [zoomIdx, setZoomIdx] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);
  const panStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0, moved: false });

  const zoomScale = ZOOM_STEPS[zoomIdx];

  const resetZoom = useCallback(() => {
    setZoomIdx(0);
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

  const handleClose = useCallback(() => {
    resetZoom();
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    onClose();
  }, [onClose, resetZoom]);

  const handleZoomIn = () => {
    setZoomIdx((prev) => Math.min(prev + 1, ZOOM_STEPS.length - 1));
  };

  const handleZoomOut = () => {
    setZoomIdx((prev) => {
      const next = Math.max(prev - 1, 0);
      if (next === 0) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const toggleFullscreen = () => {
    if (!dialogRef.current) return;
    if (!document.fullscreenElement) {
      dialogRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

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

  const handleImgPointerDown = (e) => {
    if (zoomScale <= 1) return;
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
    if (!isPanning || zoomScale <= 1) return;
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
      {isOpen && cert && (
        <Motion.div
          ref={dialogRef}
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          {/* Top Bar */}
          <div className="cert-modal-topbar">
            <div className="cert-modal-heading">
              <span className="cert-category-badge">{cert.categoryLabel}</span>
              <h2 id={titleId} className="cert-modal-title">
                {cert.title}
              </h2>
              <span className="cert-modal-meta">
                {cert.org} · {cert.year} · {activeIndex + 1} / {total}
              </span>
            </div>

            <div className="cert-modal-tools">
              <button
                type="button"
                className="cert-tool-btn"
                onClick={handleZoomOut}
                disabled={zoomIdx === 0}
                aria-label="Zoom out"
                title="Zoom out"
              >
                <FiZoomOut aria-hidden="true" />
              </button>

              <span className="cert-zoom-label" aria-live="polite">
                {Math.round(zoomScale * 100)}%
              </span>

              <button
                type="button"
                className="cert-tool-btn"
                onClick={handleZoomIn}
                disabled={zoomIdx === ZOOM_STEPS.length - 1}
                aria-label="Zoom in"
                title="Zoom in"
              >
                <FiZoomIn aria-hidden="true" />
              </button>

              <button
                type="button"
                className="cert-tool-btn"
                onClick={toggleFullscreen}
                aria-label={
                  isFullscreen ? "Exit fullscreen" : "View fullscreen"
                }
                title={isFullscreen ? "Exit fullscreen" : "View fullscreen"}
              >
                {isFullscreen ? (
                  <FiMinimize aria-hidden="true" />
                ) : (
                  <FiMaximize aria-hidden="true" />
                )}
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                className="cert-tool-btn cert-tool-close"
                onClick={handleClose}
                aria-label="Close certificate viewer"
                title="Close (Esc)"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Certificate Stage */}
          <div
            className="cert-modal-stage"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
            onPointerMove={handleImgPointerMove}
            onPointerUp={handleImgPointerUp}
            onPointerCancel={handleImgPointerUp}
          >
            {total > 1 && (
              <button
                type="button"
                className="cert-nav-btn cert-nav-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous certificate"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <Motion.img
                key={cert.id}
                src={cert.image}
                alt={`${cert.title} certificate from ${cert.org}`}
                className={`cert-modal-img ${
                  zoomScale > 1 ? "is-zoomed" : ""
                } ${isPanning ? "is-panning" : ""}`}
                draggable={false}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={
                  zoomScale > 1
                    ? {
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomScale})`,
                      }
                    : undefined
                }
                onPointerDown={handleImgPointerDown}
              />
            </AnimatePresence>

            {total > 1 && (
              <button
                type="button"
                className="cert-nav-btn cert-nav-next"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next certificate"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Bottom Hint */}
          <div className="cert-modal-bottom">
            <p className="cert-modal-hint">
              Use arrow keys to switch certificates · Zoom to inspect details ·
              Press Esc to close
            </p>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default CertificateModal;
