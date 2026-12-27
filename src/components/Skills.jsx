import { useMemo, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiGrid } from "react-icons/fi";
import SkillEcosystem3D from "./skills/SkillEcosystem3D";
import SkillTechCard from "./skills/SkillTechCard";
import {
  ALL_SKILLS_FLAT,
  SKILL_CATEGORIES,
  TOTAL_SKILL_COUNT,
} from "./skills/skillsData";
import "./skills/Skills.css";

const CARDS_PER_PAGE = 8;

function Skills() {
  const [activeCategory, setActiveCategory] = useState("programming");
  const [currentPage, setCurrentPage] = useState(1);
  const [hoveredSkillName, setHoveredSkillName] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const isAll = activeCategory === "all";

  const selectedCategoryObj = useMemo(
    () => SKILL_CATEGORIES.find((c) => c.id === activeCategory) || null,
    [activeCategory]
  );

  const activeSkillsList = useMemo(() => {
    if (isAll) return ALL_SKILLS_FLAT;
    if (!selectedCategoryObj) return [];
    return selectedCategoryObj.skills.map((skill) => ({
      ...skill,
      categoryId: selectedCategoryObj.id,
      categoryTitle: selectedCategoryObj.title,
    }));
  }, [isAll, selectedCategoryObj]);

  const totalPages = Math.max(
    1,
    Math.ceil(activeSkillsList.length / CARDS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const sliceStart = (safePage - 1) * CARDS_PER_PAGE;
  const displayedSkills = activeSkillsList.slice(
    sliceStart,
    sliceStart + CARDS_PER_PAGE
  );

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setCurrentPage(1);
    setHoveredSkillName(null);
  };

  const ActiveIcon = isAll ? FiGrid : selectedCategoryObj?.icon || FiGrid;
  const panelTitle = isAll
    ? "All Skills"
    : selectedCategoryObj?.title || "Skills";
  const panelSubtitle = isAll
    ? `Complete collection across all ${SKILL_CATEGORIES.length} technical domains.`
    : selectedCategoryObj?.description || "";

  return (
    <MotionConfig reducedMotion="user">
      <main className="skills-page">
        <div className="skills-ambient-glow" aria-hidden="true" />

        <div className="skills-viewport-grid">
          {/* ==================== ROW 1: COMPACT HEADER ==================== */}
          <header className="skills-header">
            <div className="skills-header-left">
              <p className="skills-eyebrow">
                <span className="skills-eyebrow-line" aria-hidden="true" />
                TECHNICAL EXPERTISE
              </p>
              <h1 className="skills-title">
                Skills &amp;{" "}
                <span className="skills-title-accent">Technologies.</span>
              </h1>
            </div>

            <p className="skills-description">
              Learning continuously, building intelligent solutions and applying
              technology to real-world challenges.
            </p>
          </header>

          {/* ==================== ROW 2: SINGLE-ROW CATEGORY TABS ==================== */}
          <div
            className="skills-tabs"
            role="group"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              aria-pressed={isAll}
              className={`skills-tab-btn ${isAll ? "is-active" : ""}`}
              onClick={() => handleCategoryChange("all")}
            >
              <FiGrid className="skills-tab-icon" aria-hidden="true" />
              <span>All Skills</span>
              <span className="skills-tab-count">{TOTAL_SKILL_COUNT}</span>
            </button>

            {SKILL_CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  className={`skills-tab-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => handleCategoryChange(category.id)}
                >
                  <Icon className="skills-tab-icon" aria-hidden="true" />
                  <span>{category.shortTitle}</span>
                  <span className="skills-tab-count">
                    {category.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ==================== ROW 3: EQUAL-HEIGHT TWO-PANEL MAIN ==================== */}
          <div className="skills-panels">
            <SkillEcosystem3D
              activeCategory={activeCategory}
              activeSkillName={hoveredSkillName}
              onSelectCategory={handleCategoryChange}
              onHoverSkill={setHoveredSkillName}
            />

            <section
              className="skills-showcase-panel"
              aria-label={panelTitle}
            >
              <div className="skills-panel-head">
                <div className="skills-panel-title-wrap">
                  <span className="skills-panel-cat-icon" aria-hidden="true">
                    <ActiveIcon />
                  </span>
                  <div className="skills-panel-heading-text">
                    <h2 className="skills-panel-title">{panelTitle}</h2>
                    <p className="skills-panel-sub">{panelSubtitle}</p>
                  </div>
                </div>
                <span className="skills-panel-badge">
                  {activeSkillsList.length}{" "}
                  {activeSkillsList.length === 1 ? "skill" : "skills"}
                </span>
              </div>

              <div className="skills-panel-body">
                <AnimatePresence mode="wait">
                  <Motion.div
                    key={`${activeCategory}-p${safePage}`}
                    className="skills-tech-grid"
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {displayedSkills.map((skill, idx) => (
                      <SkillTechCard
                        key={`${skill.categoryId}-${skill.name}`}
                        skill={skill}
                        index={idx}
                        onClick={() =>
                          isAll
                            ? handleCategoryChange(skill.categoryId)
                            : setHoveredSkillName(skill.name)
                        }
                      />
                    ))}
                  </Motion.div>
                </AnimatePresence>
              </div>

              {/* Permanently Visible Footer / Pagination Bar inside Right Panel */}
              <nav
                className="skills-pagination"
                aria-label="Skills pagination"
              >
                <span className="skills-page-summary">
                  Showing{" "}
                  <strong>
                    {sliceStart + 1}–{sliceStart + displayedSkills.length}
                  </strong>{" "}
                  of <strong>{activeSkillsList.length}</strong>
                </span>

                <div className="skills-page-controls">
                  <button
                    type="button"
                    className="skills-page-btn"
                    disabled={safePage === 1}
                    onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
                    aria-label="Previous skills page"
                  >
                    <FiChevronLeft aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <span className="skills-page-indicator">
                    Page <strong>{safePage}</strong> / {totalPages}
                  </span>

                  <button
                    type="button"
                    className="skills-page-btn"
                    disabled={safePage === totalPages}
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, safePage + 1))
                    }
                    aria-label="Next skills page"
                  >
                    <span>Next</span>
                    <FiChevronRight aria-hidden="true" />
                  </button>
                </div>
              </nav>
            </section>
          </div>

          {/* ==================== ROW 4: COMPACT FOOTER ==================== */}
          <footer className="skills-footer">
            <span>
              <strong>{TOTAL_SKILL_COUNT} skills</strong> across{" "}
              <strong>{SKILL_CATEGORIES.length}</strong> domains
            </span>
            <span>© {new Date().getFullYear()} Prabhav Deshpande</span>
          </footer>
        </div>
      </main>
    </MotionConfig>
  );
}

export default Skills;
