"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  X,
} from "lucide-react";

/**
 * Contact form for the portfolio contact section.
 * All validation, loading, success and error handling lives here.
 * The only network call it makes is POST /api/contact.
 */

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  company: string; // honeypot field, always hidden from real visitors
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type Notification = {
  type: "success" | "error";
  message: string;
};

type ApiEnvelope = {
  success?: boolean;
  message?: string;
};

const EMPTY_VALUES: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  company: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LABEL_CLASS =
  "mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]";

const INPUT_CLASS =
  "w-full rounded-xl border bg-[var(--surface-input)] px-4 py-3 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-blue-400/60 focus:bg-[var(--surface-input-focus)] focus:ring-2 focus:ring-blue-400/15 disabled:opacity-60";

function inputClass(hasError: boolean): string {
  return hasError ? `${INPUT_CLASS} border-rose-400/60` : `${INPUT_CLASS} border-[var(--line)]`;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const formVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.05,
      staggerChildren: 0.07,
    },
  },
};

const fieldVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE },
  },
};

const FOCUS_GLOW = "0 0 0 3px rgba(96, 165, 250, 0.18)";
const FOCUS_REST = "0 0 0 0 rgba(96, 165, 250, 0)";

/** Animated inline validation message. */
function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          key={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: EASE }}
          className="mt-2 flex items-center gap-1.5 text-xs text-[var(--rose)]"
        >
          <AlertCircle size={13} />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/** Validate the whole form and return one message per invalid field. */
function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = "Please enter your full name.";
  } else if (fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  } else if (fullName.length > 100) {
    errors.fullName = "Full name must be 100 characters or fewer.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else if (email.length > 254) {
    errors.email = "Email address is too long.";
  }

  if (values.phone.trim().length > 30) {
    errors.phone = "Phone number must be 30 characters or fewer.";
  }

  const subject = values.subject.trim();
  if (!subject) {
    errors.subject = "Please enter a subject.";
  } else if (subject.length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  } else if (subject.length > 150) {
    errors.subject = "Subject must be 150 characters or fewer.";
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = "Please enter your message.";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (message.length > 5000) {
    errors.message = "Message must be 5000 characters or fewer.";
  }

  return errors;
}

