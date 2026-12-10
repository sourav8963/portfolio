import Link from "next/link";
import { ArrowUpRight, FileBadge } from "lucide-react";
import { education, experience } from "@/content/experience";
import { Reveal, SectionHeading } from "../Reveal";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
      <SectionHeading id="experience-title" title="Experience & education." />

      <div className="grid gap-12 lg:grid-cols-12">
        <ol className="relative lg:col-span-7">
          <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line-strong" />
          {experience.map((e) => (
            <li key={e.company} className="relative pl-10">
              <span aria-hidden="true" className="absolute left-0 top-2 grid size-[15px] place-items-center rounded-full bg-bg ring-1 ring-line-strong">
                <span className="size-[7px] rounded-full bg-realtime" />
              </span>
              <Reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {e.role} <span className="text-muted">· {e.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-subtle">{e.period}</span>
                </div>
                <p className="mt-3 leading-relaxed text-muted">{e.summary}</p>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-muted">
                  {e.points.map((p) => (
                    <li key={p.slice(0, 24)} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] size-1 shrink-0 rounded-full bg-subtle" />
                      {p}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {e.stack.map((s) => (
                    <li key={s} className="chip h-7 text-[12px]">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {e.project && (
                    <Link href={e.project.href} className="btn btn-secondary h-9 px-4 text-[13px]">
                      Project: {e.project.name} <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                  {e.certificate && (
                    <a href={e.certificate} target="_blank" rel="noopener noreferrer" className="btn btn-secondary h-9 px-4 text-[13px]">
                      <FileBadge size={14} aria-hidden="true" /> View certificate
                    </a>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="lg:col-span-5">
          <h3 className="mb-4 text-sm font-medium text-subtle">Education</h3>
          <div className="grid gap-4">
            {education.map((ed, i) => (
              <Reveal key={ed.school} delay={i * 0.07} className="card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-semibold tracking-tight">{ed.school}</h4>
                  <span className="font-mono text-xs text-subtle">{ed.period}</span>
                </div>
                <p className="mt-1 text-sm text-fg/90">{ed.degree}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{ed.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
