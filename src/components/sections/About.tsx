import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { about, site } from "@/content/site";
import { Reveal, SectionHeading } from "../Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
      <SectionHeading id="about-title" title="Full stack, front to back." />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        <Reveal x={-24} className="card p-7 md:col-span-4 md:row-span-2 md:p-9">
          <p className="text-xl leading-relaxed tracking-[-0.01em] text-muted md:text-2xl">{about.paragraphs[0]}</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Areas of focus">
            {about.focus.map((f) => (
              <li key={f} className="chip">
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal x={24} delay={0.06} className="card flex flex-col p-6 md:col-span-2">
          <GraduationCap size={18} className="text-client" aria-hidden="true" />
          <h3 className="mt-5 text-[15px] font-semibold tracking-tight">{about.education.degree}</h3>
          <p className="mt-1 text-sm text-muted">BIT Mesra · {about.education.period}</p>
        </Reveal>

        <Reveal x={24} delay={0.12} className="card flex flex-col p-6 md:col-span-2">
          <Briefcase size={18} className="text-realtime" aria-hidden="true" />
          <h3 className="mt-5 text-[15px] font-semibold tracking-tight">Fullstack Developer Intern</h3>
          <p className="mt-1 text-sm text-muted">Unified Mentor · Apr – Jun 2026</p>
        </Reveal>

        <Reveal y={20} delay={0.08} className="card flex items-center gap-4 p-6 md:col-span-6">
          <MapPin size={18} className="shrink-0 text-data" aria-hidden="true" />
          <p className="text-sm text-muted">
            <span className="font-medium text-fg">{site.location}</span> · IST (UTC+5:30) · open to remote work
          </p>
        </Reveal>
      </div>
    </section>
  );
}
