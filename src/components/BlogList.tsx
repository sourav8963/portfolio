"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { PostMeta } from "@/lib/blog";
import { cn } from "@/lib/cn";

export function BlogList({ posts }: { posts: (PostMeta & { dateLabel: string })[] }) {
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="mt-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={cn(
              "h-8 rounded-full border px-3.5 text-[13px] transition-colors duration-200",
              cat === c ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="group grid gap-2 py-7 md:grid-cols-[9rem_1fr_auto] md:gap-8">
              <time dateTime={p.date} className="font-mono text-xs text-subtle md:pt-1.5">
                {p.dateLabel}
              </time>
              <div>
                <h2 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-client">{p.title}</h2>
                <p className="mt-2 max-w-[43rem] leading-relaxed text-muted">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-subtle">
                  <span className="text-fg/80">{p.category}</span>
                  <span>{p.readingMinutes} min read</span>
                  {p.tags.map((t) => (
                    <span key={t}>#{t}</span>
                  ))}
                </div>
              </div>
              <ArrowUpRight size={18} className="hidden text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:block" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
