import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion as Motion,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import { FaGithub, FaGraduationCap, FaLinkedinIn } from "react-icons/fa";
import {
  FiArrowRight,
  FiBriefcase,
  FiCode,
  FiCompass,
  FiDownload,
  FiExternalLink,
  FiEye,
  FiFileText,
  FiFolder,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { PROJECTS } from "./projects/projectsData";
import ResumePdfModal from "./resume/ResumePdfModal";
import {
  EDUCATION_TIMELINE,
  EXPERIENCE_ITEMS,
  OVERVIEW_DOMAINS,
  PROFILE_INFO,
  RESUME_FILE_NAME,
  RESUME_PDF_PATH,
  RESUME_SKILL_GROUPS,
  SUMMARY_TEXT,
} from "./resume/resumeData";
import "./resume/Resume.css";

const TABS = [
  { id: "overview", label: "Overview", icon: FiCompass },
  { id: "education", label: "Education", icon: FaGraduationCap },
  { id: "experience", label: "Experience", icon: FiBriefcase },
  { id: "projects", label: "Projects", icon: FiFolder },
  { id: "skills", label: "Technical Skills", icon: FiCode },
];

function Resume() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isPdfOpen, setIsPdfOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Select top 4 prioritized projects directly from existing centralized data
  const featuredProjects = PROJECTS.slice(0, 4);

  const paneMotion = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -6 },
        transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <MotionConfig reducedMotion="user">
      <main className="resume-page">
        <div className="resume-ambient-glow" aria-hidden="true" />

        <div className="resume-viewport-grid">
          {/* ==================== ROW 1: HEADING & DOWNLOAD CTA ==================== */}
          <header className="resume-header">
            <div className="resume-header-text">
              <p className="resume-eyebrow">
                <span className="resume-eyebrow-line" aria-hidden="true" />
                PROFESSIONAL PROFILE
              </p>
              <h1 className="resume-title">
                Resume &amp;{" "}
                <span className="resume-title-accent">Career.</span>
              </h1>
              <p className="resume-subtitle">
                Explore my academic journey, professional experience and
                technical expertise.
              </p>
            </div>

            <a
              href={RESUME_PDF_PATH}
              download={RESUME_FILE_NAME}
              className="resume-btn resume-btn-primary"
            >
              <FiDownload aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </header>

          {/* ==================== ROW 2: PROFILE + SUMMARY ==================== */}
          <div className="resume-top-grid">
            <section
              className="resume-glass-card"
              aria-label="Profile contact details"
            >
              <div className="resume-profile-head">
                <div>
                  <h2 className="resume-profile-name">{PROFILE_INFO.name}</h2>
                  <p className="resume-profile-role">{PROFILE_INFO.role}</p>
                </div>

                <div className="resume-profile-socials">
                  <a
                    href={PROFILE_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub"
                    className="resume-social-link"
                  >
                    <FaGithub aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                    className="resume-social-link"
                  >
                    <FaLinkedinIn aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="resume-contact-list">
                <span className="resume-contact-item">
                  <FiMapPin className="resume-contact-icon" aria-hidden="true" />
                  <span>{PROFILE_INFO.location}</span>
                </span>
                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="resume-contact-item"
                >
                  <FiMail className="resume-contact-icon" aria-hidden="true" />
                  <span>{PROFILE_INFO.email}</span>
                </a>
                <a
                  href={PROFILE_INFO.phoneHref}
                  className="resume-contact-item"
                >
                  <FiPhone className="resume-contact-icon" aria-hidden="true" />
                  <span>{PROFILE_INFO.phone}</span>
                </a>
              </div>
            </section>

            <section
              className="resume-glass-card"
              aria-label="Professional summary"
            >
              <div className="resume-summary-head">
                <h2 className="resume-card-eyebrow">Professional Summary</h2>
                <span className="resume-cgpa-badge">
                  BCA Hons · CGPA {SUMMARY_TEXT.cgpa}
                </span>
              </div>
              <p className="resume-summary-text">
                {SUMMARY_TEXT.beforeCgpa}
                <strong>{SUMMARY_TEXT.cgpa}</strong>
                {SUMMARY_TEXT.afterCgpa}
              </p>
            </section>
          </div>

          {/* ==================== ROW 3: NAVIGATION TABS ==================== */}
          <div
            className="resume-tabs"
            role="tablist"
            aria-label="Resume sections"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`resume-tab-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* ==================== ROW 4: DYNAMIC TAB PANEL ==================== */}
          <section className="resume-content-panel" role="tabpanel">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <Motion.div
                  key="overview"
                  className="resume-tab-pane"
                  {...paneMotion}
                >
                  <div className="resume-overview-grid">
                    <div className="resume-mini-box">
                      <div className="resume-mini-head">
                        <FaGraduationCap aria-hidden="true" />
                        <span>Current Academic Status</span>
                      </div>
                      <p className="resume-mini-title">
                        Master of Computer Applications (MCA)
                      </p>
                      <p className="resume-mini-sub">
                        Chanakya University, Bengaluru · 2026 – Present
                      </p>
                    </div>

                    <div className="resume-mini-box">
                      <div className="resume-mini-head">
                        <FaGraduationCap aria-hidden="true" />
                        <span>Completed Degree</span>
                      </div>
                      <p className="resume-mini-title">
                        BCA (Honours) — CGPA 8.14 / 10
                      </p>
                      <p className="resume-mini-sub">
                        Chanakya University, Bengaluru · 2022 – 2026
                      </p>
                    </div>

                    <div className="resume-mini-box">
                      <div className="resume-mini-head">
                        <FiBriefcase aria-hidden="true" />
                        <span>Professional Experience</span>
                      </div>
                      <p className="resume-mini-title">
                        App Admin Intern — Daivbharathi
                      </p>
                      <p className="resume-mini-sub">
                        Dec 2025 – Present · Operations &amp; backend config
                      </p>
                    </div>

                    <div className="resume-mini-box">
                      <div className="resume-mini-head">
                        <FiCode aria-hidden="true" />
                        <span>Primary Technical Domains</span>
                      </div>
                      <div className="resume-domain-pills">
                        {OVERVIEW_DOMAINS.map((domain) => (
                          <span key={domain} className="resume-chip">
                            {domain}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Motion.div>
              )}

              {activeTab === "education" && (
                <Motion.div
                  key="education"
                  className="resume-tab-pane"
                  {...paneMotion}
                >
                  <div className="resume-pane-head">
                    <h3 className="resume-pane-title">
                      <FaGraduationCap aria-hidden="true" />
                      <span>Academic Timeline</span>
                    </h3>
                  </div>

                  <div className="resume-timeline">
                    {EDUCATION_TIMELINE.map((item) => (
                      <div key={item.degree} className="resume-timeline-item">
                        <span
                          className="resume-timeline-dot"
                          aria-hidden="true"
                        />
                        <div className="resume-tl-top">
                          <h4 className="resume-tl-title">{item.degree}</h4>
                          <div className="resume-tl-badges">
                            <span className="resume-chip resume-chip-muted">
                              {item.period}
                            </span>
                            <span className="resume-chip">{item.status}</span>
                          </div>
                        </div>
                        <p className="resume-tl-org">{item.institution}</p>
                        {item.highlight && (
                          <span className="resume-chip">{item.highlight}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </Motion.div>
              )}

              {activeTab === "experience" && (
                <Motion.div
                  key="experience"
                  className="resume-tab-pane"
                  {...paneMotion}
                >
                  <div className="resume-pane-head">
                    <h3 className="resume-pane-title">
                      <FiBriefcase aria-hidden="true" />
                      <span>Experience &amp; Internships</span>
                    </h3>
                  </div>

                  <div className="resume-timeline">
                    {EXPERIENCE_ITEMS.map((item) => (
                      <div
                        key={`${item.role}-${item.organization}`}
                        className="resume-timeline-item"
                      >
                        <span
                          className="resume-timeline-dot"
                          aria-hidden="true"
                        />
                        <div className="resume-tl-top">
                          <h4 className="resume-tl-title">{item.role}</h4>
                          <div className="resume-tl-badges">
                            <span className="resume-chip resume-chip-muted">
                              {item.period}
                            </span>
                            <span className="resume-chip">{item.type}</span>
                          </div>
                        </div>
                        <p className="resume-tl-org">{item.organization}</p>
                        {item.description && (
                          <p className="resume-tl-desc">{item.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </Motion.div>
              )}

              {activeTab === "projects" && (
                <Motion.div
                  key="projects"
                  className="resume-tab-pane"
                  {...paneMotion}
                >
                  <div className="resume-pane-head">
                    <h3 className="resume-pane-title">
                      <FiFolder aria-hidden="true" />
                      <span>Selected Projects</span>
                    </h3>
                    <Link to="/projects" className="resume-inline-link">
                      <span>View All Projects</span>
                      <FiArrowRight aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="resume-projects-grid">
                    {featuredProjects.map((project) => (
                      <article key={project.id} className="resume-proj-card">
                        <div className="resume-proj-head">
                          <h4 className="resume-proj-title">{project.title}</h4>
                          <div className="resume-proj-links">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} GitHub repository`}
                                className="resume-proj-icon-link"
                              >
                                <FaGithub aria-hidden="true" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} live demo`}
                                className="resume-proj-icon-link"
                              >
                                <FiExternalLink aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                        <p className="resume-proj-desc">
                          {project.description}
                        </p>
                        <div className="resume-proj-tags">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span key={tech} className="resume-mini-tag">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </Motion.div>
              )}

              {activeTab === "skills" && (
                <Motion.div
                  key="skills"
                  className="resume-tab-pane"
                  {...paneMotion}
                >
                  <div className="resume-pane-head">
                    <h3 className="resume-pane-title">
                      <FiCode aria-hidden="true" />
                      <span>Technical Skills Snapshot</span>
                    </h3>
                    <Link to="/skills" className="resume-inline-link">
                      <span>View All Skills</span>
                      <FiArrowRight aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="resume-skills-grid">
                    {RESUME_SKILL_GROUPS.map((group) => (
                      <div key={group.id} className="resume-skill-group">
                        <h4 className="resume-skill-group-title">
                          {group.title}
                        </h4>
                        <div className="resume-skill-list">
                          {group.items.map((skill) => {
                            const Icon = skill.icon;
                            return (
                              <span
                                key={skill.name}
                                className="resume-skill-pill"
                              >
                                <Icon
                                  style={{ color: skill.color }}
                                  aria-hidden="true"
                                />
                                <span>{skill.name}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </Motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* ==================== ROW 5: HORIZONTAL RESUME PDF BAR ==================== */}
          <div className="resume-doc-bar" aria-label="Resume document actions">
            <div className="resume-doc-left">
              <span className="resume-doc-icon" aria-hidden="true">
                <FiFileText />
              </span>
              <div>
                <p className="resume-doc-title">My Professional Resume</p>
                <p className="resume-doc-sub">{RESUME_FILE_NAME} · PDF</p>
              </div>
            </div>

            <div className="resume-doc-actions">
              <button
                type="button"
                className="resume-btn resume-btn-secondary"
                onClick={() => setIsPdfOpen(true)}
              >
                <FiEye aria-hidden="true" />
                <span>View Resume</span>
              </button>
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_FILE_NAME}
                className="resume-btn resume-btn-primary"
              >
                <FiDownload aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* ==================== ROW 6: COMPACT FOOTER ==================== */}
          <footer className="resume-footer">
            <span>Prabhav Deshpande — Curriculum Vitae</span>
            <span>© {new Date().getFullYear()} Prabhav Deshpande</span>
          </footer>
        </div>

        {/* ==================== PDF VIEWER MODAL ==================== */}
        <ResumePdfModal
          isOpen={isPdfOpen}
          onClose={() => setIsPdfOpen(false)}
        />
      </main>
    </MotionConfig>
  );
}

export default Resume;
