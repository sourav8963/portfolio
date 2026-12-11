"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "../BrandIcons";
import { Magnetic } from "../Interactions";
import { Stack3D } from "../Stack3D";

const ease = [0.23, 1, 0.32, 1] as const;
const roles = ["scalable web apps", "real-time systems", "clean REST APIs", "full-stack products"];

function RotatingRole() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {/* invisible longest phrase reserves the width, so nothing shifts */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-medium">
        full-stack products
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={roles[i]}
          className="col-start-1 row-start-1 font-medium text-fg"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }
      : {
          initial: { opacity: 0, y: 18, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 md:pt-36">
      <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(70%_60%_at_60%_30%,black,transparent)]"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-5 pb-10 md:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-16">
        <div className="lg:col-span-7">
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
            className="mt-7 text-[clamp(2.6rem,5.6vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
          >
            Building Digital Experiences{" "}
            <span className="bg-[linear-gradient(100deg,var(--client),var(--realtime)_55%,var(--data))] bg-clip-text text-transparent">
              That Make an Impact.
            </span>
          </motion.h1>

          <motion.p {...enter(0.28)} className="mt-6 text-lg text-muted md:text-xl">
            Hi, I&apos;m Sourav. I build <RotatingRole />
          </motion.p>

          <motion.div {...enter(0.4)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href="/#projects" className="btn btn-primary group h-12 px-6">
                View projects
                <ArrowDownRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={site.resume} download="Sourav_Kumar_Resume.pdf" className="btn btn-secondary h-12 px-6">
                <Download size={16} aria-hidden="true" /> Resume
              </a>
            </Magnetic>
            <ul className="ml-1 flex items-center gap-1" aria-label="Profiles">
              {[
                { href: site.socials.github, label: "GitHub", icon: <GithubIcon size={18} /> },
                { href: site.socials.linkedin, label: "LinkedIn", icon: <LinkedinIcon size={18} /> },
                { href: `mailto:${site.email}`, label: "Email", icon: <Mail size={18} aria-hidden="true" /> },
              ].map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full text-muted transition-[color,background-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-sunken hover:text-fg"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="lg:col-span-5"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
        >
          <Stack3D />
        </motion.div>
      </div>
    </section>
  );
}
