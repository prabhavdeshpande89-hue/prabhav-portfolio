import { Link } from "react-router-dom";
import { motion as Motion, MotionConfig, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import Ambient3DBackground from "./home/Ambient3DBackground";
import Profile3DCard from "./home/Profile3DCard";
import TiltGlassCard from "./home/TiltGlassCard";
import { COMPACT_INFO_CARDS, HERO_CONTENT } from "./home/homeData";
import "./home/Hero.css";

function HeroContent() {
  const shouldReduceMotion = useReducedMotion();
  const resumeHref = `${import.meta.env.BASE_URL}${HERO_CONTENT.resumeFileName}`;

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.52,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
        };

  return (
    <main className="home-page">
      <Ambient3DBackground />

      <div className="home-container">
        {/* ==================== COMPACT TWO-COLUMN HERO ==================== */}
        <section className="home-hero" aria-label="Introduction">
          <div className="home-hero-content">
            <Motion.p className="home-greeting" {...fadeUp(0.04)}>
              <span className="home-greeting-line" aria-hidden="true" />
              {HERO_CONTENT.greeting}
            </Motion.p>

            <Motion.h1 className="home-name" {...fadeUp(0.09)}>
              {HERO_CONTENT.nameFirst}{" "}
              <span className="home-name-accent">{HERO_CONTENT.nameLast}</span>
            </Motion.h1>

            <Motion.p className="home-roles" {...fadeUp(0.14)}>
              {HERO_CONTENT.roles.map((role, index) => (
                <span key={role} className="home-role-item">
                  <span>{role}</span>
                  {index < HERO_CONTENT.roles.length - 1 && (
                    <span className="home-role-sep" aria-hidden="true">
                      |
                    </span>
                  )}
                </span>
              ))}
            </Motion.p>

            <Motion.p className="home-description" {...fadeUp(0.19)}>
              {HERO_CONTENT.description}
            </Motion.p>

            <Motion.div className="home-cta-group" {...fadeUp(0.24)}>
              <Link to="/projects" className="home-btn home-btn-primary">
                <span>View Projects</span>
                <FiArrowRight aria-hidden="true" />
              </Link>

              <a
                href={resumeHref}
                download={HERO_CONTENT.resumeFileName}
                className="home-btn home-btn-secondary"
              >
                <FiDownload aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </Motion.div>
          </div>

          <Profile3DCard />
        </section>

        {/* ============ THREE COMPACT HORIZONTAL INFO CARDS ============ */}
        <div className="home-compact-grid" role="region" aria-label="Key details">
          {COMPACT_INFO_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <TiltGlassCard
                key={card.id}
                maxTilt={4}
                delay={0.28 + index * 0.06}
              >
                <span className="home-info-icon-box" aria-hidden="true">
                  <Icon />
                </span>
                <div className="home-info-text">
                  <span className="home-info-label">{card.label}</span>
                  <span className="home-info-value">{card.value}</span>
                </div>
              </TiltGlassCard>
            );
          })}
        </div>
      </div>
    </main>
  );
}

function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <HeroContent />
    </MotionConfig>
  );
}

export default Hero;
