import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", title: post.meta.title, description: post.meta.description, publishedTime: post.meta.date, authors: [site.name] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { meta, html } = post;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    url: `${site.url}/blog/${slug}`,
  };

  return (
    <article className="mx-auto max-w-[48rem] px-5 pb-24 pt-32 md:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
        <ArrowLeft size={15} aria-hidden="true" /> All articles
      </Link>
      <header className="mt-8 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-2 text-sm text-subtle">
          <span className="text-fg/80">{meta.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{meta.readingMinutes} min read</span>
        </div>
        <h1 className="mt-4 text-[clamp(2rem,4.4vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.035em]">{meta.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{meta.description}</p>
      </header>
      <div className="prose-article mt-10" dangerouslySetInnerHTML={{ __html: html }} />
      <footer className="mt-16 flex flex-wrap gap-2 border-t border-line pt-8">
        {meta.tags.map((t) => (
          <span key={t} className="chip">
            #{t}
          </span>
        ))}
      </footer>
    </article>
  );
}
