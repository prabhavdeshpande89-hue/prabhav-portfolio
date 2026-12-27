import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import {
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";
import { RESUME_FILE_NAME, RESUME_PDF_PATH } from "./resumeData";

const ZOOM_LEVELS = [1, 1.25, 1.5];

function ResumePdfModal({ isOpen, onClose }) {
  const titleId = useId();
  const [zoomIdx, setZoomIdx] = useState(0);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const zoomPercent = Math.round(ZOOM_LEVELS[zoomIdx] * 100);

  const handleClose = useCallback(() => {
    setZoomIdx(0);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    prevFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (prevFocusRef.current instanceof HTMLElement) {
        prevFocusRef.current.focus();
      }
    };
  }, [isOpen, handleClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <Motion.div
          className="resume-modal-backdrop"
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
          <Motion.div
            className="resume-modal-dialog"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top Bar */}
            <div className="resume-modal-topbar">
              <div className="resume-modal-title-group">
                <span className="resume-modal-icon" aria-hidden="true">
                  <FiFileText />
                </span>
                <div>
                  <h2 id={titleId} className="resume-modal-title">
                    My Professional Resume
                  </h2>
                  <span className="resume-modal-sub">{RESUME_FILE_NAME}</span>
                </div>
              </div>

              <div className="resume-modal-actions">
                <button
                  type="button"
                  className="resume-tool-btn"
                  onClick={() => setZoomIdx((z) => Math.max(0, z - 1))}
                  disabled={zoomIdx === 0}
                  aria-label="Zoom out"
                  title="Zoom out"
                >
                  <FiZoomOut aria-hidden="true" />
                </button>
                <span className="resume-zoom-readout">{zoomPercent}%</span>
                <button
                  type="button"
                  className="resume-tool-btn"
                  onClick={() =>
                    setZoomIdx((z) => Math.min(ZOOM_LEVELS.length - 1, z + 1))
                  }
                  disabled={zoomIdx === ZOOM_LEVELS.length - 1}
                  aria-label="Zoom in"
                  title="Zoom in"
                >
                  <FiZoomIn aria-hidden="true" />
                </button>

                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_FILE_NAME}
                  className="resume-modal-btn resume-modal-btn-primary"
                >
                  <FiDownload aria-hidden="true" />
                  <span>Download</span>
                </a>

                <a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-modal-btn resume-modal-btn-secondary"
                >
                  <FiExternalLink aria-hidden="true" />
                  <span>Open in New Tab</span>
                </a>

                <button
                  ref={closeBtnRef}
                  type="button"
                  className="resume-tool-btn"
                  onClick={handleClose}
                  aria-label="Close resume viewer"
                  title="Close (Esc)"
                >
                  <FiX aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* PDF Frame Container */}
            <div className="resume-modal-body">
              <div
                className="resume-modal-frame-wrap"
                style={{
                  width: `${zoomPercent}%`,
                  height: `${zoomPercent}%`,
                }}
              >
                <iframe
                  src={RESUME_PDF_PATH}
                  title="Prabhav Deshpande Resume PDF"
                  className="resume-modal-iframe"
                />
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default ResumePdfModal;
