import { useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiLoader,
  FiSend,
} from "react-icons/fi";
import { SCRIPT_URL } from "./contactData";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_PATTERN = /^[+\d\s\-()]+$/;
const DUPLICATE_COOLDOWN_MS = 15000;

const FIELD_LIMITS = {
  name: 100,
  email: 160,
  phone: 25,
  subject: 160,
  message: 3000,
};

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  website: "", // Honeypot spam trap — real visitors never fill this
};

function createSubmissionId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `sub-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function buildPayloadFingerprint(values) {
  return JSON.stringify({
    name: values.name.trim().toLowerCase(),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    subject: values.subject.trim().toLowerCase(),
    message: values.message.trim(),
  });
}

function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = "Please enter your full name.";
  } else if (trimmedName.length > FIELD_LIMITS.name) {
    errors.name = `Name must be ${FIELD_LIMITS.name} characters or fewer.`;
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (
    trimmedEmail.length > FIELD_LIMITS.email ||
    !EMAIL_PATTERN.test(trimmedEmail)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (trimmedPhone) {
    const digitsOnly = trimmedPhone.replace(/\D/g, "");
    if (
      !PHONE_CHARS_PATTERN.test(trimmedPhone) ||
      digitsOnly.length < 7 ||
      digitsOnly.length > 15 ||
      trimmedPhone.length > FIELD_LIMITS.phone
    ) {
      errors.phone = "Enter a valid phone number (7–15 digits) or leave blank.";
    }
  }

  if (!trimmedSubject) {
    errors.subject = "Please enter a subject.";
  } else if (trimmedSubject.length > FIELD_LIMITS.subject) {
    errors.subject = `Subject must be ${FIELD_LIMITS.subject} characters or fewer.`;
  }

  if (!trimmedMessage) {
    errors.message = "Please enter your message.";
  } else if (trimmedMessage.length > FIELD_LIMITS.message) {
    errors.message = `Message must be ${FIELD_LIMITS.message} characters or fewer.`;
  }

  return errors;
}

function ContactForm({ shouldReduceMotion }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error' | 'warning', text: string }

  const submittingRef = useRef(false);
  const submissionIdRef = useRef(createSubmissionId());
  const lastSubmittedRef = useRef({ fingerprint: "", timestamp: 0 });
  const formLoadedAtRef = useRef(Date.now());

  const handleFieldChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => {
      const updated = { ...prev, [field]: nextValue };
      return updated;
    });

    // Editing generates a fresh idempotency ID so corrected retries aren't treated as duplicates
    if (field !== "website") {
      submissionIdRef.current = createSubmissionId();
    }

    if (feedback) setFeedback(null);

    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading || submittingRef.current) return;

    setFeedback(null);
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: "error",
        text: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    const fingerprint = buildPayloadFingerprint(values);
    const now = Date.now();
    if (
      lastSubmittedRef.current.fingerprint === fingerprint &&
      now - lastSubmittedRef.current.timestamp < DUPLICATE_COOLDOWN_MS
    ) {
      setFeedback({
        type: "warning",
        text: "This message was already submitted a moment ago. Please wait before sending again.",
      });
      return;
    }

    setErrors({});
    submittingRef.current = true;
    setLoading(true);

    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedPhone = values.phone.trim();
    const trimmedSubject = values.subject.trim();
    const trimmedMessage = values.message.trim();

    /*
     * Sends structured fields for the upgraded Apps Script backend AND preserves
     * legacy `contact` so the existing live deployment remains compatible until updated.
     */
    const legacyContact = trimmedPhone
      ? `${trimmedEmail} | ${trimmedPhone}`
      : trimmedEmail;

    const payload = new URLSearchParams({
      submissionId: submissionIdRef.current,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      contact: legacyContact,
      subject: trimmedSubject,
      message: trimmedMessage,
      status: "New",
      website: values.website, // Honeypot field
      formLoadedAt: String(formLoadedAtRef.current),
    });

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const result = await response.json();

      if (result?.status === "duplicate") {
        setValues(INITIAL_VALUES);
        setErrors({});
        submissionIdRef.current = createSubmissionId();
        lastSubmittedRef.current = { fingerprint, timestamp: Date.now() };
        formLoadedAtRef.current = Date.now();
        setFeedback({
          type: "success",
          text: "Your message was already received and saved — no duplicate was created.",
        });
        return;
      }

      if (result?.status !== "success") {
        throw new Error(result?.message || "Unable to save message");
      }

      // Confirmed saved in Google Sheets — safe to reset form
      setValues(INITIAL_VALUES);
      setErrors({});
      submissionIdRef.current = createSubmissionId();
      lastSubmittedRef.current = { fingerprint, timestamp: Date.now() };
      formLoadedAtRef.current = Date.now();

      // Surface honest status without faking notifications if backend reports a delivery issue
      const notif = result?.notifications;
      const emailFailed = notif && notif.email === "failed";
      const whatsappFailed = notif && notif.whatsapp === "failed";

      if (emailFailed || whatsappFailed) {
        setFeedback({
          type: "warning",
          text: "Your message has been saved safely. Instant alert delivery had a temporary issue, so please allow a little extra time for my reply.",
        });
      } else {
        setFeedback({
          type: "success",
          text: "Thank you! Your message has been sent and saved successfully.",
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
      // Preserve every entered field so the visitor never loses their message
      setFeedback({
        type: "error",
        text: "Could not confirm your submission. Your message has been preserved — please try again or email me directly.",
      });
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <div
      className="contact-glass-card contact-form-card"
      role="region"
      aria-labelledby="contact-form-heading"
    >
      <div className="contact-form-header">
        <h2 id="contact-form-heading" className="contact-card-title">
          Send Me a Message
        </h2>
        <p className="contact-card-desc">
          Fill in the details below to get in touch.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {/* Hidden Honeypot Anti-Spam Trap (never shown or announced to users) */}
        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field blank</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleFieldChange("website")}
          />
        </div>

        {/* Row 1: Full Name + Email Address */}
        <div className="contact-form-row">
          <div className="contact-field">
            <label htmlFor="contact-name" className="contact-label">
              Full Name <span className="contact-required">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={FIELD_LIMITS.name}
              className={`contact-input${errors.name ? " contact-input-error" : ""}`}
              placeholder="Your full name"
              value={values.name}
              onChange={handleFieldChange("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              disabled={loading}
              required
            />
            {errors.name && (
              <span
                id="contact-name-error"
                className="contact-field-error"
                role="alert"
              >
                {errors.name}
              </span>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email" className="contact-label">
              Email Address <span className="contact-required">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={FIELD_LIMITS.email}
              className={`contact-input${errors.email ? " contact-input-error" : ""}`}
              placeholder="you@example.com"
              value={values.email}
              onChange={handleFieldChange("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              disabled={loading}
              required
            />
            {errors.email && (
              <span
                id="contact-email-error"
                className="contact-field-error"
                role="alert"
              >
                {errors.email}
              </span>
            )}
          </div>
        </div>

        {/* Row 2: Subject + Optional Phone Number */}
        <div className="contact-form-row contact-form-row-subject">
          <div className="contact-field">
            <label htmlFor="contact-subject" className="contact-label">
              Subject <span className="contact-required">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={FIELD_LIMITS.subject}
              className={`contact-input${errors.subject ? " contact-input-error" : ""}`}
              placeholder="Project, internship, or collaboration"
              value={values.subject}
              onChange={handleFieldChange("subject")}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? "contact-subject-error" : undefined
              }
              disabled={loading}
              required
            />
            {errors.subject && (
              <span
                id="contact-subject-error"
                className="contact-field-error"
                role="alert"
              >
                {errors.subject}
              </span>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="contact-phone" className="contact-label">
              Phone <span className="contact-optional">(Optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={FIELD_LIMITS.phone}
              className={`contact-input${errors.phone ? " contact-input-error" : ""}`}
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={handleFieldChange("phone")}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              disabled={loading}
            />
            {errors.phone && (
              <span
                id="contact-phone-error"
                className="contact-field-error"
                role="alert"
              >
                {errors.phone}
              </span>
            )}
          </div>
        </div>

        {/* Row 3: Message (full width) */}
        <div className="contact-field contact-field-grow">
          <div className="contact-label-row">
            <label htmlFor="contact-message" className="contact-label">
              Message <span className="contact-required">*</span>
            </label>
            <span className="contact-char-count" aria-hidden="true">
              {values.message.length}/{FIELD_LIMITS.message}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            maxLength={FIELD_LIMITS.message}
            className={`contact-input contact-textarea${errors.message ? " contact-input-error" : ""}`}
            placeholder="Tell me about your idea, opportunity, or how we can collaborate..."
            value={values.message}
            onChange={handleFieldChange("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            disabled={loading}
            required
          />
          {errors.message && (
            <span
              id="contact-message-error"
              className="contact-field-error"
              role="alert"
            >
              {errors.message}
            </span>
          )}
        </div>

        {/* Inline Status Feedback */}
        <AnimatePresence mode="wait">
          {feedback && (
            <Motion.div
              key={`${feedback.type}-${feedback.text}`}
              className={`contact-feedback contact-feedback-${feedback.type}`}
              role={feedback.type === "error" ? "alert" : "status"}
              aria-live="polite"
              initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? {} : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {feedback.type === "success" ? (
                <FiCheckCircle aria-hidden="true" />
              ) : (
                <FiAlertCircle aria-hidden="true" />
              )}
              <span>{feedback.text}</span>
            </Motion.div>
          )}
        </AnimatePresence>

        {/* Submit Button */}
        <button
          type="submit"
          className="contact-submit-btn"
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? (
            <>
              <FiLoader className="contact-spinner" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <FiSend aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
