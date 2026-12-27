import { motion as Motion, MotionConfig, useReducedMotion } from "framer-motion";
import {
  AVAILABILITY_CONFIG,
  CONTACT_INFO_ITEMS,
  SOCIAL_LINKS,
} from "./contact/contactData";
import ContactForm from "./contact/ContactForm";
import "./contact/Contact.css";

function Contact() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.4,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
        };

  return (
    <MotionConfig reducedMotion="user">
      <main className="contact-page">
        <div className="contact-ambient-bg" aria-hidden="true" />
        <div className="contact-pattern" aria-hidden="true" />

        <div className="contact-viewport-grid">
          {/* ==================== ROW 1: PAGE HEADING ==================== */}
          <Motion.header className="contact-header" {...fadeUp(0.02)}>
            <p className="contact-eyebrow">
              <span className="contact-eyebrow-line" aria-hidden="true" />
              GET IN TOUCH
              <span className="contact-eyebrow-line" aria-hidden="true" />
            </p>
            <h1 className="contact-title">
              Let&apos;s Build Something{" "}
              <span className="contact-title-accent">Great.</span>
            </h1>
            <p className="contact-subtitle">
              Have an idea, opportunity or collaboration in mind? Let&apos;s
              connect.
            </p>
          </Motion.header>

          {/* ==================== ROW 2: 40% / 60% TWO-COLUMN ==================== */}
          <div className="contact-main-grid">
            {/* LEFT COLUMN (40%) */}
            <div className="contact-left-col">
              {/* Contact Information Card */}
              <Motion.div
                className="contact-glass-card contact-info-card"
                role="region"
                aria-labelledby="contact-info-heading"
                {...fadeUp(0.08)}
              >
                <div>
                  <h2 id="contact-info-heading" className="contact-card-title">
                    Let&apos;s Connect
                  </h2>
                  <p className="contact-card-desc">
                    I&apos;m interested in exciting projects, professional
                    opportunities and meaningful collaborations.
                  </p>
                </div>

                <div className="contact-info-list">
                  {CONTACT_INFO_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.id} className="contact-info-item">
                        <span className="contact-info-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <div className="contact-info-meta">
                          <span className="contact-info-label">
                            {item.label}
                          </span>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="contact-info-value"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <span className="contact-info-value">
                              {item.value}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Motion.div>

              {/* Social Media Card */}
              <Motion.div
                className="contact-glass-card contact-social-card"
                role="region"
                aria-labelledby="contact-social-heading"
                {...fadeUp(0.14)}
              >
                <h2
                  id="contact-social-heading"
                  className="contact-section-label"
                >
                  Find Me Online
                </h2>
                <div className="contact-social-row">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        target={social.external ? "_blank" : undefined}
                        rel={
                          social.external ? "noopener noreferrer" : undefined
                        }
                        className="contact-social-btn"
                        aria-label={social.tooltip}
                        title={social.tooltip}
                        data-tooltip={social.label}
                      >
                        <Icon aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </Motion.div>

              {/* Availability Card (configurable via AVAILABILITY_CONFIG) */}
              <Motion.div
                className="contact-glass-card contact-availability-card"
                role="status"
                aria-live="polite"
                {...fadeUp(0.2)}
              >
                <span className="contact-status-dot-wrap" aria-hidden="true">
                  {AVAILABILITY_CONFIG.isAvailable && (
                    <span className="contact-status-ping" />
                  )}
                  <span
                    className={`contact-status-dot${
                      AVAILABILITY_CONFIG.isAvailable ? "" : " is-unavailable"
                    }`}
                  />
                </span>
                <div>
                  <h2 className="contact-availability-title">
                    {AVAILABILITY_CONFIG.heading}
                  </h2>
                  <p className="contact-availability-desc">
                    {AVAILABILITY_CONFIG.description}
                  </p>
                </div>
              </Motion.div>
            </div>

            {/* RIGHT COLUMN (60%) */}
            <Motion.div className="contact-right-col" {...fadeUp(0.12)}>
              <ContactForm shouldReduceMotion={shouldReduceMotion} />
            </Motion.div>
          </div>

          {/* ==================== ROW 3: COMPACT FOOTER ==================== */}
          <footer className="contact-footer">
            <span>Prabhav Deshpande — Get In Touch</span>
            <span>© {new Date().getFullYear()} Prabhav Deshpande</span>
          </footer>
        </div>
      </main>
    </MotionConfig>
  );
}

export default Contact;
