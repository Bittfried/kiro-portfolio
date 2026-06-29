"use client";

import Image from "next/image";
import { githubUrl, linkedinUrl } from "@/lib/content";

type HeroProps = {
  onOpenEmail: () => void;
};

export default function Hero({ onOpenEmail }: HeroProps) {
  return (
    <section className="hero section-panel" id="home">
      <div className="hero-copy reveal visible">
        <div className="hero-identity">
          <figure className="hero-portrait">
            <Image
              src="/assets/profile-dark.png"
              alt="Portrait of Christian Shari G. Adducul"
              width={240}
              height={240}
              priority
            />
          </figure>
          <div className="hero-identity-text">
            <h1>Christian Shari G. Adducul</h1>
            <p className="eyebrow">Cyber Security | Full-Stack Developer</p>
            <p className="hero-lede">
              Computer Science student building secure web systems, team-driven
              products, and practical tools that make technology more accessible.
            </p>
          </div>
        </div>

        <div className="hero-actions" aria-label="Portfolio actions">
          <a
            className="icon-btn primary"
            href="#projects"
            aria-label="View projects"
            title="View projects"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6.75A2.75 2.75 0 0 1 5.75 4h4.37c.86 0 1.67.4 2.19 1.09l.8 1.06c.24.31.6.5.99.5h4.15A2.75 2.75 0 0 1 21 9.4v7.85A2.75 2.75 0 0 1 18.25 20H5.75A2.75 2.75 0 0 1 3 17.25V6.75Zm2 0v10.5c0 .41.34.75.75.75h12.5c.41 0 .75-.34.75-.75V9.4a.75.75 0 0 0-.75-.75H14.1a3.25 3.25 0 0 1-2.59-1.3l-.8-1.06a.75.75 0 0 0-.6-.29H5.75a.75.75 0 0 0-.75.75Z" />
            </svg>
            <span className="sr-only">View projects</span>
          </a>
          <a
            className="icon-btn ghost"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.41 7.86 10.94.58.11.79-.25.79-.56v-1.96c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18.92-.25 1.9-.38 2.87-.39.97.01 1.95.14 2.87.39 2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.42-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span className="sr-only">GitHub</span>
          </a>
          <a
            className="icon-btn ghost"
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.67H9.33V9h3.42v1.56h.05c.48-.9 1.64-1.86 3.37-1.86 3.6 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.54V9H7.1v11.45ZM22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0Z" />
            </svg>
            <span className="sr-only">LinkedIn</span>
          </a>
          <button
            className="icon-btn ghost"
            type="button"
            onClick={onOpenEmail}
            aria-label="Email Christian"
            title="Email me"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3.75 5h16.5A2.75 2.75 0 0 1 23 7.75v8.5A2.75 2.75 0 0 1 20.25 19H3.75A2.75 2.75 0 0 1 1 16.25v-8.5A2.75 2.75 0 0 1 3.75 5Zm16.5 2H3.75c-.1 0-.19.02-.28.05L12 12.73l8.53-5.68a.78.78 0 0 0-.28-.05ZM3 9.36v6.89c0 .41.34.75.75.75h16.5c.41 0 .75-.34.75-.75V9.36l-7.62 5.07a2.5 2.5 0 0 1-2.76 0L3 9.36Z" />
            </svg>
            <span className="sr-only">Email me</span>
          </button>
        </div>
      </div>

      <aside
        className="signal-card tilt-card reveal visible"
        aria-label="Portfolio profile summary"
      >
        <div className="scan-line" aria-hidden="true" />
        <p className="signal-label">Call Card</p>
        <div className="signal-name">Full Stack Developer</div>
        <dl className="signal-list">
          <div>
            <dt>Focus</dt>
            <dd>Security, backend, web systems</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>Tuguegarao City, Cagayan</dd>
          </div>
          <div>
            <dt>Degree</dt>
            <dd>BS Computer Science, expected June 2027</dd>
          </div>
        </dl>
        <div className="status-grid" aria-label="Highlights">
          <span>Startup finalist</span>
          <span>CTF participant</span>
          <span>Agile developer</span>
        </div>
      </aside>
    </section>
  );
}
