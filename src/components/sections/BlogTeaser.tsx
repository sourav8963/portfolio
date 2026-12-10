import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, getAllPosts } from "@/lib/blog";
import { Reveal, SectionHeading } from "../Reveal";

export function BlogTeaser() {
  const posts = getAllPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section aria-labelledby="writing-title" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading id="writing-title" title="Writing." lead="Notes on things I've built and what I learned building them." />
        <Link href="/blog" className="btn btn-secondary mb-10 h-9 px-4 text-[13px] md:mb-14">
          All articles <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {posts.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={i * 0.06} className="h-full">
              <PostCard post={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PostCard({ post }: { post: ReturnType<typeof getAllPosts>[number] }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card group flex h-full flex-col p-6 transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-line-strong"
    >
      <div className="flex items-center gap-2 text-xs text-subtle">
        <span className="text-fg/80">{post.category}</span>
        <span aria-hidden="true">·</span>
        <span>{post.readingMinutes} min read</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight">{post.title}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{post.description}</p>
      <div className="mt-auto flex items-center justify-between pt-6 text-xs text-subtle">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </div>
    </Link>
  );
}
