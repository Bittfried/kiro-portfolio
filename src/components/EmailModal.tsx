"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { contactEmail } from "@/lib/content";

type EmailModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function EmailModal({ open, onClose }: EmailModalProps) {
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.body.classList.toggle("modal-open", open);
    if (open) {
      requestAnimationFrame(() => firstFieldRef.current?.focus());
    }
    return () => document.body.classList.remove("modal-open");
  }, [open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = name ? `Portfolio message from ${name}` : "Portfolio message";
    const bodyParts = [
      message,
      "",
      name ? `From: ${name}` : "",
      senderEmail ? `Reply to: ${senderEmail}` : "",
    ].filter(Boolean);

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyParts.join("\n"))}`;
  };

  return (
    <div
      className="email-modal"
      hidden={!open}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <div className="email-backdrop" onClick={onClose} />
      <section
        className="email-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-title"
      >
        <div className="email-panel-top">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="email-title">Send an email</h2>
          </div>
          <button
            className="email-close"
            type="button"
            onClick={onClose}
            aria-label="Close email form"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>

        <form className="email-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              ref={firstFieldRef}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your name"
            />
          </label>
          <label>
            Your email
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={5}
              required
              placeholder="Write your message here"
            />
          </label>
          <button className="email-submit" type="submit">
            Open email app
          </button>
        </form>
      </section>
    </div>
  );
}
