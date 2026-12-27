import { useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiSearch,
  FiX,
} from "react-icons/fi";
import CertificateCard from "./certificates/CertificateCard";
import CertificateModal from "./certificates/CertificateModal";
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
} from "./certificates/certificatesConfig";
import "./certificates/Certificates.css";

const CERTS_PER_PAGE = 4;

function Certificates() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [modalIndex, setModalIndex] = useState(null);

  const categoryCounts = useMemo(
    () => ({
      all: CERTIFICATES.length,
      tech: CERTIFICATES.filter((c) => c.type === "tech").length,
      others: CERTIFICATES.filter((c) => c.type === "others").length,
    }),
    []
  );

  const filteredCertificates = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return CERTIFICATES.filter((cert) => {
      const matchesCategory =
        activeCategory === "all" || cert.type === activeCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        cert.title,
        cert.org,
        cert.year,
        cert.categoryLabel,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCertificates.length / CERTS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * CERTS_PER_PAGE;
  const paginatedCertificates = filteredCertificates.slice(
    startIndex,
    startIndex + CERTS_PER_PAGE
  );

  const showingFrom = filteredCertificates.length === 0 ? 0 : startIndex + 1;
  const showingTo = startIndex + paginatedCertificates.length;

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setCurrentPage(1);
    setModalIndex(null);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
    setModalIndex(null);
  };

  const handleResetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setCurrentPage(1);
    setModalIndex(null);
  };

  const handleOpenModal = (certificate) => {
    const idx = filteredCertificates.findIndex((c) => c.id === certificate.id);
    if (idx !== -1) setModalIndex(idx);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <MotionConfig reducedMotion="user">
      <main className="certs-page">
        <div className="certs-ambient-glow" aria-hidden="true" />

        <div className="certs-viewport-grid">
          {/* ==================== ROW 1: HEADER & SEARCH ==================== */}
          <header className="certs-header-row">
            <div className="certs-header-text">
              <p className="certs-eyebrow">
                <span className="certs-eyebrow-line" aria-hidden="true" />
                PROFESSIONAL DEVELOPMENT
              </p>
              <h1 className="certs-title">
                Certifications &amp;{" "}
                <span className="certs-title-accent">Achievements.</span>
              </h1>
              <p className="certs-subtitle">
                A showcase of my continuous learning, professional
                certifications and academic achievements.
              </p>
            </div>

            <div className="certs-search-wrap">
              <FiSearch className="certs-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search certificates, org or year..."
                aria-label="Search certificates"
                className="certs-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="certs-search-clear"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  aria-label="Clear search"
                >
                  <FiX aria-hidden="true" />
                </button>
              )}
            </div>
          </header>

          {/* ==================== ROW 2: CATEGORY FILTERS ==================== */}
          <div
            className="certs-filters"
            role="group"
            aria-label="Filter certificates by category"
          >
            {CERTIFICATE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  className={`certs-filter-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => handleCategoryChange(category.id)}
                >
                  <span>{category.label}</span>
                  <span className="certs-filter-count">
                    {categoryCounts[category.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ==================== ROW 3: CERTIFICATE CARDS ==================== */}
          <div className="certs-grid-area">
            {paginatedCertificates.length > 0 ? (
              <div
                className="certs-grid"
                key={`${activeCategory}-${safePage}`}
              >
                {paginatedCertificates.map((cert, index) => (
                  <CertificateCard
                    key={cert.id}
                    certificate={cert}
                    index={index}
                    onView={handleOpenModal}
                  />
                ))}
              </div>
            ) : (
              <div className="certs-empty" role="status">
                <p className="certs-empty-title">No matching certificates</p>
                <p className="certs-empty-text">
                  Try clearing your search term or selecting a different
                  category.
                </p>
                <button
                  type="button"
                  className="certs-reset-btn"
                  onClick={handleResetFilters}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

          {/* ==================== ROW 4: PAGINATION BAR ==================== */}
          {filteredCertificates.length > 0 && (
            <nav
              className="certs-pagination-bar"
              aria-label="Certificates pagination"
            >
              <span className="certs-count-info">
                Showing{" "}
                <strong>
                  {showingFrom}–{showingTo}
                </strong>{" "}
                of <strong>{filteredCertificates.length}</strong>{" "}
                {filteredCertificates.length === 1
                  ? "certificate"
                  : "certificates"}
              </span>

              {totalPages > 1 && (
                <div className="certs-page-controls">
                  <button
                    type="button"
                    className="certs-page-btn"
                    onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
                    disabled={safePage === 1}
                    aria-label="Previous page"
                  >
                    <FiChevronLeft aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  {pageNumbers.map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      className={`certs-page-btn ${
                        pageNum === safePage ? "is-current" : ""
                      }`}
                      onClick={() => setCurrentPage(pageNum)}
                      aria-label={`Page ${pageNum}`}
                      aria-current={pageNum === safePage ? "page" : undefined}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="certs-page-btn"
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, safePage + 1))
                    }
                    disabled={safePage === totalPages}
                    aria-label="Next page"
                  >
                    <span>Next</span>
                    <FiChevronRight aria-hidden="true" />
                  </button>
                </div>
              )}
            </nav>
          )}

          {/* ==================== ROW 5: COMPACT FOOTER ==================== */}
          <footer className="certs-footer">
            <span>
              <strong>{CERTIFICATES.length}</strong> verified credentials &amp;
              achievements
            </span>
            <span>© {new Date().getFullYear()} Prabhav Deshpande</span>
          </footer>
        </div>

        {/* ==================== CERTIFICATE LIGHTBOX MODAL ==================== */}
        <CertificateModal
          certificates={filteredCertificates}
          activeIndex={modalIndex}
          onChangeIndex={setModalIndex}
          onClose={() => setModalIndex(null)}
        />
      </main>
    </MotionConfig>
  );
}

export default Certificates;
