import { GraduationCap, MapPin, Target, Briefcase } from "lucide-react";
import { about, site } from "@/content/site";
import { Reveal, SectionHeading } from "../Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
      <SectionHeading id="about-title" title="Full stack, front to back." />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        {/* Intro: the big tile */}
        <Reveal className="card p-7 md:col-span-4 md:row-span-2 md:p-9">
          <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Areas of focus">
            {about.focus.map((f) => (
              <li key={f} className="chip">
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.06} className="card flex flex-col p-6 md:col-span-2">
          <GraduationCap size={18} className="text-client" aria-hidden="true" />
          <h3 className="mt-5 text-[15px] font-semibold tracking-tight">{about.education.degree}</h3>
          <p className="mt-1 text-sm text-muted">{about.education.school}</p>
          <p className="mt-auto pt-4 font-mono text-xs text-subtle">{about.education.period}</p>
        </Reveal>

        <Reveal delay={0.12} className="card flex flex-col p-6 md:col-span-2">
          <Briefcase size={18} className="text-realtime" aria-hidden="true" />
          <h3 className="mt-5 text-[15px] font-semibold tracking-tight">Fullstack Developer Intern</h3>
          <p className="mt-1 text-sm text-muted">Unified Mentor · Apr – Jun 2026</p>
          <a href="#experience" className="mt-auto pt-4 text-xs text-subtle underline-offset-4 hover:text-fg hover:underline">
            See experience
          </a>
        </Reveal>

        <Reveal delay={0.08} className="card flex items-start gap-4 p-6 md:col-span-2">
          <MapPin size={18} className="mt-0.5 shrink-0 text-data" aria-hidden="true" />
          <div>
            <h3 className="text-[15px] font-semibold tracking-tight">{site.location}</h3>
            <p className="mt-1 text-sm text-muted">IST (UTC+5:30) · Remote-ready</p>
          </div>
        </Reveal>

        <Reveal delay={0.14} className="card flex items-start gap-4 p-6 md:col-span-4">
          <Target size={18} className="mt-0.5 shrink-0 text-ok" aria-hidden="true" />
          <div>
            <h3 className="text-[15px] font-semibold tracking-tight">Current goal</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{about.goal}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
