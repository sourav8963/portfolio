import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on full stack development, React, Next.js, Node.js, TypeScript and project case studies by Sourav Kumar.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts().map((p) => ({ ...p, dateLabel: formatDate(p.date) }));
  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]">Writing</h1>
      <p className="mt-4 max-w-[42rem] text-lg leading-relaxed text-muted">
        Notes on full stack development, the projects I build, and what I learn along the way.
      </p>
      {posts.length ? <BlogList posts={posts} /> : <p className="mt-12 text-muted">No articles yet — check back soon.</p>}
    </div>
  );
}
