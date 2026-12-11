"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import { useMemo, useState } from "react";
import { projects, projectCategories, type Project } from "@/content/projects";
import { GithubIcon } from "../BrandIcons";
import { ProjectCover } from "../ProjectCover";
import { SectionHeading } from "../Reveal";
import { Tilt } from "../Interactions";
import { TechIcon } from "../TechIcon";
import { cn } from "@/lib/cn";

const filters = ["All", ...projectCategories] as const;
type Filter = (typeof filters)[number];

export function Projects() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [tech, setTech] = useState<string | null>(null);

  const allTech = useMemo(() => {
    const count = new Map<string, number>();
    projects.forEach((p) => p.stack.forEach((s) => count.set(s, (count.get(s) ?? 0) + 1)));
    return [...count.entries()].filter(([, n]) => n > 1).map(([s]) => s);
  }, []);

  const visible = projects.filter((p) => (filter === "All" || p.category === filter) && (!tech || p.stack.includes(tech)));
  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        id="projects-title"
        title="Selected work."
        lead="Open any project for the full case study."
      />

      {/* Filters */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1 rounded-full border border-line bg-sunken p-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-200",
                filter === f ? "text-bg" : "text-muted hover:text-fg",
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-0 rounded-full bg-fg"
                  transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.35, bounce: 0.12 }}
                />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[13px] text-muted">
          <span>Technology</span>
          <select
            value={tech ?? ""}
            onChange={(e) => setTech(e.target.value || null)}
            className="h-9 rounded-full border border-line bg-raised px-3 text-[13px] text-fg"
          >
            <option value="">Any</option>
            {allTech.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <motion.div layout={!reduce} className="grid grid-cols-1 gap-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {featured.map((p, i) => (
            <FeaturedCard key={p.slug} project={p} flip={i % 2 === 1} priority={i === 0} />
          ))}
        </AnimatePresence>
      </motion.div>

      {rest.length > 0 && (
        <motion.div layout={!reduce} className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {rest.map((p) => (
              <SmallCard key={p.slug} project={p} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {visible.length === 0 && (
        <div className="card grid place-items-center gap-3 p-12 text-center">
          <p className="text-muted">No projects match those filters.</p>
          <button type="button" className="btn btn-secondary h-9" onClick={() => (setFilter("All"), setTech(null))}>
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

const cardMotion = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.15 } },
  transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] as const },
};

function ProjectLinks({ project, compact }: { project: Project; compact?: boolean }) {
  return (
    <div className="relative z-10 flex flex-wrap items-center gap-2">
      {project.repo ? (
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className={cn("btn btn-secondary", compact ? "h-8 px-3 text-xs" : "h-9 px-3.5 text-[13px]")}>
          <GithubIcon size={14} /> Code
        </a>
      ) : project.repoPrivate ? (
        <span className={cn("chip", compact ? "" : "h-9 px-3.5 text-[13px]")}>
          <Lock size={12} aria-hidden="true" /> Private repository
        </span>
      ) : null}
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className={cn("btn btn-secondary", compact ? "h-8 px-3 text-xs" : "h-9 px-3.5 text-[13px]")}>
          <ExternalLink size={14} aria-hidden="true" /> Live demo
        </a>
      )}
    </div>
  );
}

function FeaturedCard({ project, flip, priority }: { project: Project; flip: boolean; priority?: boolean }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, x: flip ? 60 : -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      exit={cardMotion.exit}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="card group grid grid-cols-1 overflow-hidden md:grid-cols-2"
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${project.title} case study`}
        className={cn("block min-w-0 border-line max-md:border-b", flip ? "md:order-2 md:border-l" : "md:border-r")}
        tabIndex={-1}
      >
        <Tilt className="h-full" max={5}>
          <div className="h-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.02]">
            <ProjectCover project={project} priority={priority} className={cn("h-full w-full", project.image ? "aspect-[16/11]" : "md:min-h-[18rem]")} />
          </div>
        </Tilt>
      </Link>
      <div className="flex min-w-0 flex-col p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs text-subtle">
          <span>{project.category}</span>
          {project.period && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{project.period}</span>
            </>
          )}
        </div>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em]">
          <Link href={`/projects/${project.slug}`} className="hover:underline hover:decoration-line-strong">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{project.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.slice(0, 5).map((s) => (
            <li key={s} className="chip h-7 text-[12px]">
              <TechIcon name={s} size={12} /> {s}
            </li>
          ))}
          {project.stack.length > 5 && <li className="chip h-7 text-[12px]">+{project.stack.length - 5}</li>}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
          <ProjectLinks project={project} />
          <Link href={`/projects/${project.slug}`} className="btn btn-primary group/btn h-9 px-4 text-[13px]">
            View details
            <ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function SmallCard({ project }: { project: Project }) {
  return (
    <motion.article layout {...cardMotion} className="h-full">
      <Tilt className="card group flex h-full flex-col p-5 transition-[border-color] duration-200 hover:border-line-strong">
      <div className="flex items-center justify-between text-xs text-subtle">
        <span>{project.category}</span>
        <ArrowUpRight size={16} aria-hidden="true" className="text-muted transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-[20px]">
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.stack.slice(0, 4).map((s) => (
          <li key={s} className="font-mono text-[11px] text-subtle">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        <ProjectLinks project={project} compact />
      </div>
      </Tilt>
    </motion.article>
  );
}
