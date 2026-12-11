"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "../BrandIcons";
import { TechIcon } from "../TechIcon";
import { TraceConsole } from "../TraceConsole";

const ease = [0.23, 1, 0.32, 1] as const;

const floating = [
  { name: "TypeScript", className: "-top-4 left-10", delay: 0 },
  { name: "Node.js", className: "-top-4 right-24", delay: 1.2 },
  { name: "PostgreSQL", className: "-bottom-4 left-16", delay: 2.1 },
  { name: "Next.js", className: "-bottom-4 right-8", delay: 0.6 },
];

export function Hero() {
  const reduce = useReducedMotion();
  // Non-uniform stagger: headline lands first, supporting pieces settle after.
  const enter = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }
      : {
          initial: { opacity: 0, y: 18, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-32 md:pt-40">
      <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(70%_60%_at_60%_30%,black,transparent)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-8 md:px-8 lg:grid-cols-12 lg:gap-12 lg:pb-12">
        <div className="lg:col-span-7 xl:col-span-7">
          <motion.div {...enter(0.05)} className="flex flex-wrap items-center gap-2">
            <span className="chip border-ok/30 text-fg">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-ok" />
              </span>
              {site.availability}
            </span>
            <span className="chip">
              <MapPin size={12} aria-hidden="true" /> {site.location}
            </span>
          </motion.div>

          <motion.h1
            id="hero-title"
            {...enter(0.12)}
            className="mt-7 text-[clamp(2.6rem,5.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.042em]"
          >
            Building Digital Experiences <span className="text-muted">That Make an Impact.</span>
          </motion.h1>

          <motion.p {...enter(0.28)} className="mt-6 max-w-[39.5rem] text-[1.0625rem] leading-relaxed text-muted md:text-lg">
            I&apos;m <span className="font-medium text-fg">Sourav Kumar</span>, a{" "}
            <span className="font-medium text-fg">Full Stack Developer</span> passionate about building scalable
            applications, solving real-world problems, and transforming ideas into meaningful digital products.
          </motion.p>

          <motion.div {...enter(0.4)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/#projects" className="btn btn-primary group">
              View projects
              <ArrowDownRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </Link>
            <a href={site.resume} download="Sourav_Kumar_Resume.pdf" className="btn btn-secondary">
              <Download size={16} aria-hidden="true" /> Download resume
            </a>
          </motion.div>

          <motion.ul {...enter(0.5)} className="mt-9 flex items-center gap-1" aria-label="Profiles">
            {[
              { href: site.socials.github, label: "GitHub", icon: <GithubIcon size={17} /> },
              { href: site.socials.linkedin, label: "LinkedIn", icon: <LinkedinIcon size={17} /> },
              { href: `mailto:${site.email}`, label: "Email", icon: <Mail size={17} aria-hidden="true" /> },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-sunken hover:text-fg"
                >
                  {s.icon}
                </a>
              </li>
            ))}
            <li className="ml-3 hidden font-mono text-xs text-subtle sm:block">{site.email}</li>
          </motion.ul>
        </div>

        <motion.div
          className="relative lg:col-span-5"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
        >
          <TraceConsole />
          {floating.map((f) => (
            <motion.span
              key={f.name}
              aria-hidden="true"
              className={`chip absolute hidden bg-raised shadow-[var(--shadow)] sm:inline-flex ${f.className}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                reduce
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 1, scale: 1, y: [0, -6, 0] }
              }
              transition={
                reduce
                  ? { duration: 0.3 }
                  : {
                      opacity: { duration: 0.5, delay: 0.9 + f.delay * 0.2 },
                      scale: { duration: 0.5, delay: 0.9 + f.delay * 0.2, ease },
                      y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: f.delay },
                    }
              }
            >
              <TechIcon name={f.name} size={13} className="text-fg" />
              {f.name}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