/** Read a JSON response without throwing when the body is empty or invalid. */
async function readResponse(response: Response): Promise<ApiEnvelope | null> {
  try {
    return (await response.json()) as ApiEnvelope;
  } catch {
    return null;
  }
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [focusedField, setFocusedField] = useState<keyof FormValues | null>(
    null
  );

  // Extra guard so a double click can never trigger two requests.
  const submissionLock = useRef(false);

  // Auto dismiss notifications after a few seconds.
  useEffect(() => {
    if (!notification) return;
    const timer = window.setTimeout(() => setNotification(null), 6000);
    return () => window.clearTimeout(timer);
  }, [notification]);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));

    // Clear the error as soon as the visitor starts fixing the field.
    if (errors[name as keyof FormValues]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  }

  function showNotification(type: Notification["type"], message: string) {
    setNotification({ type, message });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submissionLock.current || isSubmitting) return;

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      showNotification(
        "error",
        "Please fix the highlighted fields before sending your message."
      );
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
      return;
    }

    submissionLock.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await readResponse(response);

      if (response.ok && data?.success) {
        showNotification(
          "success",
          data.message || "Your message has been sent successfully."
        );
        setValues(EMPTY_VALUES);
        setErrors({});
      } else {
        // Keep everything the visitor typed so they can simply retry.
        showNotification(
          "error",
          data?.message || "Unable to send your message. Please try again."
        );
      }
    } catch {
      showNotification(
        "error",
        "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
      submissionLock.current = false;
    }
  }

  /** Subtle animated focus glow, driven by React focus state. */
  function focusProps(name: keyof FormValues) {
    return {
      onFocus: () => setFocusedField(name),
      onBlur: () => setFocusedField(null),
      animate: {
        boxShadow: focusedField === name ? FOCUS_GLOW : FOCUS_REST,
      },
      transition: { duration: 0.2, ease: EASE },
    };
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.form
        className="mt-6"
        onSubmit={handleSubmit}
        noValidate
        variants={formVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {/* Honeypot field: hidden from people, tempting for bots. */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={handleChange}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <motion.div variants={fieldVariants} data-contact-reveal="">
            <label className={LABEL_CLASS} htmlFor="contact-fullName">
              Full Name <span className="text-rose-400">*</span>
            </label>
            <motion.input
              id="contact-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              maxLength={100}
              placeholder="Your full name"
              className={inputClass(Boolean(errors.fullName))}
              value={values.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "contact-fullName-error" : undefined
              }
              {...focusProps("fullName")}
            />
            <FieldError
              id="contact-fullName-error"
              message={errors.fullName}
            />
          </motion.div>

          {/* Email */}
          <motion.div variants={fieldVariants} data-contact-reveal="">
            <label className={LABEL_CLASS} htmlFor="contact-email">
              Email Address <span className="text-rose-400">*</span>
            </label>
            <motion.input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              className={inputClass(Boolean(errors.email))}
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              {...focusProps("email")}
            />
            <FieldError id="contact-email-error" message={errors.email} />
          </motion.div>

          {/* Phone */}
          <motion.div variants={fieldVariants} data-contact-reveal="">
            <label className={LABEL_CLASS} htmlFor="contact-phone">
              Phone Number
            </label>
            <motion.input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={30}
              placeholder="Optional"
              className={inputClass(Boolean(errors.phone))}
              value={values.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "contact-phone-error" : undefined
              }
              {...focusProps("phone")}
            />
            <FieldError id="contact-phone-error" message={errors.phone} />
          </motion.div>

          {/* Subject */}
          <motion.div variants={fieldVariants} data-contact-reveal="">
            <label className={LABEL_CLASS} htmlFor="contact-subject">
              Subject <span className="text-rose-400">*</span>
            </label>
            <motion.input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={150}
              placeholder="What is this about?"
              className={inputClass(Boolean(errors.subject))}
              value={values.subject}
              onChange={handleChange}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? "contact-subject-error" : undefined
              }
              {...focusProps("subject")}
            />
            <FieldError id="contact-subject-error" message={errors.subject} />
          </motion.div>

          {/* Message */}
          <motion.div
            className="sm:col-span-2"
            variants={fieldVariants}
            data-contact-reveal=""
          >
            <label className={LABEL_CLASS} htmlFor="contact-message">
              Message <span className="text-rose-400">*</span>
            </label>
            <motion.textarea
              id="contact-message"
              name="message"
              rows={6}
              maxLength={5000}
              placeholder="Tell me a little about your project..."
              className={`${inputClass(Boolean(errors.message))} resize-y`}
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
              {...focusProps("message")}
            />
            <FieldError id="contact-message-error" message={errors.message} />
          </motion.div>
        </div>

        <motion.div
          className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center"
          variants={fieldVariants}
          data-contact-reveal=""
        >
          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 disabled:transform-none disabled:hover:transform-none sm:w-auto"
            style={{ transitionProperty: "border-color, background-color" }}
            whileHover={
              isSubmitting ? undefined : { y: -2, scale: 1.015 }
            }
            whileTap={isSubmitting ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
          >
            <motion.span
              key={isSubmitting ? "sending" : "idle"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="inline-flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={17} />
                  Send Message
                </>
              )}
            </motion.span>
          </motion.button>

          <p className="text-xs leading-6 text-[var(--muted)]">
            Your email stays private and is only used to reply to you.
          </p>
        </motion.div>

        {/* Lightweight notification */}
        <AnimatePresence mode="wait">
          {notification && (
            <motion.div
              key={notification.message}
              className="fixed bottom-5 left-0 right-0 z-[60] mx-auto w-[min(440px,calc(100%-28px))] sm:left-auto sm:right-6 sm:mx-0"
              role={notification.type === "error" ? "alert" : "status"}
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div
                className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-2xl backdrop-blur-md ${
                  notification.type === "success"
                    ? "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                    : "border-[var(--error-border)] bg-[var(--error-bg)] text-[var(--error-text)]"
                }`}
              >
                {notification.type === "success" ? (
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                )}

                <p className="text-sm leading-6">{notification.message}</p>

                <motion.button
                  type="button"
                  onClick={() => setNotification(null)}
                  aria-label="Close notification"
                  className="ml-auto shrink-0 rounded-md p-1 transition hover:bg-[var(--surface-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--line)]"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <X size={15} />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>
    </MotionConfig>
  );
}
