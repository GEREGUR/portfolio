import { profile } from "../data/portfolio.js";
import type { LogFn } from "../types.js";
import { SectionTitle } from "../components/SectionTitle.js";

type ContactPageProps = {
  log: LogFn;
};

export function ContactPage({ log }: ContactPageProps) {
  return (
    <main className="panel workbench-panel">
      <SectionTitle action="SEND" onAction={() => log("CONTACT INTENT RECORDED")}>
        CONTACT
      </SectionTitle>
      <div className="notice-line">
        <span>PRIMARY SIGNAL</span>
        <strong>COLLABORATION</strong>
        <span>STATUS OK</span>
      </div>

      <section className="hero-terminal contact-terminal">
        <div className="terminal-heading">{profile.handle}</div>
        <h1>Let&apos;s build clean frontend systems.</h1>
        <p>
          Egor is open to frontend work around product interfaces, optimization, UX/UI polish, and readable React or
          Next.js codebases.
        </p>
      </section>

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
