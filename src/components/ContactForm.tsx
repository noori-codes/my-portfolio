"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  function clearFeedback() {
    if (status === "sent" || status === "error") {
      setStatus("idle");
      setError(null);
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const company = String(data.get("company") || "").trim();

    setStatus("sending");
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
      });

      const payload = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!res.ok) {
        throw new Error(payload?.error || "Something went wrong.");
      }

      form.reset();
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="contact-form" noValidate={false}>
      {status === "sent" ? (
        <p role="status" className="contact-form__status contact-form__status--ok">
          Message sent — I&apos;ll get back to you soon.
        </p>
      ) : null}

      {status === "error" && error ? (
        <p
          role="alert"
          className="contact-form__status contact-form__status--err"
        >
          {error} You can also write me at{" "}
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
        </p>
      ) : null}

      <div className="contact-form__honeypot" aria-hidden>
        <label>
          Company
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            disabled={status === "sending"}
          />
        </label>
      </div>

      <div className="contact-form__row">
        <label className="contact-form__field">
          <span>Name</span>
          <input
            name="name"
            required
            autoComplete="name"
            disabled={status === "sending"}
            onChange={clearFeedback}
            placeholder="Your name"
          />
        </label>

        <label className="contact-form__field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            disabled={status === "sending"}
            onChange={clearFeedback}
            placeholder="you@email.com"
          />
        </label>
      </div>

      <label className="contact-form__field">
        <span>Message</span>
        <textarea
          name="message"
          required
          rows={5}
          disabled={status === "sending"}
          onChange={clearFeedback}
          placeholder="What are you building?"
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary contact-form__submit"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
