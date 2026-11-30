"use client";

import React, { useEffect, useRef, useState } from "react";
import { HERO_CONTENT, SITE_METADATA } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

type SubmitState = "idle" | "submitting" | "success" | "error";

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

/**
 * Contact section featuring verified direct channels and an EmailJS-backed contact form
 * with interaction-gated validation (:user-invalid + fallback), synchronized ARIA error states,
 * and honest submission feedback.
 */
export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");

  // Sync aria-invalid and dynamic aria-describedby with :user-invalid (plus legacy fallback)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
    const dirtyState = new WeakMap<
      Element,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const spokenText = (node: HTMLElement) => {
      const copy = node.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy
        .querySelectorAll('[role="img"][aria-label]')
        .forEach((n) => n.replaceWith(`${n.getAttribute("aria-label")}: `));
      return (copy.textContent || "").replace(/\s+/g, " ").trim();
    };

    const announceError = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorNode = document.getElementById(errorId);
      if (!errorNode) return;
      const labelText = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
      clearTimeout(announceTimer);
      announcerRef.current.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = labelText + spokenText(errorNode);
        }
      }, 500);
    };

    const syncAria = (el: EventTarget | null, announce = false) => {
      if (
        !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)
      ) {
        return;
      }
      if (el.getAttribute("aria-hidden") === "true") return;

      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (
        flagged.has(el) ||
        el.getAttribute("aria-invalid") !== "true"
      ) {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el && announcerRef.current) {
          clearTimeout(announceTimer);
          announcerRef.current.textContent = "";
        }
      }
    };

    const updateFallbackClasses = (
      input: HTMLInputElement | HTMLTextAreaElement
    ) => {
      const isValid = input.validity.valid;
      input.classList.toggle("user-invalid-fallback", !isValid);
      input.classList.toggle("user-valid-fallback", isValid);
    };

    form
      .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "input:not([aria-hidden='true']), textarea"
      )
      .forEach((el) => {
        el.setAttribute("aria-invalid", "false");
      });

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasBlurred = true;
        dirtyState.set(target, state);
        if (state.hasInteracted) updateFallbackClasses(target);
      }
      syncAria(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(target, state);
        if (state.hasBlurred) updateFallbackClasses(target);
      }
      if (target.hasAttribute("aria-invalid")) syncAria(target, false);
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }
      if (!supportsUserInvalid) {
        dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
        updateFallbackClasses(target);
      }
      announced.add(target);
      syncAria(target, false);
    };

    const onReset = () => {
      setTimeout(() => {
        form
          .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
            "input:not([aria-hidden='true']), textarea"
          )
          .forEach((el) => {
            dirtyState.delete(el);
            el.classList.remove("user-invalid-fallback", "user-valid-fallback");
            syncAria(el, false);
          });
      });
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("reset", onReset);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("invalid", onInvalid, true);
      form.removeEventListener("reset", onReset);
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    const formData = new FormData(form);
    const honeypot = String(formData.get("company_website") || "").trim();
    if (honeypot) {
      return;
    }

    const fromName = String(formData.get("from_name") || "").trim();
    const fromEmail = String(formData.get("from_email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!form.checkValidity() || !fromName || !fromEmail || !message) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_73fr1bw";
    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_onb9l9o";
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "q58C2jRa9BRm2XRJu";

    setSubmitState("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(EMAILJS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: fromName,
            from_email: fromEmail,
            message,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Email service responded with status ${response.status}`);
      }

      setSubmitState("success");
      setStatusMessage(
        "Your message was sent successfully. Thank you for reaching out."
      );
      form.reset();
    } catch {
      setSubmitState("error");
      setStatusMessage(
        `Unable to deliver the message automatically right now. Please email ${SITE_METADATA.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="section-anchor py-16 sm:py-20"
    >
      <div className="editorial-container">
        <SectionHeading
          index="07 / Correspondence"
          title="Contact"
          headingId="contact-heading"
          subtitle="Open to software engineering roles, African language technology research collaborations, and graduate study inquiries."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="editorial-card p-6 sm:p-8 lg:col-span-7">
            <h3 id="contact-form-heading" className="text-xl font-medium text-[var(--ink)]">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Fields marked <span aria-hidden="true">*</span> are required.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
              aria-labelledby="contact-form-heading"
            >
              {/* Accessible honeypot field */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="company-website">Leave this field empty</label>
                <input
                  id="company-website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="form-field">
                <label
                  htmlFor="contact-name"
                  className="text-sm font-medium text-[var(--ink)]"
                >
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="from_name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  autoComplete="name"
                  enterKeyHint="next"
                  data-error="contact-name-error"
                  className="form-control"
                />
                <div id="contact-name-error" className="error-msg">
                  <span role="img" aria-label="Error">
                    !
                  </span>
                  <span>Please enter your name (at least 2 characters).</span>
                </div>
              </div>

              <div className="form-field">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-medium text-[var(--ink)]"
                >
                  Email address <span aria-hidden="true">*</span>
                </label>
                <span id="contact-email-hint" className="form-hint">
                  Format: you@example.com
                </span>
                <input
                  id="contact-email"
                  name="from_email"
                  type="email"
                  inputMode="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  aria-describedby="contact-email-hint"
                  data-error="contact-email-error"
                  className="form-control"
                />
                <div id="contact-email-error" className="error-msg">
                  <span role="img" aria-label="Error">
                    !
                  </span>
                  <span>
                    Please enter a valid email address such as name@example.com.
                  </span>
                </div>
              </div>

              <div className="form-field">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-[var(--ink)]"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={2500}
                  data-error="contact-message-error"
                  className="form-control resize-y"
                />
                <div id="contact-message-error" className="error-msg">
                  <span role="img" aria-label="Error">
                    !
                  </span>
                  <span>
                    Please enter a message of at least 10 characters.
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  aria-busy={submitState === "submitting"}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-medium text-[var(--btn-primary-fg)] transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70 cursor-pointer"
                >
                  {submitState === "submitting"
                    ? "Sending message…"
                    : "Send Message"}
                </button>
              </div>

              {submitState === "success" || submitState === "error" ? (
                <div
                  role={submitState === "error" ? "alert" : "status"}
                  className={`rounded-md border p-4 text-sm ${
                    submitState === "success"
                      ? "border-[var(--status-success)] bg-[var(--status-success-bg)] text-[var(--status-success)]"
                      : "border-[var(--status-error)] bg-[var(--status-error-bg)] text-[var(--status-error)]"
                  }`}
                >
                  <p className="font-medium">{statusMessage}</p>
                  {submitState === "error" ? (
                    <p className="mt-2">
                      <a
                        href={`mailto:${SITE_METADATA.email}`}
                        className="underline hover:no-underline"
                      >
                        Compose email to {SITE_METADATA.email}
                      </a>
                    </p>
                  ) : null}
                </div>
              ) : null}
            </form>

            <div
              ref={announcerRef}
              aria-live="polite"
              className="visually-hidden"
            />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="editorial-card p-6 sm:p-8">
              <h3 className="text-xl font-medium text-[var(--ink)]">
                Direct Channels
              </h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${SITE_METADATA.email}`}
                      className="font-medium text-[var(--accent-blue)] underline underline-offset-4 hover:no-underline"
                    >
                      {SITE_METADATA.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Location
                  </dt>
                  <dd className="mt-1 text-[var(--ink)]">
                    {HERO_CONTENT.location}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    GitHub
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_METADATA.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent-blue)]"
                    >
                      github.com/{SITE_METADATA.githubUsername} ↗
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    LinkedIn
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_METADATA.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent-blue)]"
                    >
                      Esrael Teferi Tensay ↗
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Curriculum Vitae
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={SITE_METADATA.cvPath}
                      download="Esrael_teferi_Resume.pdf"
                      className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
                    >
                      <span>Download CV (PDF)</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
