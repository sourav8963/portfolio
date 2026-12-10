import { skillGroups, type SkillGroup } from "@/content/skills";
import { Reveal, SectionHeading } from "../Reveal";
import { TechIcon } from "../TechIcon";
import { cn } from "@/lib/cn";

const layerColor: Record<SkillGroup["layer"], string> = {
  client: "text-client",
  api: "text-fg",
  data: "text-data",
  ops: "text-realtime",
  core: "text-muted",
};

const span: Record<string, string> = {
  frontend: "md:col-span-4",
  backend: "md:col-span-2",
  database: "md:col-span-2",
  tools: "md:col-span-4",
  mobile: "md:col-span-3",
  other: "md:col-span-3",
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative scroll-mt-24 border-y border-line bg-sunken/60">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="skills-title"
          title="The stack I ship with."
          lead="Grouped by where it sits in an application. No made-up percentages — the projects below show the level."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.id} delay={(gi % 3) * 0.06} className={cn("card p-6", span[g.id])}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[15px] font-semibold tracking-tight">{g.title}</h3>
                <p className="text-right text-xs text-subtle">{g.blurb}</p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li
                    key={s}
                    className="group flex h-9 items-center gap-2 rounded-xl border border-line bg-bg px-3 text-[13px] text-muted transition-[border-color,color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
                  >
                    <TechIcon
                      name={s}
                      size={14}
                      className={cn("shrink-0 opacity-70 transition-opacity duration-200 group-hover:opacity-100", layerColor[g.layer])}
                    />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
