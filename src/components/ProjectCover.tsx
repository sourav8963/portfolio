import Image from "next/image";
import type { ArchitectureNode, Project } from "@/content/projects";
import { cn } from "@/lib/cn";

export const layerVar: Record<ArchitectureNode["layer"], string> = {
  client: "var(--client)",
  api: "var(--fg)",
  realtime: "var(--realtime)",
  data: "var(--data)",
  ml: "var(--ml)",
};

/**
 * Real screenshot when one exists; otherwise an authored cover that draws the
 * project's actual architecture (no stock imagery).
 */
export function ProjectCover({ project, priority, className }: { project: Project; priority?: boolean; className?: string }) {
  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden bg-sunken", className)}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  const nodes = project.architecture ?? project.stack.slice(0, 4).map((s) => ({ label: s, detail: "", layer: "api" as const }));

  return (
    <div className={cn("dot-grid relative flex flex-col justify-center overflow-hidden bg-sunken p-6 sm:p-8", className)} aria-hidden="true">
      {project.highlights ? (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,5.5rem),1fr))] gap-3">
          {project.highlights.map((h) => (
            <div key={h.label} className="rounded-2xl border border-line bg-raised p-3 sm:p-4">
              <div className="font-mono text-lg font-semibold tabular-nums tracking-tight sm:text-2xl" style={{ color: "var(--ml)" }}>
                {h.value}
              </div>
              <div className="mt-1 text-[11px] leading-snug text-subtle">{h.label}</div>
            </div>
          ))}
        </div>
      ) : null}
      <ol className={cn("relative grid min-w-0 grid-cols-1 gap-2.5", project.highlights && "mt-4")}>
        <span className="absolute bottom-4 left-[13px] top-4 w-px bg-line-strong" />
        {nodes.slice(0, project.highlights ? 3 : 5).map((n) => (
          <li
            key={n.label}
            className="relative flex min-w-0 items-center gap-3 rounded-xl border border-line bg-raised/90 px-3 py-2 transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1"
          >
            <span className="relative z-10 size-[9px] shrink-0 rounded-full ring-4 ring-raised" style={{ background: layerVar[n.layer] }} />
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-medium">{n.label}</span>
              {n.detail && <span className="block truncate font-mono text-[11px] text-subtle">{n.detail}</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
