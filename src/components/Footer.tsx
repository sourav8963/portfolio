"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();
  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_auto] md:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-[10px] bg-fg font-mono text-[13px] font-semibold text-bg">{site.initials}</span>
            <div>
              <div className="text-sm font-semibold">{site.name}</div>
              <div className="text-xs text-subtle">{site.role}</div>
            </div>
          </div>
          <p className="mt-4 max-w-[21rem] text-sm leading-relaxed text-muted">
            Building scalable web applications and thoughtful interfaces from {site.location}.
          </p>
          <ul className="mt-5 flex gap-1" aria-label="Social links">
            {[
              { href: site.socials.github, label: "GitHub", icon: <GithubIcon size={16} /> },
              { href: site.socials.linkedin, label: "LinkedIn", icon: <LinkedinIcon size={16} /> },
              { href: `mailto:${site.email}`, label: "Email", icon: <Mail size={16} aria-hidden="true" /> },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-sunken hover:text-fg"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <Link href={l.href} className="inline-flex min-h-9 items-center text-muted transition-colors hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.resume} className="inline-flex min-h-9 items-center text-muted transition-colors hover:text-fg" target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </li>
          </ul>
        </nav>
        <div className="flex md:justify-end">
          <button type="button" onClick={toTop} className="btn btn-secondary h-10 self-start" aria-label="Back to top">
            <ArrowUp size={15} aria-hidden="true" /> Top
          </button>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-subtle md:px-8">
          © {year} {site.name}. Built with Next.js, TypeScript & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
