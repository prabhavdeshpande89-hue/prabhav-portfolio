import { useCallback, useEffect, useRef, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiPause,
  FiPlay,
} from "react-icons/fi";

const SCROLL_SPEED = 0.52; // px per frame @ ~60fps (normalized via dt)
const STEP_SIZE = 380;

function wrapOffset(value, loopWidth) {
  if (loopWidth <= 0) return value;
  const wrapped = value % loopWidth;
  return wrapped > 0 ? wrapped - loopWidth : wrapped;
}

function GalleryCarousel({ photos, onSelectPhoto }) {
  const [isManuallyPaused, setIsManuallyPaused] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef(null);
  const firstGroupRef = useRef(null);
  const loopWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const targetNudgeRef = useRef(0);
  const hoverPausedRef = useRef(false);
  const focusPausedRef = useRef(false);
  const manualPausedRef = useRef(isManuallyPaused);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startOffset: 0,
    moved: false,
  });

  useEffect(() => {
    manualPausedRef.current = isManuallyPaused;
  }, [isManuallyPaused]);

  const measureLoopWidth = useCallback(() => {
    if (!firstGroupRef.current) return;
    loopWidthRef.current = firstGroupRef.current.getBoundingClientRect().width;
  }, []);

  const applyTransform = useCallback(() => {
    if (!trackRef.current) return;
    const width = loopWidthRef.current;
    if (width > 0) {
      offsetRef.current = wrapOffset(offsetRef.current, width);
    }
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  }, []);

  useEffect(() => {
    const group = firstGroupRef.current;
    if (!group) return undefined;

    measureLoopWidth();
    const ro = new ResizeObserver(() => {
      measureLoopWidth();
      applyTransform();
    });
    ro.observe(group);

    let rafId = null;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 3);
      lastTime = now;

      if (
        !dragStateRef.current.active &&
        !manualPausedRef.current &&
        !hoverPausedRef.current &&
        !focusPausedRef.current &&
        Math.abs(targetNudgeRef.current) < 0.5
      ) {
        offsetRef.current -= SCROLL_SPEED * dt;
        applyTransform();
      } else if (Math.abs(targetNudgeRef.current) >= 0.5) {
        const step = targetNudgeRef.current * 0.16 * dt;
        offsetRef.current += step;
        targetNudgeRef.current -= step;
        applyTransform();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [applyTransform, measureLoopWidth]);

  const handleStep = (direction) => {
    targetNudgeRef.current += direction === "next" ? -STEP_SIZE : STEP_SIZE;
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
    targetNudgeRef.current = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    offsetRef.current = dragStateRef.current.startOffset + dx;
    applyTransform();
  };

  const handlePointerUp = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    // Reset moved flag on next tick so click handler can inspect it
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  };

  const renderGroup = (groupKey, isClone = false) => (
    <div
      key={groupKey}
      ref={isClone ? undefined : firstGroupRef}
      className="gallery-carousel-group"
      aria-hidden={isClone ? "true" : undefined}
    >
      {photos.map((photo, index) => (
        <button
          key={`${groupKey}-${photo.id}`}
          type="button"
          className="gallery-carousel-item"
          tabIndex={isClone ? -1 : 0}
          aria-label={`Open ${photo.category} photograph ${index + 1} in fullscreen`}
          onClick={() => {
            if (!dragStateRef.current.moved) {
              onSelectPhoto(photos, index);
            }
          }}
        >
          <img
            src={photo.src}
            alt={isClone ? "" : photo.alt}
            className="gallery-carousel-img"
            loading={isClone ? "eager" : "eager"}
            decoding="async"
            draggable={false}
            onLoad={isClone ? undefined : measureLoopWidth}
          />
          <span className="gallery-photo-scrim" aria-hidden="true">
            <span className="gallery-scrim-category">{photo.category}</span>
            {photo.caption && (
              <span className="gallery-scrim-caption">{photo.caption}</span>
            )}
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <div
      className="gallery-carousel-section"
      aria-label="Featured photography carousel"
    >
      <div
        className={`gallery-carousel-viewport ${isDragging ? "is-dragging" : ""}`}
        onMouseEnter={() => {
          hoverPausedRef.current = true;
        }}
        onMouseLeave={() => {
          hoverPausedRef.current = false;
          handlePointerUp();
        }}
        onFocusCapture={() => {
          focusPausedRef.current = true;
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            focusPausedRef.current = false;
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div ref={trackRef} className="gallery-carousel-track">
          {renderGroup("primary", false)}
          {renderGroup("clone", true)}
        </div>
      </div>

      <div className="gallery-carousel-controls">
        <button
          type="button"
          className="gallery-ctrl-btn"
          onClick={() => handleStep("prev")}
          aria-label="Scroll carousel left"
        >
          <FiChevronLeft aria-hidden="true" />
        </button>

        <button
          type="button"
          className="gallery-ctrl-btn"
          onClick={() => setIsManuallyPaused((prev) => !prev)}
          aria-pressed={isManuallyPaused}
          aria-label={isManuallyPaused ? "Play carousel" : "Pause carousel"}
        >
          {isManuallyPaused ? (
            <>
              <FiPlay aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <FiPause aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="gallery-ctrl-btn"
          onClick={() => handleStep("next")}
          aria-label="Scroll carousel right"
        >
          <FiChevronRight aria-hidden="true" />
        </button>

        <span className="gallery-carousel-hint">
          {photos.length} featured · Hover, drag, or click any frame
        </span>
      </div>
    </div>
  );
}

export default GalleryCarousel;
