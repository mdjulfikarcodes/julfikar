"use client";

import { useEffect, useRef, useState } from "react";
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
  "mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400";

const INPUT_CLASS =
  "w-full rounded-xl border bg-white/[.03] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/60 focus:bg-white/[.05] focus:ring-2 focus:ring-blue-400/15 disabled:opacity-60";

function inputClass(hasError: boolean): string {
  return hasError ? `${INPUT_CLASS} border-rose-400/60` : `${INPUT_CLASS} border-white/10`;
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

  return (
    <form className="mt-6" onSubmit={handleSubmit} noValidate>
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
        <div>
          <label className={LABEL_CLASS} htmlFor="contact-fullName">
            Full Name <span className="text-rose-400">*</span>
          </label>
          <input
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
          />
          {errors.fullName && (
            <p
              id="contact-fullName-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle size={13} />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className={LABEL_CLASS} htmlFor="contact-email">
            Email Address <span className="text-rose-400">*</span>
          </label>
          <input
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
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle size={13} />
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className={LABEL_CLASS} htmlFor="contact-phone">
            Phone Number
          </label>
          <input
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
          />
          {errors.phone && (
            <p
              id="contact-phone-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle size={13} />
              {errors.phone}
            </p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label className={LABEL_CLASS} htmlFor="contact-subject">
            Subject <span className="text-rose-400">*</span>
          </label>
          <input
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
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle size={13} />
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label className={LABEL_CLASS} htmlFor="contact-message">
            Message <span className="text-rose-400">*</span>
          </label>
          <textarea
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
          />
          {errors.message && (
            <p
              id="contact-message-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle size={13} />
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 disabled:transform-none disabled:hover:transform-none sm:w-auto"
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
        </button>

        <p className="text-xs leading-6 text-slate-500">
          Your email stays private and is only used to reply to you.
        </p>
      </div>

      {/* Lightweight notification */}
      {notification && (
        <div
          className="fixed bottom-5 left-1/2 z-[60] w-[min(440px,calc(100%-28px))] -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0"
          role={notification.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          <div
            className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-2xl backdrop-blur-md ${
              notification.type === "success"
                ? "border-emerald-400/30 bg-emerald-950/90 text-emerald-100"
                : "border-rose-400/30 bg-rose-950/90 text-rose-100"
            }`}
          >
            {notification.type === "success" ? (
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            ) : (
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
            )}

            <p className="text-sm leading-6">{notification.message}</p>

            <button
              type="button"
              onClick={() => setNotification(null)}
              aria-label="Close notification"
              className="ml-auto shrink-0 rounded-md p-1 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              <X size={15} />
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
