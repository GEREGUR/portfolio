import { useState } from "react";
import { submitContactMessage } from "../api.js";
import { profile } from "../data/portfolio.js";
import type { LogFn } from "../types.js";
import { SectionTitle } from "../components/SectionTitle.js";

type ContactPageProps = {
  log: LogFn;
};

type SendState = "idle" | "sending" | "sent" | "error";

export function ContactPage({ log }: ContactPageProps) {
  const [state, setState] = useState<SendState>("idle");
  const [feedback, setFeedback] = useState("BACKEND LINK READY");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setState("sending");
    setFeedback("TRANSMITTING MESSAGE");
    log("CONTACT MESSAGE TRANSMIT");

    try {
      await submitContactMessage({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        subject: String(data.get("subject") ?? ""),
        message: String(data.get("message") ?? ""),
        company: String(data.get("company") ?? ""),
        source: "portfolio-site",
      });

      form.reset();
      setState("sent");
      setFeedback("MESSAGE STORED");
      log("CONTACT MESSAGE STORED");
    } catch (error) {
      setState("error");
      setFeedback(error instanceof Error ? error.message : "MESSAGE FAILED");
      log("CONTACT MESSAGE FAILED");
    }
  }

  return (
    <main className="panel workbench-panel">
      <SectionTitle action="SEND" onAction={() => log("CONTACT INTENT RECORDED")}>
        CONTACT
      </SectionTitle>
      <div className="notice-line">
        <span>PRIMARY SIGNAL</span>
        <strong>COLLABORATION</strong>
        <span>{state === "sending" ? "SENDING" : state === "sent" ? "SENT" : state === "error" ? "ERROR" : "STATUS OK"}</span>
      </div>

      <section className="hero-terminal contact-terminal">
        <div className="terminal-heading">{profile.handle}</div>
        <h1>Let&apos;s build clean frontend systems.</h1>
        <p>
          Egor is open to frontend work around product interfaces, optimization, UX/UI polish, and readable React or
          Next.js codebases.
        </p>
      </section>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          NAME
          <input name="name" maxLength={120} required placeholder="Your name" />
        </label>
        <label>
          EMAIL
          <input name="email" type="email" maxLength={254} required placeholder="you@example.com" />
        </label>
        <label>
          COMPANY
          <input name="company" maxLength={120} placeholder="Optional" />
        </label>
        <label>
          SUBJECT
          <input name="subject" maxLength={160} placeholder="Project / collaboration" />
        </label>
        <label className="contact-form-wide">
          MESSAGE
          <textarea name="message" maxLength={5000} required placeholder="Tell me what you want to build." />
        </label>
        <div className="contact-form-actions">
          <span className={`contact-feedback contact-feedback-${state}`}>{feedback}</span>
          <button type="submit" disabled={state === "sending"}>
            {state === "sending" ? "SENDING" : "SEND MESSAGE"}
          </button>
        </div>
      </form>

      <div className="contact-command-grid">
        <a href="https://e11-latest.vercel.app" target="_blank" rel="noreferrer">
          SOURCE SITE
        </a>
        <a href="https://companycentral.co.uk" target="_blank" rel="noreferrer">
          COMPANY CENTRAL
        </a>
        <a href="https://t.me/myaidol_bot" target="_blank" rel="noreferrer">
          TELEGRAM BOT
        </a>
        <button onClick={() => log("MAILTO SLOT READY")}>EMAIL SLOT</button>
      </div>
    </main>
  );
}
