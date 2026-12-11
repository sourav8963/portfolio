import { skillGroups } from "@/content/skills";
import { Marquee } from "../Marquee";
import { SectionHeading } from "../Reveal";

const byId = (...ids: string[]) => skillGroups.filter((g) => ids.includes(g.id)).flatMap((g) => g.skills);

export function Skills() {
  const rowA = byId("frontend", "mobile");
  const rowB = byId("backend", "database", "tools");

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-sunken/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="skills-title" title="The stack I ship with." />
      </div>

      {/* Screen readers get the grouped list; the sliding rows are visual. */}
      <ul className="sr-only">
        {skillGroups.map((g) => (
          <li key={g.id}>
            {g.title}: {g.skills.join(", ")}
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="grid gap-3 py-2">
        <Marquee items={rowA} speed={45} />
        <Marquee items={rowB} speed={55} reverse />
      </div>
    </section>
  );
}
