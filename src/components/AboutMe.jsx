import { Link } from "react-router-dom";
import { motion as Motion, MotionConfig, useReducedMotion } from "framer-motion";
import {
  FiArrowRight,
  FiCompass,
  FiMail,
  FiMap,
  FiUser,
} from "react-icons/fi";
import {
  BEYOND_CODE_CARDS,
  INTEREST_TAGS,
  JOURNEY_ITEMS,
  STORY_PARAGRAPHS,
  VISION_TEXT,
} from "./about/aboutData";
import "./about/AboutMe.css";

function AboutMe() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.42,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
        };

  return (
    <MotionConfig reducedMotion="user">
      <main className="about-page">
        <div className="about-ambient-bg" aria-hidden="true" />
        <div className="about-pattern" aria-hidden="true" />

        <div className="about-viewport-grid">
          {/* ==================== ROW 1: CENTERED HEADING ==================== */}
          <Motion.header className="about-header" {...fadeUp(0.02)}>
            <p className="about-eyebrow">
              <span className="about-eyebrow-line" aria-hidden="true" />
              GET TO KNOW ME
              <span className="about-eyebrow-line" aria-hidden="true" />
            </p>
            <h1 className="about-title">
              Behind the <span className="about-title-accent">Code.</span>
            </h1>
            <p className="about-subtitle">
              Developer. Learner. Creative Explorer.
            </p>
          </Motion.header>

          {/* ==================== ROW 2: TWO-COLUMN MAIN ==================== */}
          <div className="about-main-grid">
            {/* LEFT: PERSONAL INTRODUCTION & IDENTITY */}
            <Motion.section
              className="about-glass-card"
              aria-label="Personal introduction"
              {...fadeUp(0.08)}
            >
              <div className="about-identity-row">
                <div className="about-monogram" aria-hidden="true">
                  PD
                </div>
                <div>
                  <h2 className="about-name">Prabhav Deshpande</h2>
                  <p className="about-role">
                    MCA Student | Developer | AI Enthusiast
                  </p>
                </div>
              </div>

              <h3 className="about-section-label">
                <FiUser aria-hidden="true" />
                <span>My Story</span>
              </h3>

              <div className="about-story-body">
                {STORY_PARAGRAPHS.map((paragraph, idx) => (
                  <p key={idx} className="about-story-p">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="about-tags-row" aria-label="Core interests">
                {INTEREST_TAGS.map((tag) => (
                  <span key={tag} className="about-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </Motion.section>

            {/* RIGHT: MY JOURNEY TIMELINE */}
            <Motion.section
              className="about-glass-card"
              aria-label="Academic and professional journey"
              {...fadeUp(0.14)}
            >
              <h2 className="about-section-label">
                <FiMap aria-hidden="true" />
                <span>My Journey</span>
              </h2>

              <div className="about-timeline">
                {JOURNEY_ITEMS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Motion.div
                      key={item.id}
                      className="about-tl-item"
                      initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.18 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Motion.span
                        className="about-tl-dot"
                        aria-hidden="true"
                        initial={shouldReduceMotion ? false : { scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.24 + idx * 0.08 }}
                      />

                      <div className="about-tl-top">
                        <div className="about-tl-title-wrap">
                          <Icon className="about-tl-icon" aria-hidden="true" />
                          <h3 className="about-tl-title">{item.title}</h3>
                        </div>
                        <span className="about-tl-status">{item.status}</span>
                      </div>

                      <p className="about-tl-meta">
                        {item.org} · {item.period}
                      </p>

                      {item.highlight && (
                        <span className="about-tl-cgpa">{item.highlight}</span>
                      )}

                      {item.detail && (
                        <p className="about-tl-detail">{item.detail}</p>
                      )}
                    </Motion.div>
                  );
                })}
              </div>
            </Motion.section>
          </div>

          {/* ==================== ROW 3: BEYOND THE CODE ==================== */}
          <section
            className="about-beyond-section"
            aria-label="Beyond the Code"
          >
            <h2 className="about-section-label">Beyond the Code</h2>

            <div className="about-beyond-grid">
              {BEYOND_CODE_CARDS.map((card, idx) => {
                const Icon = card.icon;
                const inner = (
                  <>
                    <span className="about-interest-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <div className="about-interest-text">
                      <div className="about-interest-title-row">
                        <h3 className="about-interest-title">{card.title}</h3>
                        {card.to && (
                          <FiArrowRight
                            className="about-interest-arrow"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="about-interest-desc">{card.description}</p>
                    </div>
                  </>
                );

                return (
                  <Motion.div
                    key={card.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.34,
                      delay: 0.22 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {card.to ? (
                      <Link
                        to={card.to}
                        className="about-interest-card"
                        aria-label={`${card.title} — ${card.linkLabel}`}
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div className="about-interest-card">{inner}</div>
                    )}
                  </Motion.div>
                );
              })}
            </div>
          </section>

          {/* ==================== ROW 4: MY VISION + CTAs ==================== */}
          <Motion.section
            className="about-vision-bar"
            aria-label="My Vision"
            {...fadeUp(0.3)}
          >
            <div className="about-vision-left">
              <span className="about-vision-icon" aria-hidden="true">
                <FiCompass />
              </span>
              <div>
                <h2 className="about-vision-heading">My Vision</h2>
                <p className="about-vision-text">{VISION_TEXT}</p>
              </div>
            </div>

            <div className="about-cta-group">
              <Link to="/projects" className="about-btn about-btn-primary">
                <span>Explore My Work</span>
                <FiArrowRight aria-hidden="true" />
              </Link>
              <Link to="/contact" className="about-btn about-btn-secondary">
                <FiMail aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </Link>
            </div>
          </Motion.section>

          {/* ==================== ROW 5: COMPACT FOOTER ==================== */}
          <footer className="about-footer">
            <span>Prabhav Deshpande — Personal Profile</span>
            <span>© {new Date().getFullYear()} Prabhav Deshpande</span>
          </footer>
        </div>
      </main>
    </MotionConfig>
  );
}

export default AboutMe;
