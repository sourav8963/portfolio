import { TechIcon } from "./TechIcon";
import { cn } from "@/lib/cn";

/**
 * Infinite sliding strip. Pure CSS (runs off the main thread), pauses on hover,
 * stops under reduced motion. The duplicate copy is hidden from screen readers.
 */
export function Marquee({ items, reverse, speed = 40 }: { items: string[]; reverse?: boolean; speed?: number }) {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined} className="marquee-track flex shrink-0 gap-3 pr-3">
      {items.map((s) => (
        <li
          key={s}
          className="group flex h-12 shrink-0 items-center gap-2.5 rounded-2xl border border-line bg-raised px-4 text-sm text-muted shadow-[inset_0_1px_0_var(--highlight)] transition-[color,border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-1 hover:border-line-strong hover:text-fg"
        >
          <TechIcon name={s} size={17} className="shrink-0 text-fg/80 transition-colors group-hover:text-fg" />
          {s}
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={cn("marquee group/marquee flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]", reverse && "marquee-reverse")}
      style={{ "--marquee-duration": `${speed}s` } as React.CSSProperties}
    >
      {row()}
      {row(true)}
    </div>
  );
}
