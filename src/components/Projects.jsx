import { useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiSearch,
  FiX,
} from "react-icons/fi";
import ProjectCard from "./projects/ProjectCard";
import ProjectModal from "./projects/ProjectModal";
import { PROJECT_CATEGORIES, PROJECTS } from "./projects/projectsData";
import "./projects/Projects.css";

function getCardsPerPage(width, height) {
  if (width >= 1024 && height >= 1200) return 6;
  if (width >= 1024) return 3;
  if (width >= 640) return 4;
  return 3;
}

function useCardsPerPage() {
  const [cardsPerPage, setCardsPerPage] = useState(() =>
    typeof window !== "undefined"
      ? getCardsPerPage(window.innerWidth, window.innerHeight)
      : 3
  );

  useEffect(() => {
    const handleResize = () => {
      setCardsPerPage(getCardsPerPage(window.innerWidth, window.innerHeight));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return cardsPerPage;
}

function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);

  const cardsPerPage = useCardsPerPage();

  const categoryCounts = useMemo(() => {
    const counts = { "All Projects": PROJECTS.length };
    for (const category of PROJECT_CATEGORIES) {
      if (category === "All Projects") continue;
      counts[category] = PROJECTS.filter((project) =>
        project.categories.includes(category)
      ).length;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === "All Projects" ||
        project.categories.includes(activeCategory);

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        project.title,
        project.description,
        ...project.categories,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / cardsPerPage)
  );
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * cardsPerPage;
  const paginatedProjects = filteredProjects.slice(
    startIndex,
    startIndex + cardsPerPage
  );
  const showingFrom = filteredProjects.length === 0 ? 0 : startIndex + 1;
  const showingTo = startIndex + paginatedProjects.length;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All Projects");
    setCurrentPage(1);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <MotionConfig reducedMotion="user">
      <main className="projects-page">
        <div className="projects-ambient-glow" aria-hidden="true" />

        <div className="projects-container">
          {/* ==================== HEADER & SEARCH ==================== */}
          <header className="projects-header-row">
            <div className="projects-header-text">
              <h1 className="projects-title">Projects</h1>
              <p className="projects-subtitle">
                Exploring ideas. Engineering solutions. Building real-world
                applications.
              </p>
            </div>

            <div className="projects-search-wrap">
              <FiSearch className="projects-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search projects or technologies..."
                aria-label="Search projects"
                className="projects-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="projects-search-clear"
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

          {/* ==================== CATEGORY FILTERS ==================== */}
          <div
            className="projects-filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  className={`projects-filter-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  <span>{category}</span>
                  <span className="projects-filter-count">
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ==================== PROJECT GRID ==================== */}
          <div className="projects-grid-area">
            {paginatedProjects.length > 0 ? (
              <div
                className="projects-grid"
                key={`${activeCategory}-${safePage}-${cardsPerPage}`}
              >
                {paginatedProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    onViewDetails={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <div className="projects-empty" role="status">
                <p className="projects-empty-title">No matching projects</p>
                <p className="projects-empty-text">
                  Try clearing your search term or selecting a different
                  category.
                </p>
                <button
                  type="button"
                  className="projects-reset-btn"
                  onClick={handleResetFilters}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

          {/* ==================== PAGINATION BAR ==================== */}
          {filteredProjects.length > 0 && (
            <nav
              className="projects-pagination-bar"
              aria-label="Projects pagination"
            >
              <span className="projects-count-info">
                Showing{" "}
                <strong>
                  {showingFrom}–{showingTo}
                </strong>{" "}
                of <strong>{filteredProjects.length}</strong>{" "}
                {filteredProjects.length === 1 ? "project" : "projects"}
              </span>

              {totalPages > 1 && (
                <div className="projects-page-controls">
                  <button
                    type="button"
                    className="projects-page-btn"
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
                      className={`projects-page-btn ${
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
                    className="projects-page-btn"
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
        </div>

        {/* ==================== DETAILS MODAL ==================== */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </main>
    </MotionConfig>
  );
}

export default Projects;
